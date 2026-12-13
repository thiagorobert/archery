/**
 * The darts session store: the current session's visits and darts, kept in
 * the in-browser backend (darts is local mode only). useDarts is its React
 * face; the store itself has no React, so its failure handling is unit
 * tested against the real backend.
 *
 * With no session the app is in free practice: the session is created on
 * the first dart (like archery's practice screen). Other games create their
 * session when they start, to keep the game (and its players).
 *
 * A session holds visits (the backend's ends) of up to 3 darts (arrows).
 * Every dart stores its bed and aim, the session its game, and every visit
 * its outcome (VisitInfo), kept in step with the darts after each change.
 * Every change goes through one queue, so fast taps are stored in order, and
 * each change works on the state the previous one stored. After a failed
 * change the store shows what is stored again, so no later change works on
 * a stale session.
 */
import {
  LocalBackendError,
  type LocalBackend,
} from '@shared/localBackend/localBackend';
import { projectIntoBed, scoreDart, type Bed } from './board';
import { lastDart } from './visits';
import { gameView } from './game';
import type { DartInfo, DartsSession, GameConfig } from './types';

type DartsBackend = Pick<
  LocalBackend,
  | 'getSessions'
  | 'getSession'
  | 'createSession'
  | 'createEnd'
  | 'addArrow'
  | 'removeArrow'
  | 'updateEnd'
  | 'updateSession'
  | 'deleteSession'
>;

/**
 * Where the player aimed. Cricket: `key` is the game view's aimKey when the
 * aim was chosen; the aim only applies while the dart goes into that visit
 * with the same suggestion (else the suggestion is the aim).
 */
export interface AimChoice {
  bed: Bed;
  key?: string;
}

export interface DartsStore {
  /** Open the latest unfinished session (or free practice) */
  resume: () => Promise<void>;
  /**
   * Start a game: the session in progress is finished first if it has
   * darts (so it is kept), or dropped if it has none. Free practice starts
   * with its first dart.
   */
  startGame: (game: GameConfig) => void;
  /**
   * Throw a dart at board (x, y) cm. The aim: practice the one passed;
   * cricket the one passed (for this visit), else the game's suggestion;
   * x01 the suggestion.
   */
  throwDart: (x: number, y: number, aim?: AimChoice | null) => void;
  /** Undo the last dart; reopens a game the last dart had won */
  undo: () => void;
  editLastDart: (bed: Bed) => void;
  finishSession: () => void;
  newSession: () => void;
  /** Resolves once every change queued so far has run */
  settled: () => Promise<void>;
}

interface StoreEvents {
  /** The session to show (null: free practice before its first dart) */
  onSession: (session: DartsSession | null) => void;
  /** The error to show (null: the last change was saved) */
  onError: (error: string | null) => void;
}

/** Store a dart: its score comes from its bed */
function arrowRequest(x: number, y: number, dart: DartInfo, timestamp: number) {
  const score = dart.segment * dart.multiplier;
  return {
    x,
    y,
    // The shared type is archery's 0-10; the local backend stores any score
    score: score as 0,
    isX: false,
    isMiss: dart.multiplier === 0,
    timestamp,
    dart,
  };
}

