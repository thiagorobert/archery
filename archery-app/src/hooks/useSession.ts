import {
  useState,
  useCallback,
  useMemo,
  useEffect,
  useLayoutEffect,
  useRef,
} from 'react';
import type {
  Session,
  End,
  ArrowHit,
  TargetSize,
  EndType,
  BowType,
  Distance,
} from '../types/archery';
import { calculateScore, pixelToTargetCoordinates } from '../utils/scoring';
import { sessionsApi, arrowsApi, initApi, ApiRequestError } from '../utils/api';
import { syncManager } from '../utils/syncManager';
import { getRound, type RoundDefinition } from '@shared/constants/rounds';
import { isOnline } from '../utils/networkStatus';
import {
  saveArrowOffline,
  saveSessionOffline,
  saveEndOffline,
  deleteArrowOffline,
  getUnsyncedSessions,
  getEndsForSession,
  getArrowsForEnd,
  getSessionOffline,
  updateOfflineSessionIds,
  updateOfflineEndIds,
  remapQueuedIds,
  markArrowSynced,
  getArrowOffline,
  type OfflineArrow,
  type OfflineSession,
} from '../utils/offlineStorage';
import { adjustTotals, applyServerScore } from '../utils/serverScore';

interface UseSessionOptions {
  targetSize: TargetSize;
  endType: EndType;
  bowType?: BowType;
  distance: Distance;
}

interface UseSessionReturn {
  session: Session | null;
  currentEnd: End | null;
  isLoading: boolean;
  isSessionComplete: boolean;
  canAddArrow: boolean;
  canFinishEnd: boolean;
  startSession: () => void;
  addArrow: (
    pixelX: number,
    pixelY: number,
    svgWidth: number,
    svgHeight: number
  ) => void;
  removeLastArrow: () => void;
  isUndoing: boolean;
  finishCurrentEnd: () => void;
  finishSession: () => void;
  resetSession: () => void;
  updateCurrentEndSettings: (
    bowType: BowType,
    distance: Distance,
    targetSize: TargetSize
  ) => void;
  /** Round preset of the current session (null: free practice) */
  round: RoundDefinition | null;
  /** Whether setRound would apply now (exactly its conditions) */
  canSetRound: boolean;
  /**
   * Choose the round of the current session; only before its first arrow.
   * The choice also applies to the next sessions. Returns whether it applied.
   */
  setRound: (roundId: string | null) => boolean;
}

interface EndSettings {
  targetSize: TargetSize;
  bowType?: BowType;
  distance: Distance;
  roundId?: string | null;
}

interface BackendIds {
  sessionId: string;
  endId: string;
  startTime?: number;
}

interface LazyDraft {
  sessionId: string;
  endId: string;
  startTime: number;
  // IndexedDB persistence of the draft (started on first action)
  localPersist: Promise<void> | null;
  // none: untouched draft; pending: backend creation in flight;
  // created: exists on the backend; local: used offline / creation failed
  // (promoted to the backend on reconnect or the next online action)
  backendState: 'none' | 'pending' | 'created' | 'local';
}

const isLocalId = (id: string): boolean => id.startsWith('offline_');

/**
 * The session without one arrow of the given end (matched by id, so an arrow
 * added meanwhile is kept), with its totals recomputed
 */
function withoutArrow(
  session: Session,
  endIds: (string | undefined)[],
  arrow: ArrowHit
): Session {
  const ends = session.ends.map((end) =>
    endIds.includes(end.id) && end.arrows.some((a) => a.id === arrow.id)
      ? {
          ...end,
          arrows: end.arrows.filter((a) => a.id !== arrow.id),
          endTotal: end.endTotal - arrow.score,
        }
      : end
  );
  const allArrows = ends.flatMap((end) => end.arrows);
  const totalScore = ends.reduce((sum, end) => sum + end.endTotal, 0);
  const arrowCount = allArrows.length;
  return {
    ...session,
    ends,
    totalScore,
    arrowCount,
    xCount: allArrows.filter((a) => a.isX).length,
    tenCount: allArrows.filter((a) => a.score === 10).length,
    average: arrowCount > 0 ? totalScore / arrowCount : 0,
  };
}