export function createDartsStore(
  backend: DartsBackend,
  events: StoreEvents
): DartsStore {
  let queue: Promise<unknown> = Promise.resolve();
  // The state the queued changes work on (what was stored last)
  let current: DartsSession | null = null;

  const publish = (next: DartsSession | null) => {
    current = next;
    events.onSession(next);
  };

  const load = async (id: string) =>
    (await backend.getSession(id)) as DartsSession;

  /** The stored session, or null if it no longer exists */
  const loadIfExists = async (id: string) => {
    try {
      return await load(id);
    } catch (e) {
      if (e instanceof LocalBackendError && e.status === 404) return null;
      throw e;
    }
  };

  /**
   * Record every visit's outcome that changed, and finish a game that was
   * won; then return the fresh session
   */
  const syncVisits = async (id: string): Promise<DartsSession> => {
    let session = await load(id);
    const view = gameView(session);
    let changed = false;
    for (const end of session.ends) {
      const outcome = view.outcomes.get(end.id);
      if (outcome && JSON.stringify(outcome) !== JSON.stringify(end.visit)) {
        await backend.updateEnd(id, end.id, { visit: outcome });
        changed = true;
      }
    }
    if (view.finished && !session.isComplete) {
      await backend.updateSession(id, {
        isComplete: true,
        endTime: Date.now(),
      });
      changed = true;
    }
    if (changed) session = await load(id);
    return session;
  };

  /**
   * Before changing the last dart: a game finished by its winning dart opens
   * again (syncVisits finishes it again if it is still won). False for a
   * session finished by hand, which is not changed any more.
   */
  const reopenWonGame = async (session: DartsSession): Promise<boolean> => {
    if (!session.isComplete) return true;
    if (!gameView(session).finished) return false;
    await backend.updateSession(session.id, { isComplete: false });
    return true;
  };

  /**
   * Run one change after the previous ones, then show the stored state.
   * The change returns the session to show (null: none), and reports a
   * session it creates on the way (`created`), so a failure later in the
   * change still shows it.
   */
  const enqueue = (
    change: (
      session: DartsSession | null,
      created: (id: string) => void
    ) => Promise<string | null>
  ) => {
    const run = async () => {
      let id = current?.id ?? null;
      try {
        id = await change(current, (createdId) => {
          id = createdId;
        });
        publish(id ? await syncVisits(id) : null);
        events.onError(null);
      } catch (e) {
        console.error('[darts] Could not save:', e);
        events.onError('Could not save the last change.');
        // Show what is stored, so the next change does not work on a
        // session that lags behind it (a visit created but not shown would
        // be created again, and shift every later turn)
        try {
          publish(id ? await loadIfExists(id) : null);
        } catch (reload) {
          console.error('[darts] Could not reload the session:', reload);
        }
      }
    };
    queue = queue.then(run, run);
  };

  const resume = () => {
    const run = async () => {
      try {
        const { sessions } = await backend.getSessions({ limit: 1 });
        const latest = sessions[0];
        if (latest && !latest.isComplete) publish(await load(latest.id));
      } catch (e) {
        console.error('[darts] Could not load the session:', e);
      }
    };
    const done = queue.then(run, run);
    queue = done;
    return done;
  };

  const startGame = (game: GameConfig) =>
    enqueue(async (s, created) => {
      // What is stored, not the last state shown: after a failed save that
      // can lag behind (a session shown without darts may have some)
      const stored = s ? await loadIfExists(s.id) : null;
      if (stored && !stored.isComplete) {
        if (stored.arrowCount > 0) {
          await backend.updateSession(stored.id, {
            isComplete: true,
            endTime: Date.now(),
          });
        } else {
          await backend.deleteSession(stored.id);
        }
      }
      if (game.mode === 'practice') return null;
      const { id } = await backend.createSession({ game });
      created(id);
      return id;
    });

  const throwDart = (x: number, y: number, aim: AimChoice | null = null) => {
    const timestamp = Date.now();
    enqueue(async (s, created) => {
      if (s?.isComplete) return s.id;
      let sessionId = s?.id;
      if (!sessionId) {
        sessionId = (
          await backend.createSession({ game: { mode: 'practice' } })
        ).id;
        created(sessionId);
      }
      const view = gameView(s);
      const end = view.next ?? (await backend.createEnd(sessionId, {}));
      const { segment, multiplier } = scoreDart(x, y);
      // x01: the aim follows the score (T20, or the checkout); cricket: the
      // aim the player chose for this visit, else the highest target open
      const aimed = view.x01
        ? view.x01.aim
        : view.cricket
          ? aim && aim.key === view.cricket.aimKey
            ? aim.bed
            : view.cricket.aim
          : (aim?.bed ?? null);
      await backend.addArrow(
        end.id,
        arrowRequest(x, y, { segment, multiplier, aim: aimed }, timestamp)
      );
      return sessionId;
    });
  };

  const undo = () =>
    enqueue(async (s) => {
      if (!s) return null;
      const last = lastDart(s);
      if (!last || !(await reopenWonGame(s))) return s.id;
      await backend.removeArrow(last.arrow.id);
      return s.id;
    });

  const editLastDart = (bed: Bed) =>
    enqueue(async (s) => {
      const last = lastDart(s);
      if (!s || !last || !(await reopenWonGame(s))) return s?.id ?? null;
      const p = projectIntoBed(last.arrow.x, last.arrow.y, bed);
      await backend.removeArrow(last.arrow.id);
      await backend.addArrow(
        last.end.id,
        arrowRequest(
          p.x,
          p.y,
          {
            segment: bed.segment,
            multiplier: bed.multiplier,
            aim: last.arrow.dart?.aim ?? null,
            edited: true,
          },
          last.arrow.timestamp
        )
      );
      return s.id;
    });

  const finishSession = () =>
    enqueue(async (s) => {
      if (!s) return null;
      await backend.updateSession(s.id, {
        isComplete: true,
        endTime: Date.now(),
      });
      return s.id;
    });

  const newSession = () => enqueue(async () => null);

  const settled = async () => {
    // Changes queued while waiting run too
    let seen: Promise<unknown> | null = null;
    while (seen !== queue) {
      seen = queue;
      await queue;
    }
  };

  return {
    resume,
    startGame,
    throwDart,
    undo,
    editLastDart,
    finishSession,
    newSession,
    settled,
  };
}