export function useSession(options: UseSessionOptions): UseSessionReturn {
  const { targetSize, distance } = options;

  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const currentEnd = useMemo(() => {
    if (!session) return null;
    const lastEnd = session.ends[session.ends.length - 1];
    // Phase 1 UX Streamlining: Always return the last end for unlimited arrows
    return lastEnd || null;
  }, [session]);

  // Simple boolean computation doesn't need useMemo
  const isSessionComplete = session?.isComplete || false;

  // Free practice: unlimited arrows. A round caps the arrows of an end and
  // of the session (the round's distance and face only)
  const round = getRound(session?.roundId);
  const roundFull = Boolean(
    round &&
      currentEnd &&
      (currentEnd.arrows.length >= round.arrowsPerEnd ||
        (session?.ends ?? [])
          .filter(
            (end) =>
              end.targetSize === round.targetSize &&
              end.distance?.label === round.distance.label
          )
          .reduce((sum, end) => sum + end.arrows.length, 0) >= round.arrows)
  );
  const canAddArrow = Boolean(currentEnd && !isLoading && !roundFull);
  const canFinishEnd = currentEnd ? currentEnd.arrows.length > 0 : false;

  // The latest session, for actions that must not act on a stale render
  // (see removeLastArrow), and whether an undo is running
  const latestSessionRef = useRef<Session | null>(null);
  useLayoutEffect(() => {
    latestSessionRef.current = session;
  }, [session]);
  const undoInFlightRef = useRef(false);
  const [isUndoing, setIsUndoing] = useState(false);

  // Track if session creation is in progress to prevent concurrent calls
  const sessionInitInProgress = useRef(false);

  // ---------------------------------------------------------------------------
  // Lazy session creation
  //
  // A fresh session starts as a local draft (React state only). The first
  // scoring action persists it to IndexedDB and, when online, starts exactly
  // ONE backend creation (POST /api/init). Every action that happens while
  // creation is in flight awaits that same promise, then replays its backend
  // call (in order) against the backend IDs.
  // ---------------------------------------------------------------------------

  // The current session, while it is still a draft created by this hook
  const draftRef = useRef<LazyDraft | null>(null);
  // Round chosen for new sessions (kept across "Start New Session")
  const roundIdRef = useRef<string | null>(null);
  // A session adopted from anywhere (restored after a reload, resumed from
  // the server or the offline store, an undo) brings its round: the next
  // session carries it over, as when the round was chosen here
  useEffect(() => {
    if (session) roundIdRef.current = getRound(session.roundId)?.id ?? null;
  }, [session?.id, session?.roundId]); // eslint-disable-line react-hooks/exhaustive-deps
  // Local (offline_) id -> backend id, once the backend entity exists
  const idMapRef = useRef(new Map<string, string>());
  // Local (offline_) id -> backend id promise, while backend creation is in flight
  const pendingIdsRef = useRef(new Map<string, Promise<string | null>>());
  // Serializes IndexedDB writes with ID re-keying, so a write can never land
  // on a stale local id after its record has been moved to the backend id
  const localChainRef = useRef<Promise<unknown>>(Promise.resolve());
  // Serializes backend calls that had to wait for backend IDs (keeps order)
  const backendChainRef = useRef<Promise<unknown>>(Promise.resolve());
  // Arrow id -> its upload in flight, resolving to the backend arrow id (or
  // null if it failed). Live uploads are registered before the arrow is
  // stored, so session syncs never upload an arrow whose own upload is still
  // running; undo waits on it to delete the arrow on the backend by id.
  const arrowUploadsRef = useRef(new Map<string, Promise<string | null>>());
  // Serializes session syncs (syncSession), so two of them can never upload
  // the same arrows or create the same session twice
  const syncChainRef = useRef<Promise<unknown>>(Promise.resolve());
  // Local session ids whose backend creation (lazy creation or promotion) is
  // in flight: syncSession must not create them a second time
  const creatingRef = useRef(new Set<string>());

  const resolveId = useCallback(
    (id: string): string => idMapRef.current.get(id) ?? id,
    []
  );

  const runLocal = useCallback(<T>(fn: () => Promise<T>): Promise<T> => {
    const run = localChainRef.current.then(fn);
    localChainRef.current = run.catch(() => undefined);
    return run;
  }, []);

  /**
   * Run a backend call that needs the backend IDs of the given local IDs.
   * - All IDs already have backend IDs: runs immediately.
   * - Some backend creation is still in flight: queued (in call order) until
   *   the IDs resolve.
   * - No backend entity exists or will exist (offline-created session):
   *   skipped, like main's offline flow - the session is uploaded with all
   *   its data once complete (syncSession).
   * Returns null when skipped.
   */
  const withBackendIds = useCallback(
    <T>(
      ids: string[],
      label: string,
      fn: (backendIds: string[]) => Promise<T>
    ): Promise<T | null> | null => {
      const resolved = ids.map(resolveId);
      if (resolved.every((id) => !isLocalId(id))) {
        return fn(resolved);
      }

      const pending = resolved.map((id) =>
        isLocalId(id) ? pendingIdsRef.current.get(id) : Promise.resolve(id)
      );
      if (pending.some((p) => !p)) {
        console.log(
          `[useSession] Skipping ${label} sync (offline IDs, no backend creation pending)`
        );
        return null;
      }

      console.log(
        `[useSession] Deferring ${label} sync until backend IDs are available`
      );
      const run = backendChainRef.current.then(async () => {
        const backendIds = await Promise.all(pending);
        if (backendIds.some((id) => !id)) {
          console.log(
            `[useSession] Skipping deferred ${label} sync (backend creation failed)`
          );
          return null;
        }
        return fn(backendIds as string[]);
      });
      backendChainRef.current = run.catch(() => undefined);
      return run;
    },
    [resolveId]
  );

  /**
   * Move arrows stored under a local end id to its backend id (and optionally
   * a new session id). Must run inside runLocal.
   */
  const rekeyArrows = useCallback(
    async (fromEndId: string, toEndId: string, sessionId?: string) => {
      const arrows = await getArrowsForEnd(fromEndId);
      for (const arrow of arrows) {
        await saveArrowOffline({
          ...arrow,
          endId: toEndId,
          sessionId: sessionId ?? arrow.sessionId,
        });
      }
    },
    []
  );

  /**
   * Ends of a stored session (by end number) with their arrows that have not
   * reached the backend yet. Arrows whose live upload is still running are
   * left out.
   */
  const getUnsyncedArrows = useCallback(async (sessionId: string) => {
    const ends = (await getEndsForSession(sessionId)).sort(
      (a, b) => a.endNumber - b.endNumber
    );
    return Promise.all(
      ends.map(async (end) => ({
        end,
        arrows: (await getArrowsForEnd(end.id))
          .filter((a) => !a.isSynced && !arrowUploadsRef.current.has(a.id))
          .sort((a, b) => a.timestamp - b.timestamp),
      }))
    );
  }, []);

  /**
   * Mark a stored session synced, but only if every one of its arrows has
   * reached the backend (arrows with a live upload still running count as
   * uploaded: if that upload fails it marks the session unsynced again).
   * Must run inside runLocal.
   */
  const markSyncedIfClean = useCallback(
    async (sessionId: string): Promise<boolean> => {
      const record = await getSessionOffline(sessionId);
      if (!record) return false;
      const unsynced = (await getUnsyncedArrows(sessionId)).some(
        ({ arrows }) => arrows.length > 0
      );
      if (unsynced) {
        if (record.isSynced) {
          await saveSessionOffline({ ...record, isSynced: false });
        }
        return false;
      }
      if (!record.isSynced) {
        await saveSessionOffline({ ...record, isSynced: true });
      }
      return true;
    },
    [getUnsyncedArrows]
  );

  /**
   * Remember the backend session's start time on the stored record.
   * Must run inside runLocal.
   */
  const recordBackendStart = useCallback(
    async (sessionId: string, startTime?: number) => {
      if (!startTime) return;
      const record = await getSessionOffline(sessionId);
      if (record && record.backendStartTime !== startTime) {
        await saveSessionOffline({ ...record, backendStartTime: startTime });
      }
    },
    []
  );

  /**
   * Point every local reference of a draft at its backend IDs: IndexedDB
   * records (serialized with local writes), queued sync items, the in-memory
   * id map and React state.
   */
  const applyBackendIds = useCallback(
    async (
      draft: LazyDraft,
      mapping: Map<string, string>,
      {
        markSynced,
        backendStartTime,
      }: { markSynced: boolean; backendStartTime?: number }
    ) => {
      const backendSessionId = mapping.get(draft.sessionId)!;
      await runLocal(async () => {
        try {
          await updateOfflineSessionIds(draft.sessionId, backendSessionId);
          await recordBackendStart(backendSessionId, backendStartTime);
          for (const [localId, backendId] of mapping) {
            if (localId === draft.sessionId) continue;
            await updateOfflineEndIds(localId, backendId);
            await rekeyArrows(localId, backendId, backendSessionId);
          }
          if (markSynced) {
            // Synced only if no arrow missed the backend (e.g. one stored
            // after the device went offline while creation was in flight)
            await markSyncedIfClean(backendSessionId);
          }
          // Otherwise (data recorded offline) the record stays "unsynced"
          // like main does for sessions with offline changes, so a reload
          // still restores it; syncSession marks it synced once finished.
          await remapQueuedIds(mapping);
        } catch (error) {
          console.error('[useSession] Failed to re-key offline data:', error);
        }
        mapping.forEach((backendId, localId) =>
          idMapRef.current.set(localId, backendId)
        );
      });

      setSession((prev) => {
        if (!prev || prev.id !== draft.sessionId) return prev;
        return {
          ...prev,
          id: backendSessionId,
          ends: prev.ends.map((end) =>
            mapping.has(end.id) ? { ...end, id: mapping.get(end.id)! } : end
          ),
        };
      });
    },
    [runLocal, rekeyArrows, markSyncedIfClean, recordBackendStart]
  );

  /**
   * Record that a stored arrow is on the backend, and adopt the backend's
   * score for it. The backend scores every arrow itself, and its score is
   * the one stored and used by metrics: the practice screen must show the
   * same (e.g. the end's face on the backend was stale, or the backend has a
   * scoring rule this build lacks). Fixes the stored arrow, the stored
   * session totals and the session on screen. Call under runLocal.
   */
  const adoptBackendArrow = useCallback(
    async (arrowId: string, backendArrow: ArrowHit | null | undefined) => {
      const server = backendArrow
        ? { score: backendArrow.score, isX: backendArrow.isX }
        : undefined;
      const before = await markArrowSynced(
        arrowId,
        backendArrow?.id ?? undefined,
        server
      );
      if (!before || !server) return;

      console.log('[useSession] Adopting the backend score for an arrow:', {
        arrowId,
        local: before.score,
        backend: server.score,
      });
      const record = await getSessionOffline(before.sessionId);
      if (record) {
        await saveSessionOffline(adjustTotals(record, before, server));
      }
      setSession((prev) =>
        prev ? applyServerScore(prev, arrowId, server) : prev
      );
    },
    []
  );

  /**
   * Upload one stored arrow into a backend end (sync / promotion path).
   * Checked and registered as in flight under runLocal, so an undo either
   * deletes the arrow before (and the upload is skipped) or waits for the
   * upload and deletes the uploaded arrow by its backend id.
   * Returns false if the arrow was deleted or already uploaded meanwhile.
   */
  const uploadStoredArrow = useCallback(
    async (arrowId: string, endId: string): Promise<boolean> => {
      let settle: (backendId: string | null) => void = () => {};
      const arrow = await runLocal(async () => {
        const current = await getArrowOffline(arrowId);
        if (!current || current.isSynced) return null;
        arrowUploadsRef.current.set(
          arrowId,
          new Promise<string | null>((resolve) => {
            settle = resolve;
          })
        );
        return current;
      });
      if (!arrow) return false;

      let backendId: string | null = null;
      try {
        const created = await arrowsApi.addArrow(endId, {
          x: arrow.x,
          y: arrow.y,
          score: arrow.score as ArrowHit['score'],
          isX: arrow.isX,
          isMiss: arrow.score === 0,
          timestamp: arrow.timestamp,
          ...(arrow.targetSize ? { targetSize: arrow.targetSize } : {}),
        });
        backendId = created?.id ?? null;
        await runLocal(() => adoptBackendArrow(arrowId, created));
        return true;
      } finally {
        arrowUploadsRef.current.delete(arrowId);
        settle(backendId);
      }
    },
    [runLocal, adoptBackendArrow]
  );

  /**
   * Upload the arrows of a backend session that have not reached the backend
   * yet (e.g. shot while offline), in end and shot order. Ends that only
   * exist locally are created first. Returns the number of arrows (or ends)
   * that could not be uploaded, or 'orphaned' if the backend does not know
   * the session (see below).
   */
  const uploadUnsyncedArrows = useCallback(
    async (record: OfflineSession): Promise<number | 'orphaned'> => {
      const sessionId = record.id;
      const endsWithArrows = await getUnsyncedArrows(sessionId);
      let failures = 0;

      // "Unsynced" does not prove an arrow is missing from the backend:
      // records written by the previous release never marked arrows as
      // uploaded, and an upload can commit on the server while its response
      // is lost (timeout). Before uploading into ends the backend already
      // has, match local arrows to backend arrows by shot timestamp.
      const needsBackendState = endsWithArrows.some(
        ({ end, arrows }) => arrows.length > 0 && !isLocalId(resolveId(end.id))
      );
      let backendArrows: Map<string, ArrowHit[]> | null = null;
      if (needsBackendState) {
        try {
          const backendSession = await sessionsApi.getSession(sessionId);
          backendArrows = new Map(
            backendSession.ends.map((end) => [end.id!, [...end.arrows]])
          );
        } catch (error) {
          if (error instanceof ApiRequestError && error.status === 404) {
            // The backend has no such session for this user (a record left
            // by another user of this browser, or a session deleted on the
            // backend): retrying can never succeed. Keep the local data, but
            // mark the record synced so it is no longer retried or restored.
            console.warn(
              '[useSession] Backend session not found, marking the record orphaned:',
              sessionId
            );
            await runLocal(async () => {
              const current = await getSessionOffline(sessionId);
              if (current && !current.isSynced) {
                await saveSessionOffline({ ...current, isSynced: true });
              }
            });
            return 'orphaned';
          }
          // Uploading blindly could duplicate arrows: retry later
          console.error(
            '[useSession] Failed to fetch backend session for dedupe:',
            error
          );
          return endsWithArrows.reduce((n, e) => n + e.arrows.length, 0);
        }
      }

      for (let i = 0; i < endsWithArrows.length; i++) {
        const { end, arrows } = endsWithArrows[i];
        if (arrows.length === 0) continue;

        // Resolve the end's backend id, creating the end if needed
        let endId = resolveId(end.id);
        if (isLocalId(endId)) {
          const pending = pendingIdsRef.current.get(end.id);
          endId = (pending && (await pending)) || endId;
        }
        if (isLocalId(endId)) {
          try {
            const created = await sessionsApi.createEnd(sessionId, {
              bowType: record.settings.bowType as BowType,
              distance: record.settings.distance,
              targetSize: record.settings.targetSize as TargetSize,
            });
            if (!created.id) throw new Error('No end id returned');
            const localEndId = end.id;
            const backendEndId = created.id;
            await runLocal(async () => {
              await updateOfflineEndIds(localEndId, backendEndId);
              await rekeyArrows(localEndId, backendEndId);
              await remapQueuedIds(new Map([[localEndId, backendEndId]]));
              idMapRef.current.set(localEndId, backendEndId);
            });
            pendingIdsRef.current.delete(localEndId);
            endId = backendEndId;
          } catch (error) {
            console.error(
              `[useSession] Failed to create end ${end.endNumber}:`,
              error
            );
            // Stop here, so later ends are never created before this one
            // (end numbers follow creation order on the backend)
            failures += endsWithArrows
              .slice(i)
              .reduce((n, e) => n + e.arrows.length, 0);
            break;
          }
        }

        let uploaded = 0;
        const alreadyOnBackend = backendArrows?.get(endId) ?? [];
        for (const arrow of arrows) {
          const match = alreadyOnBackend.findIndex(
            (a) => a.timestamp === arrow.timestamp
          );
          if (match !== -1) {
            const [onBackend] = alreadyOnBackend.splice(match, 1);
            await runLocal(() => adoptBackendArrow(arrow.id, onBackend));
            continue;
          }
          try {
            if (await uploadStoredArrow(arrow.id, endId)) uploaded++;
          } catch (error) {
            console.error('[useSession] Failed to upload arrow:', error);
            failures++;
          }
        }

        // Refresh the end's arrow count on the backend
        if (
          uploaded > 0 &&
          (record.isComplete || i < endsWithArrows.length - 1)
        ) {
          await sessionsApi
            .finishEnd(sessionId, endId)
            .catch((error) =>
              console.warn('[useSession] Failed to finish end:', error)
            );
        }
        console.log(
          `[useSession] Uploaded ${uploaded}/${arrows.length} unsynced arrows for end ${end.endNumber}`
        );
      }

      return failures;
    },
    [
      getUnsyncedArrows,
      resolveId,
      runLocal,
      rekeyArrows,
      uploadStoredArrow,
      adoptBackendArrow,
    ]
  );

  /**
   * Bring a stored session up to date on the backend. Serialized: only one
   * sync runs at a time, and each one starts from the stored record.
   * - Local (offline_) session, complete: create it on the backend first
   *   (as main did), then continue as below.
   * - Backend session: upload every arrow that has not reached the backend,
   *   then, if complete, push the completion and mark the record synced.
   *   It is never marked synced while an arrow is missing; it is retried on
   *   the next reconnect / reload.
   */
  const syncSession = useCallback(
    (sessionId: string): Promise<void> => {
      const run = syncChainRef.current.then(async () => {
        // Let live arrow uploads finish (they mark their arrows synced)
        await Promise.allSettled([...arrowUploadsRef.current.values()]);

        let record = await getSessionOffline(sessionId);
        // Gone (e.g. re-keyed by another sync) or nothing left to do
        if (!record || record.isSynced) return;

        if (isLocalId(record.id)) {
          if (!record.isComplete) return; // in progress: promoted, not uploaded
          if (creatingRef.current.has(record.id)) {
            // Being created right now (e.g. finished during a promotion, then
            // the network flapped): that creation re-keys the record and
            // syncs it, uploading here would duplicate the session
            console.log(
              '[useSession] Skipping sync, backend creation in flight:',
              record.id
            );
            return;
          }
          const localId = record.id;
          const ends = (await getEndsForSession(localId)).sort(
            (a, b) => a.endNumber - b.endNumber
          );
          if (ends.length === 0) {
            console.warn(
              '[useSession] No ends found for offline session, skipping'
            );
            return;
          }

          console.log('[useSession] Uploading offline session:', {
            sessionId: localId,
            arrowCount: record.arrowCount,
          });
          const initResponse = await initApi.createInitialSession({
            targetSize: record.settings.targetSize as TargetSize,
            bowType: record.settings.bowType as BowType,
            distance: {
              value: parseInt(
                record.settings.distance.replace(/[^0-9]/g, ''),
                10
              ),
              label: record.settings.distance,
            },
            roundId: record.settings.roundId ?? null,
          });
          const backendId = initResponse.session.id;
          const mapping = new Map([
            [localId, backendId],
            [ends[0].id, initResponse.initialEnd.id!],
          ]);
          await runLocal(async () => {
            await updateOfflineSessionIds(localId, backendId);
            await recordBackendStart(
              backendId,
              initResponse.session.startTime || Date.now()
            );
            await updateOfflineEndIds(ends[0].id, initResponse.initialEnd.id!);
            await rekeyArrows(
              ends[0].id,
              initResponse.initialEnd.id!,
              backendId
            );
            await remapQueuedIds(mapping);
            mapping.forEach((b, l) => idMapRef.current.set(l, b));
          });
          console.log('[useSession] Backend session created:', {
            offlineSessionId: localId,
            backendSessionId: backendId,
          });

          record = await getSessionOffline(backendId);
          if (!record) return;
        }

        const failures = await uploadUnsyncedArrows(record);
        if (failures === 'orphaned') return;
        if (failures > 0) {
          throw new Error(
            `${failures} arrow(s) of session ${record.id} not uploaded yet`
          );
        }

        if (record.isComplete) {
          // The backend requires end_time > start_time, and the backend
          // session may have been created after the local end time (session
          // uploaded or promoted after it was finished)
          await sessionsApi.updateSession(record.id, {
            endTime: Math.max(
              record.endTime ?? record.lastModified,
              (record.backendStartTime ?? 0) + 1
            ),
            isComplete: true,
          });
          const backendId = record.id;
          const clean = await runLocal(() => markSyncedIfClean(backendId));
          console.log('[useSession] ✓ Session synced:', {
            sessionId: backendId,
            clean,
          });
        }
      });
      syncChainRef.current = run.catch(() => undefined);
      return run;
    },
    [
      runLocal,
      rekeyArrows,
      uploadUnsyncedArrows,
      markSyncedIfClean,
      recordBackendStart,
    ]
  );

  /**
   * Create the backend session for a draft on its first scoring action.
   * Concurrent callers share the promises registered in pendingIdsRef.
   */
  const startBackendCreation = useCallback(
    (draft: LazyDraft, settings: EndSettings) => {
      draft.backendState = 'pending';
      creatingRef.current.add(draft.sessionId);

      const creation = (async (): Promise<BackendIds | null> => {
        let ids: BackendIds;
        try {
          const initResponse = await initApi.createInitialSession(settings);
          ids = {
            sessionId: initResponse.session.id,
            endId: initResponse.initialEnd.id!,
            startTime: initResponse.session.startTime,
          };
        } catch (error) {
          console.warn(
            '[useSession] Backend session creation failed, will retry when back online / on next action:',
            error
          );
          // Keep the session local; promoteLocalSession retries (uploading
          // everything recorded so far) on reconnect or the next action
          draft.backendState = 'local';
          pendingIdsRef.current.delete(draft.sessionId);
          pendingIdsRef.current.delete(draft.endId);
          creatingRef.current.delete(draft.sessionId);
          return null;
        }

        console.log('[useSession] Backend session created lazily:', {
          offlineSessionId: draft.sessionId,
          backendSessionId: ids.sessionId,
          offlineEndId: draft.endId,
          backendEndId: ids.endId,
        });

        await applyBackendIds(
          draft,
          new Map([
            [draft.sessionId, ids.sessionId],
            [draft.endId, ids.endId],
          ]),
          { markSynced: true, backendStartTime: ids.startTime }
        );
        draft.backendState = 'created';
        creatingRef.current.delete(draft.sessionId);
        return ids;
      })();

      pendingIdsRef.current.set(
        draft.sessionId,
        creation.then((ids) => ids?.sessionId ?? null)
      );
      pendingIdsRef.current.set(
        draft.endId,
        creation.then((ids) => ids?.endId ?? null)
      );
    },
    [applyBackendIds]
  );

  /**
   * Upload a draft that was used while offline (or whose creation failed)
   * and is still in progress: create the session, its ends and the arrows
   * recorded so far, then switch everything over to the backend IDs.
   * Completed sessions are left to syncSession, as on main.
   */
  const promoteLocalSession = useCallback(
    (draft: LazyDraft) => {
      if (draft.backendState !== 'local' || !isOnline()) return;
      draft.backendState = 'pending';
      creatingRef.current.add(draft.sessionId);

      let settle: (mapping: Map<string, string> | null) => void = () => {};
      const idsReady = new Promise<Map<string, string> | null>((resolve) => {
        settle = resolve;
      });
      const registered: string[] = [];
      const revert = () => {
        draft.backendState = 'local';
        registered.forEach((id) => pendingIdsRef.current.delete(id));
        creatingRef.current.delete(draft.sessionId);
        settle(null);
      };

      (async () => {
        // 1. Snapshot local data, serialized with local writes: anything
        //    written before is uploaded here; anything after finds the
        //    pending IDs registered below and replays itself afterwards.
        const snapshot = await runLocal(async () => {
          const record = await getSessionOffline(draft.sessionId);
          if (!record || record.isComplete) return null;
          const ends = (await getEndsForSession(draft.sessionId)).sort(
            (a, b) => a.endNumber - b.endNumber
          );
          const endsWithArrows = await Promise.all(
            ends.map(async (end) => ({
              end,
              arrows: (await getArrowsForEnd(end.id)).sort(
                (a, b) => a.timestamp - b.timestamp
              ),
            }))
          );
          for (const id of [draft.sessionId, ...ends.map((e) => e.id)]) {
            registered.push(id);
            pendingIdsRef.current.set(
              id,
              idsReady.then((mapping) => mapping?.get(id) ?? null)
            );
          }
          return { record, endsWithArrows };
        });

        if (!snapshot || snapshot.endsWithArrows.length === 0) {
          revert();
          // Finished before it could be promoted: a sync skipped while this
          // promotion was registered must still upload it
          syncSession(draft.sessionId).catch((error) =>
            console.warn('[useSession] Offline session sync failed:', error)
          );
          return;
        }

        console.log('[useSession] Promoting local session to backend:', {
          sessionId: draft.sessionId,
          ends: snapshot.endsWithArrows.length,
        });

        // 2. Create the session (the only step whose failure means "retry later")
        const settings = snapshot.record.settings;
        let initResponse;
        try {
          initResponse = await initApi.createInitialSession({
            targetSize: settings.targetSize as TargetSize,
            bowType: settings.bowType as BowType,
            distance: {
              value: parseInt(settings.distance.replace(/[^0-9]/g, ''), 10),
              label: settings.distance,
            },
            roundId: settings.roundId ?? null,
          });
        } catch (error) {
          console.warn('[useSession] Session promotion failed:', error);
          revert();
          return;
        }

        const backendSessionId = initResponse.session.id;
        const mapping = new Map<string, string>([
          [draft.sessionId, backendSessionId],
        ]);

        // 3. Ends and arrows recorded so far
        const { endsWithArrows } = snapshot;
        for (let i = 0; i < endsWithArrows.length; i++) {
          const { end, arrows } = endsWithArrows[i];
          try {
            const backendEndId =
              i === 0
                ? initResponse.initialEnd.id!
                : (
                    await sessionsApi.createEnd(backendSessionId, {
                      bowType: settings.bowType as BowType,
                      distance: settings.distance,
                      targetSize: settings.targetSize as TargetSize,
                    })
                  ).id!;
            mapping.set(end.id, backendEndId);

            for (const arrow of arrows) {
              try {
                await uploadStoredArrow(arrow.id, backendEndId);
              } catch (error) {
                // Left unsynced: retried by the syncSession below
                console.error('[useSession] Failed to upload arrow:', error);
              }
            }

            if (i < endsWithArrows.length - 1) {
              await sessionsApi
                .finishEnd(backendSessionId, backendEndId)
                .catch((error) =>
                  console.warn('[useSession] Failed to finish end:', error)
                );
            }
          } catch (error) {
            // Stop here: creating later ends first would give them lower
            // end numbers on the backend. The syncSession below creates
            // this end and the following ones, in order.
            console.error(
              `[useSession] Failed to create end ${end.endNumber}:`,
              error
            );
            break;
          }
        }

        // 4. Switch local references over and release deferred actions
        await applyBackendIds(draft, mapping, {
          markSynced: false,
          backendStartTime: initResponse.session.startTime,
        });
        draft.backendState = 'created';
        creatingRef.current.delete(draft.sessionId);
        settle(mapping);
        console.log('[useSession] ✓ Local session promoted:', {
          offlineSessionId: draft.sessionId,
          backendSessionId,
        });
        syncManager.triggerSync().catch(() => undefined);
        // Retry anything that failed above and, if the session was finished
        // meanwhile, push the completion
        syncSession(backendSessionId).catch((error) =>
          console.warn('[useSession] Post-promotion sync incomplete:', error)
        );
      })().catch((error) => {
        console.error('[useSession] Session promotion error:', error);
        if (draft.backendState === 'pending') revert();
      });
    },
    [runLocal, applyBackendIds, syncSession, uploadStoredArrow]
  );

  /**
   * Scoring action on a draft: on the first one persist it locally and, if
   * online, start the (single, shared) backend creation using the end's
   * current settings. If the draft is still local-only (first action was
   * offline or creation failed) and we are online, promote it. Idempotent.
   */
  const materializeDraft = useCallback(
    (sessionState: Session, end: End) => {
      const draft = draftRef.current;
      if (!draft || draft.sessionId !== sessionState.id) return;

      const settings: EndSettings = {
        targetSize: end.targetSize || targetSize,
        bowType: end.bowType || options.bowType || 'recurve',
        distance: end.distance || distance,
        roundId: sessionState.roundId ?? null,
      };

      if (!draft.localPersist) {
        const now = Date.now();
        draft.localPersist = runLocal(async () => {
          await saveSessionOffline({
            id: draft.sessionId,
            startTime: draft.startTime,
            totalScore: 0,
            arrowCount: 0,
            xCount: 0,
            tenCount: 0,
            average: 0,
            isComplete: false,
            isSynced: false,
            lastModified: now,
            settings: {
              bowType: settings.bowType || 'recurve',
              distance: settings.distance.label,
              targetSize: settings.targetSize,
              roundId: settings.roundId ?? null,
            },
            endIds: [draft.endId],
          });
          await saveEndOffline({
            id: draft.endId,
            sessionId: draft.sessionId,
            endNumber: 1,
            arrowIds: [],
            isSynced: false,
            lastModified: now,
          });
          console.log('[useSession] Draft session persisted offline:', {
            sessionId: draft.sessionId,
          });
        });
        draft.localPersist.catch((error) => {
          console.error('[useSession] Failed to persist draft session:', error);
        });
      }

      if (draft.backendState === 'none') {
        if (isOnline()) {
          startBackendCreation(draft, settings);
        } else {
          // Offline first action: keep it local; promoted on reconnect
          draft.backendState = 'local';
          console.log(
            '[useSession] Offline on first action - session stays local until back online'
          );
        }
      } else if (draft.backendState === 'local') {
        promoteLocalSession(draft);
      }
    },
    [
      runLocal,
      startBackendCreation,
      promoteLocalSession,
      targetSize,
      distance,
      options.bowType,
    ]
  );

  const startSession = useCallback(
    async (forceReset = false) => {
      // Prevent concurrent session creation if session already exists, unless it's a forced reset
      if (!forceReset && session) {
        console.log('[useSession] Session already exists, skipping init');
        return;
      }

      // Check init in progress, but allow to proceed if we might need to restore
      if (!forceReset && sessionInitInProgress.current) {
        console.log('[useSession] Session init already in progress, skipping');
        return;
      }

      sessionInitInProgress.current = true;
      setIsLoading(true);

      try {
        const online = isOnline();

        // Check for unsynced offline sessions first (restoration feature)
        // This MUST happen before checking for existing session to handle page reloads
        if (!forceReset) {
          try {
            console.log(
              '[useSession] Checking for unsynced sessions to restore...'
            );
            const unsyncedSessions = await getUnsyncedSessions();

            console.log(
              '[useSession] Found unsynced sessions:',
              unsyncedSessions.length,
              unsyncedSessions.map((s) => ({
                id: s.id,
                isSynced: s.isSynced,
                arrows: s.arrowCount,
              }))
            );

            if (unsyncedSessions.length > 0) {
              // If online, sync in the background (non-blocking): complete
              // sessions are uploaded and completed; in-progress sessions
              // already on the backend get the arrows they are missing (the
              // restored session would otherwise wait for Finish or a
              // network event). In-progress local sessions are restored and
              // uploaded once finished, as on main.
              if (online) {
                const toSync = unsyncedSessions.filter(
                  (s) => s.isComplete || !isLocalId(s.id)
                );

                if (toSync.length > 0) {
                  console.log(
                    `[useSession] Syncing ${toSync.length} unsynced sessions in background...`
                  );

                  Promise.all(
                    toSync.map((session) =>
                      syncSession(session.id).catch((error) => {
                        console.error(
                          `[useSession] Failed to sync offline session ${session.id}:`,
                          error
                        );
                      })
                    )
                  ).then(() => {
                    console.log('[useSession] Unsynced sessions synced');
                  });
                }
              }
            }

            // Restore the most recent unsynced session that is still in
            // progress. Finished sessions are uploaded (above), never
            // restored: after "Start New Session" the user must land on a
            // fresh session, even if the finished one is not synced yet.
            const inProgressSessions = unsyncedSessions.filter(
              (s) => !s.isComplete
            );
            if (inProgressSessions.length > 0) {
              const mostRecent = inProgressSessions.sort(
                (a, b) => b.lastModified - a.lastModified
              )[0];

              console.log(
                '[useSession] Restoring offline session:',
                mostRecent.id,
                'arrows:',
                mostRecent.arrowCount
              );

              // Load all ends for this session
              const offlineEnds = await getEndsForSession(mostRecent.id);

              // Load arrows for each end and reconstruct the session
              const restoredEnds: End[] = await Promise.all(
                offlineEnds.map(async (offlineEnd) => {
                  const arrows = await getArrowsForEnd(offlineEnd.id);

                  // Convert offline arrows to ArrowHit format
                  const restoredArrows: ArrowHit[] = arrows.map((arrow) => ({
                    id: arrow.id,
                    x: arrow.x,
                    y: arrow.y,
                    score: arrow.score as
                      | 0
                      | 1
                      | 2
                      | 3
                      | 4
                      | 5
                      | 6
                      | 7
                      | 8
                      | 9
                      | 10,
                    isX: arrow.isX,
                    isMiss: arrow.score === 0,
                    timestamp: arrow.timestamp,
                  }));

                  // Calculate end total
                  const endTotal = restoredArrows.reduce(
                    (sum, arrow) => sum + arrow.score,
                    0
                  );

                  // Parse distance from settings
                  const distanceValue = parseInt(
                    mostRecent.settings.distance,
                    10
                  );
                  const distanceLabel = mostRecent.settings.distance.replace(
                    /^\d+/,
                    ''
                  );

                  return {
                    id: offlineEnd.id,
                    endNumber: offlineEnd.endNumber,
                    endTotal,
                    arrows: restoredArrows,
                    bowType: mostRecent.settings.bowType as BowType,
                    distance: {
                      value: distanceValue,
                      label: mostRecent.settings.distance,
                      unit: distanceLabel as 'm' | 'y',
                    },
                    targetSize: mostRecent.settings.targetSize as TargetSize,
                    numArrows: restoredArrows.length,
                  };
                })
              );

              // Sort ends by endNumber
              restoredEnds.sort((a, b) => a.endNumber - b.endNumber);

              // Reconstruct the full session
              const restoredSession: Session = {
                id: mostRecent.id,
                startTime: mostRecent.startTime,
                endTime: mostRecent.endTime,
                totalScore: mostRecent.totalScore,
                arrowCount: mostRecent.arrowCount,
                xCount: mostRecent.xCount,
                tenCount: mostRecent.tenCount,
                average: mostRecent.average,
                ends: restoredEnds,
                isComplete: mostRecent.isComplete,
                roundId: mostRecent.settings.roundId ?? null,
              };

              draftRef.current = null; // Restored sessions are not lazy drafts
              setSession(restoredSession);
              setIsLoading(false);
              sessionInitInProgress.current = false; // Clear flag after successful restoration

              console.log(
                '[useSession] ✓ Successfully restored offline session:',
                {
                  sessionId: restoredSession.id,
                  endCount: restoredEnds.length,
                  arrowCount: restoredSession.arrowCount,
                  totalScore: restoredSession.totalScore,
                  isSynced: mostRecent.isSynced,
                }
              );

              return; // Exit early - session restored
            }
          } catch (error) {
            console.log(
              '[useSession] No offline session to restore (expected on first load):',
              error
            );
            // Continue to create new session if restoration fails
          }
        }

        console.log(
          '[useSession] No unsynced sessions found, creating new session...'
        );

        // Lazy creation: build a local draft in React state only. Nothing is
        // written to IndexedDB or the backend until the first scoring action
        // (see materializeDraft), so loading/reloading the page never creates
        // an empty session row.
        const sessionId = `offline_session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        const endId = `offline_end_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        const now = Date.now();

        // A round carried over from the previous session sets the face and
        // distance of the new session's first end
        const carriedRound = getRound(roundIdRef.current);
        const initialEnd: End = {
          id: endId,
          endNumber: 1,
          endTotal: 0,
          arrows: [],
          bowType: options.bowType || 'recurve',
          distance: carriedRound?.distance ?? options.distance,
          targetSize: carriedRound?.targetSize ?? options.targetSize,
          numArrows: 0,
        };

        const newSession: Session = {
          id: sessionId,
          startTime: now,
          endTime: undefined,
          totalScore: 0,
          arrowCount: 0,
          xCount: 0,
          tenCount: 0,
          average: 0,
          ends: [initialEnd],
          isComplete: false,
          roundId: roundIdRef.current,
        };

        draftRef.current = {
          sessionId,
          endId,
          startTime: now,
          localPersist: null,
          backendState: 'none',
        };

        setSession(newSession);
        setIsLoading(false);

        console.log('[useSession] Draft session ready (not persisted yet):', {
          sessionId,
          endId,
        });
      } catch (error) {
        console.error('Failed to initialize session:', error);
        // Don't throw - gracefully handle by setting loading to false
        // The offline session may have been created above, or user can retry
        setIsLoading(false);
        sessionInitInProgress.current = false;

        // Note: We used to throw here if online, but that breaks PWA offline-first
        // Now we gracefully handle all failures - if offline session was created, great!
        // If not, user will see empty state and can try again when network returns
      } finally {
        sessionInitInProgress.current = false;
      }
    },
    [session, options, syncSession]
  );

  const addArrow = useCallback(
    async (
      pixelX: number,
      pixelY: number,
      svgWidth: number,
      svgHeight: number
    ) => {
      if (!currentEnd || !session) return;

      const activeTargetSize = currentEnd.targetSize ?? targetSize;
      const { x: targetX, y: targetY } = pixelToTargetCoordinates(
        pixelX,
        pixelY,
        svgWidth,
        svgHeight,
        activeTargetSize
      );

      const scoreResult = calculateScore(targetX, targetY, activeTargetSize);

      const newArrow: ArrowHit = {
        id: `arrow_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        x: targetX,
        y: targetY,
        score: scoreResult.score as 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10,
        isX: scoreResult.isX,
        isMiss: scoreResult.score === 0,
        timestamp: Date.now(),
      };

      // Lazy creation: the first arrow on a draft persists it and starts the
      // single shared backend creation (no-op for later arrows)
      materializeDraft(session, currentEnd);

      // Register the live upload before the arrow is stored, so a session
      // sync never uploads it a second time. Settled exactly once below.
      let settleUpload: ((backendId: string | null) => void) | null = null;
      let uploadedId: string | null = null;
      const liveUpload = isOnline();
      if (liveUpload) {
        arrowUploadsRef.current.set(
          newArrow.id,
          new Promise<string | null>((resolve) => {
            settleUpload = (backendId) => {
              arrowUploadsRef.current.delete(newArrow.id);
              resolve(backendId);
            };
          })
        );
      }
      const releaseUpload = () => {
        const settle = settleUpload as ((id: string | null) => void) | null;
        settleUpload = null;
        settle?.(uploadedId);
      };
      // The arrow did not reach the backend: the session must not count as
      // synced (it is uploaded by syncSession on finish / reconnect / reload)
      const markUploadMissed = () =>
        runLocal(async () => {
          const record = await getSessionOffline(resolveId(session.id));
          if (record?.isSynced) {
            await saveSessionOffline({ ...record, isSynced: false });
          }
        }).catch(() => undefined);

      try {
        // ✅ ALWAYS save offline first (serialized with ID re-keying)
        await runLocal(async () => {
          const sessionId = resolveId(session.id);
          const endId = resolveId(currentEnd.id);

          const offlineArrow: OfflineArrow = {
            id: newArrow.id,
            endId,
            sessionId,
            score: newArrow.score,
            isX: newArrow.isX,
            x: newArrow.x,
            y: newArrow.y,
            timestamp: newArrow.timestamp,
            isSynced: false,
            targetSize: activeTargetSize,
          };

          await saveArrowOffline(offlineArrow);

          // Update offline session with new statistics
          // IMPORTANT: Preserve isSynced status ONLY if:
          // 1. Session has a backend ID (not offline ID)
          // 2. We're currently ONLINE (so the arrow sync will succeed)
          // 3. The existing session was already synced
          // If we're offline, we MUST mark as unsynced because new data can't be synced
          const hasBackendId = !isLocalId(sessionId);
          const currentlyOnline = isOnline();

          // Stored record is the source of truth for running totals (the
          // `session` closure can be stale when arrows are added quickly)
          const existingOfflineSession = await getSessionOffline(sessionId);
          const base = existingOfflineSession ?? session;
          const shouldPreserveSyncStatus =
            hasBackendId &&
            currentlyOnline &&
            existingOfflineSession?.isSynced === true;

          const newTotal = base.totalScore + newArrow.score;
          const newCount = base.arrowCount + 1;
          const updatedSession: OfflineSession = {
            id: sessionId,
            startTime: session.startTime,
            endTime: session.endTime,
            totalScore: newTotal,
            arrowCount: newCount,
            xCount: base.xCount + (newArrow.isX ? 1 : 0),
            tenCount: base.tenCount + (newArrow.score === 10 ? 1 : 0),
            average: newTotal / newCount,
            isComplete: session.isComplete,
            isSynced: shouldPreserveSyncStatus ? true : false,
            lastModified: Date.now(),
            settings: {
              bowType: currentEnd.bowType || 'recurve',
              distance: currentEnd.distance?.label || distance.label,
              targetSize: currentEnd.targetSize || targetSize,
              roundId: session.roundId ?? null,
            },
            endIds: session.ends
              .map((e) => e.id)
              .filter((id): id is string => id !== undefined)
              .map(resolveId),
          };

          await saveSessionOffline(updatedSession);

          console.log('[useSession] Arrow saved offline:', {
            arrowId: newArrow.id,
            endId,
            score: newArrow.score,
          });
        });

        // ✅ Update local state immediately - UI updates instantly
        // (match the end by local or backend id: it may have been re-keyed)
        const endIds = [currentEnd.id, resolveId(currentEnd.id)];
        setSession((prevSession) => {
          if (!prevSession) return prevSession;

          const updatedEnds = prevSession.ends.map((end) =>
            endIds.includes(end.id)
              ? {
                  ...end,
                  arrows: [...end.arrows, newArrow],
                  endTotal: end.endTotal + newArrow.score,
                }
              : end
          );

          const newTotalScore = updatedEnds.reduce(
            (sum, end) => sum + end.endTotal,
            0
          );
          const newArrowCount = updatedEnds.reduce(
            (sum, end) => sum + end.arrows.length,
            0
          );

          // Calculate X count and ten count from all arrows
          const allArrows = updatedEnds.flatMap((end) => end.arrows);
          const newXCount = allArrows.filter((arrow) => arrow.isX).length;
          const newTenCount = allArrows.filter(
            (arrow) => arrow.score === 10
          ).length;

          // Calculate average score per arrow
          const newAverage =
            newArrowCount > 0 ? newTotalScore / newArrowCount : 0;

          return {
            ...prevSession,
            ends: updatedEnds,
            totalScore: newTotalScore,
            arrowCount: newArrowCount,
            xCount: newXCount,
            tenCount: newTenCount,
            average: newAverage,
          };
        });

        // ✅ Backend sync in BACKGROUND (non-blocking). If the end is still
        // being created on the backend, this waits for (and shares) that
        // creation instead of creating anything itself.
        const upload =
          liveUpload && isOnline() && currentEnd.id
            ? withBackendIds([currentEnd.id], 'arrow', ([endId]) =>
                arrowsApi.addArrow(endId, {
                  x: newArrow.x,
                  y: newArrow.y,
                  score: newArrow.score,
                  isX: newArrow.isX,
                  isMiss: newArrow.isMiss,
                  timestamp: newArrow.timestamp,
                  targetSize: activeTargetSize,
                })
              )
            : null;
        if (!upload) {
          await markUploadMissed();
          releaseUpload();
        } else {
          upload
            .then(async (backendArrow) => {
              if (!backendArrow) {
                await markUploadMissed();
                return;
              }
              uploadedId = backendArrow.id ?? null;
              await runLocal(() =>
                adoptBackendArrow(newArrow.id, backendArrow)
              );
              console.log('[useSession] Arrow synced to backend:', {
                offlineId: newArrow.id,
                backendId: backendArrow.id,
              });
            })
            .catch(async (error) => {
              console.warn(
                '[useSession] Arrow sync failed, will retry:',
                error
              );
              // Not queued individually: the arrow stays unsynced locally
              // and is uploaded by syncSession (finish / reconnect / reload)
              await markUploadMissed();
            })
            .finally(releaseUpload);
        }
      } catch (error) {
        releaseUpload();
        console.error('[useSession] Failed to add arrow:', error);
        // Arrow is already saved locally, so don't throw
        // This ensures UI stays responsive even if there are errors
      }
    },
    [
      currentEnd,
      session,
      targetSize,
      distance,
      materializeDraft,
      runLocal,
      resolveId,
      withBackendIds,
      adoptBackendArrow,
    ]
  );

  const removeLastArrow = useCallback(async () => {
    // One undo at a time (a double tap must remove one arrow, not two), and
    // the arrow is taken from the latest session, not this render's closure
    if (undoInFlightRef.current) return;
    const undoSession = latestSessionRef.current;
    const undoEnd = undoSession?.ends[undoSession.ends.length - 1];
    if (!undoSession || !undoEnd || undoEnd.arrows.length === 0) return;

    const lastArrow = undoEnd.arrows[undoEnd.arrows.length - 1];
    undoInFlightRef.current = true;
    setIsUndoing(true);

    try {
      // What the backend knows about the arrow, read atomically with its
      // local deletion: its backend id if uploaded, or its upload in flight
      // (a sync that has not reached it yet skips it once it is deleted)
      let storedBackendId: string | undefined;
      let uploadInFlight: Promise<string | null> | undefined;

      // ✅ ALWAYS delete from offline storage first (serialized with re-keying)
      await runLocal(async () => {
        storedBackendId = (await getArrowOffline(lastArrow.id))?.backendId;
        uploadInFlight = arrowUploadsRef.current.get(lastArrow.id);
        await deleteArrowOffline(lastArrow.id);

        const sessionId = resolveId(undoSession.id);

        // Update offline session with new statistics
        // IMPORTANT: Preserve isSynced status ONLY if online and already synced
        const hasBackendId = !isLocalId(sessionId);
        const currentlyOnline = isOnline();
        const existingOfflineSession = await getSessionOffline(sessionId);
        const base = existingOfflineSession ?? undoSession;
        const shouldPreserveSyncStatus =
          hasBackendId &&
          currentlyOnline &&
          existingOfflineSession?.isSynced === true;

        const newCount = Math.max(base.arrowCount - 1, 0);
        const newTotal = base.totalScore - lastArrow.score;
        const updatedSession: OfflineSession = {
          id: sessionId,
          startTime: undoSession.startTime,
          endTime: undoSession.endTime,
          totalScore: newTotal,
          arrowCount: newCount,
          xCount: base.xCount - (lastArrow.isX ? 1 : 0),
          tenCount: base.tenCount - (lastArrow.score === 10 ? 1 : 0),
          average: newCount > 0 ? newTotal / newCount : 0,
          isComplete: undoSession.isComplete,
          isSynced: shouldPreserveSyncStatus ? true : false,
          lastModified: Date.now(),
          settings: {
            bowType: undoEnd.bowType || 'recurve',
            distance: undoEnd.distance?.label || distance.label,
            targetSize: undoEnd.targetSize || targetSize,
            roundId: undoSession.roundId ?? null,
          },
          endIds: undoSession.ends
            .map((e) => e.id)
            .filter((id): id is string => id !== undefined)
            .map(resolveId),
        };

        await saveSessionOffline(updatedSession);

        console.log('[useSession] Arrow deleted offline:', {
          arrowId: lastArrow.id,
          endId: resolveId(undoEnd.id),
        });
      });

      // ✅ Update local state immediately - UI updates instantly. Remove this
      // arrow by id; the ref is updated now so that an undo that starts
      // before the re-render sees the arrow as gone.
      const endIds = [undoEnd.id, resolveId(undoEnd.id)];
      latestSessionRef.current = withoutArrow(undoSession, endIds, lastArrow);
      setSession((prevSession) =>
        prevSession ? withoutArrow(prevSession, endIds, lastArrow) : prevSession
      );

      // ✅ Backend sync in BACKGROUND (non-blocking): delete exactly this
      // arrow by its backend id, never "the last one" (arrows can reach the
      // backend out of shot order, or not at all)
      if (isOnline()) {
        const backendIdOf = async (id: string): Promise<string | null> => {
          const resolved = resolveId(id);
          if (!isLocalId(resolved)) return resolved;
          return (await pendingIdsRef.current.get(id)) ?? null;
        };
        const removeOnBackend = async () => {
          let backendArrowId =
            storedBackendId ?? (uploadInFlight ? await uploadInFlight : null);
          if (!backendArrowId && undoEnd.id) {
            // Not known to be uploaded, but it may be there anyway: record
            // written by the previous release, or an upload whose response
            // was lost. Look it up by shot timestamp.
            const sessionId = await backendIdOf(undoSession.id);
            const endId = await backendIdOf(undoEnd.id);
            if (!sessionId || !endId) return 'not on backend';
            const backendSession = await sessionsApi.getSession(sessionId);
            backendArrowId =
              backendSession.ends
                .find((end) => end.id === endId)
                ?.arrows.find((a) => a.timestamp === lastArrow.timestamp)?.id ??
              null;
          }
          if (!backendArrowId) return 'not on backend';
          await arrowsApi.removeArrow(backendArrowId);
          return 'removed';
        };
        removeOnBackend()
          .then((result) => {
            console.log(
              '[useSession] Arrow deletion synced to backend:',
              result
            );
          })
          .catch((error) => {
            console.error('[useSession] Arrow deletion sync failed:', error);
            // Note: Arrow already deleted locally, can't easily re-queue
            // User will need to manually fix data inconsistency if this fails
          });
      }
    } catch (error) {
      console.error('[useSession] Failed to remove arrow:', error);
      // Re-throw since this is a critical operation that affects scoring
      throw error;
    } finally {
      undoInFlightRef.current = false;
      setIsUndoing(false);
    }
  }, [distance, targetSize, runLocal, resolveId]);

  const finishCurrentEnd = useCallback(async () => {
    if (!currentEnd || currentEnd.arrows.length === 0 || !session) return;

    try {
      // ✅ Always create next end offline first (instant)
      const nextEndId = `offline_end_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      const nextEndNumber = currentEnd.endNumber + 1;

      const nextEnd: End = {
        id: nextEndId,
        endNumber: nextEndNumber,
        endTotal: 0,
        arrows: [],
        bowType: currentEnd.bowType,
        distance: currentEnd.distance,
        targetSize: currentEnd.targetSize,
        numArrows: 0,
      };

      // Save next end to offline storage
      await runLocal(() =>
        saveEndOffline({
          id: nextEndId,
          sessionId: resolveId(session.id),
          endNumber: nextEndNumber,
          arrowIds: [],
          isSynced: false,
          lastModified: Date.now(),
        })
      );

      console.log('[useSession] Next end created offline:', {
        endId: nextEndId,
        endNumber: nextEndNumber,
      });

      // ✅ Update local state immediately - UI updates instantly
      const endIds = [currentEnd.id, resolveId(currentEnd.id)];
      setSession((prevSession) => {
        if (!prevSession) return prevSession;

        return {
          ...prevSession,
          ends: [
            ...prevSession.ends.map((end) =>
              endIds.includes(end.id)
                ? { ...end, numArrows: end.arrows.length }
                : end
            ),
            nextEnd,
          ],
        };
      });

      // ✅ Sync to backend when online (await to ensure tests can detect completion)
      if (isOnline() && currentEnd.id) {
        const nextEndBackendId = withBackendIds(
          [session.id, currentEnd.id],
          'finish end',
          async ([sessionId, endId]) => {
            // Finish current end on backend
            await sessionsApi.finishEnd(sessionId, endId);
            console.log('[useSession] Current end finished on backend:', {
              endId,
            });

            // Create next end on backend
            const apiEnd = await sessionsApi.createEnd(sessionId, {
              bowType: currentEnd.bowType,
              distance: currentEnd.distance?.label || '18m',
              targetSize: currentEnd.targetSize,
            });

            console.log('[useSession] Next end synced to backend:', {
              offlineId: nextEndId,
              backendId: apiEnd.id,
            });

            const backendEndId = apiEnd.id;
            if (!backendEndId) return null;

            // Update IndexedDB (end + arrows already shot into it), queued
            // sync items / pictures captured on it meanwhile, and map ids
            await runLocal(async () => {
              await updateOfflineEndIds(nextEndId, backendEndId);
              await rekeyArrows(nextEndId, backendEndId);
              await remapQueuedIds(new Map([[nextEndId, backendEndId]]));
              idMapRef.current.set(nextEndId, backendEndId);
            });

            // Update React state with backend ID
            setSession((prev) => {
              if (!prev) return prev;
              return {
                ...prev,
                ends: prev.ends.map((end) =>
                  end.id === nextEndId ? { ...end, id: backendEndId } : end
                ),
              };
            });

            return backendEndId;
          }
        );

        if (nextEndBackendId) {
          const guarded = nextEndBackendId.catch((error) => {
            console.warn(
              '[useSession] Backend sync failed (non-critical):',
              error
            );
            // End is already created locally, so don't throw
            return null;
          });
          // Actions on the next end wait for its backend id instead of
          // being skipped while it is being created
          pendingIdsRef.current.set(nextEndId, guarded);
          await guarded;
        }
      }
    } catch (error) {
      console.error('Failed to finish end:', error);
      // End is already created locally, so don't throw
    }
  }, [currentEnd, session, runLocal, resolveId, rekeyArrows, withBackendIds]);

  const finishSession = useCallback(async () => {
    if (!session) return;

    try {
      const endTime = Date.now();

      // ✅ Mark session as complete immediately to prevent flickering
      setSession((prevSession) => {
        if (!prevSession) return prevSession;

        // Remove the last end if it has no arrows
        const shouldRemoveLastEnd =
          currentEnd && currentEnd.arrows.length === 0;
        const updatedEnds = shouldRemoveLastEnd
          ? prevSession.ends.slice(0, -1)
          : prevSession.ends;

        return {
          ...prevSession,
          ends: updatedEnds,
          endTime,
          isComplete: true, // Mark complete in same update to prevent flicker
        };
      });

      // Save to offline storage (an untouched draft has nothing stored)
      await runLocal(async () => {
        const sessionId = resolveId(session.id);
        const offlineSession = await getSessionOffline(sessionId);
        if (offlineSession) {
          offlineSession.endTime = endTime;
          offlineSession.isComplete = true;
          offlineSession.lastModified = Date.now();
          // Unsynced until syncSession has pushed the completion and every
          // arrow; retried on reconnect / reload if that does not happen now
          offlineSession.isSynced = false;

          await saveSessionOffline(offlineSession);
        }
      });

      console.log('[useSession] Session finished offline:', {
        sessionId: resolveId(session.id),
        endTime,
      });

      // ✅ Backend sync in BACKGROUND (non-blocking): upload any arrow that
      // has not reached the backend, then push the completion. If the
      // session is still being created, this waits for (and runs after) it.
      if (isOnline()) {
        const sync =
          withBackendIds([session.id], 'session finish', ([sessionId]) =>
            syncSession(sessionId)
          ) ?? syncSession(resolveId(session.id));
        sync
          .then(() => {
            console.log('[useSession] Session finish synced to backend');
          })
          .catch((error) => {
            console.warn(
              '[useSession] Session finish sync incomplete, retried on reconnect / reload:',
              error
            );
          });
      }
    } catch (error) {
      console.error('Failed to finish session:', error);
      // Session is already marked complete locally, so don't throw
    }
  }, [session, currentEnd, runLocal, resolveId, withBackendIds, syncSession]);

  // Track manual reset to prevent race condition with auto-start
  const isManualReset = useRef(false);

  const resetSession = useCallback(async () => {
    // Prevent auto-start from interfering during manual reset
    isManualReset.current = true;
    // Reset session initialization flag
    sessionInitInProgress.current = false;

    // Reset session state first
    setSession(null);
    setIsLoading(true);

    try {
      await startSession(true); // Force reset during manual reset
    } catch (error) {
      console.error('Failed to reset session:', error);
      setSession(null);
    } finally {
      setIsLoading(false);
      isManualReset.current = false;
    }
  }, [startSession]);

  // Auto-start session on mount (only run once)
  const hasStarted = useRef(false);
  useEffect(() => {
    if (
      !session &&
      isLoading &&
      !hasStarted.current &&
      !isManualReset.current
    ) {
      hasStarted.current = true;

      // Start with timeout - if it takes >10s, something is wrong
      const timeout = setTimeout(() => {
        if (isLoading && !session) {
          console.error(
            '[useSession] Auto-start timed out, forcing offline mode'
          );
          setIsLoading(false);
          hasStarted.current = false;
        }
      }, 10000); // 10s max wait

      startSession()
        .catch((error) => {
          console.error('Failed to auto-start session:', error);
          setIsLoading(false);
          hasStarted.current = false; // Allow retry on error
        })
        .finally(() => {
          clearTimeout(timeout);
        });
    }
  }, [session, isLoading, startSession]);

  const updateCurrentEndSettings = useCallback(
    async (bowType: BowType, distance: Distance, targetSize: TargetSize) => {
      if (!currentEnd || !session || !currentEnd.id) return;

      try {
        // The end may have been re-keyed to its backend id since this render
        const endIds = [currentEnd.id, resolveId(currentEnd.id)];

        // ✅ Update local state immediately - UI updates instantly.
        // For a draft this is all that is needed: the settings are read
        // from the end when the session is created on the first arrow.
        setSession((prevSession) => {
          if (!prevSession) return prevSession;
          return {
            ...prevSession,
            ends: prevSession.ends.map((end) =>
              endIds.includes(end.id)
                ? { ...end, bowType, distance, targetSize }
                : end
            ),
          };
        });

        console.log('[useSession] End settings updated locally:', {
          endId: resolveId(currentEnd.id),
          bowType,
          distance: distance.label,
          targetSize,
        });

        // ✅ Backend sync in BACKGROUND (non-blocking). If the session/end
        // is still being created, this waits for it; if it only exists
        // locally (draft or offline session), it is skipped.
        if (isOnline()) {
          withBackendIds(
            [session.id, currentEnd.id],
            'end settings',
            ([sessionId, endId]) =>
              sessionsApi.updateEnd(sessionId, endId, {
                targetSize,
                distance: distance.label,
                bowType,
              })
          )
            ?.then((result) => {
              if (result === null) return;
              console.log('[useSession] End settings synced to backend');
            })
            .catch((error) => {
              console.error('[useSession] End settings sync failed:', error);
              // Could add to sync queue if needed
            });
        }
      } catch (error) {
        console.error('[useSession] Failed to update end settings:', error);
        // Settings already updated locally, so don't throw
      }
    },
    [currentEnd, session, resolveId, withBackendIds]
  );

  // Listen for network status changes to upload unsynced sessions when coming back online
  useEffect(() => {
    const handleOnline = async () => {
      console.log(
        '[useSession] Network came back online, checking for unsynced sessions...'
      );

      // In-progress session that was used offline (or whose creation failed):
      // create it on the backend now with everything recorded so far
      const draft = draftRef.current;
      if (draft && draft.backendState === 'local') {
        promoteLocalSession(draft);
      }

      try {
        // Complete sessions: upload everything and push the completion.
        // In-progress sessions already on the backend: upload the arrows
        // shot while offline. (In-progress local sessions other than the
        // draft are restored and uploaded once complete, as on main.)
        const unsyncedSessions = await getUnsyncedSessions();
        const toSync = unsyncedSessions.filter(
          (s) => s.isComplete || !isLocalId(s.id)
        );

        if (toSync.length > 0) {
          console.log(
            `[useSession] Syncing ${toSync.length} unsynced sessions...`
          );

          await Promise.all(
            toSync.map((session) =>
              syncSession(session.id).catch((error) => {
                console.error(
                  `[useSession] Failed to upload offline session ${session.id}:`,
                  error
                );
              })
            )
          );

          console.log('[useSession] Unsynced sessions synced');
        }
      } catch (error) {
        console.error(
          '[useSession] Error checking for unsynced sessions:',
          error
        );
      }
    };

    // Listen for online event
    window.addEventListener('online', handleOnline);

    return () => {
      window.removeEventListener('online', handleOnline);
    };
  }, [syncSession, promoteLocalSession]);

  /**
   * Whether the round of a session can change: only a draft that has not
   * been persisted yet (no arrow shot, not even one undone), as the round
   * is stored when the session is created, on its first arrow
   */
  const roundChangeAllowed = useCallback((current: Session | null) => {
    const draft = draftRef.current;
    return Boolean(
      current &&
        !current.isComplete &&
        current.ends.every((end) => end.arrows.length === 0) &&
        draft &&
        draft.sessionId === current.id &&
        draft.backendState === 'none' &&
        !draft.localPersist
    );
  }, []);
  // The draft is persisted in the same update that adds the first arrow,
  // so this is re-evaluated whenever it could change
  const canSetRound = roundChangeAllowed(session);

  /** Choose the round of the current session (see roundChangeAllowed) */
  const setRound = useCallback(
    (roundId: string | null): boolean => {
      const current = latestSessionRef.current;
      if (!roundChangeAllowed(current)) return false;
      const roundIdOrNull = getRound(roundId)?.id ?? null;
      roundIdRef.current = roundIdOrNull;
      setSession((prev) =>
        prev && current && prev.id === current.id
          ? { ...prev, roundId: roundIdOrNull }
          : prev
      );
      return true;
    },
    [roundChangeAllowed]
  );

  return {
    session,
    currentEnd,
    isLoading,
    isSessionComplete,
    canAddArrow,
    canFinishEnd,
    startSession,
    addArrow,
    removeLastArrow,
    isUndoing,
    finishCurrentEnd,
    finishSession,
    resetSession,
    updateCurrentEndSettings,
    round,
    canSetRound,
    setRound,
  };
}
