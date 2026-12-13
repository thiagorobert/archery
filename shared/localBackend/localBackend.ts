/**
 * In-browser backend ("local mode").
 *
 * A pure re-implementation of the backend's session, end, arrow, init and
 * profile endpoints over an in-memory copy of the data. The frontend's local
 * API objects call it instead of fetch(), and a store (IndexedDB in the
 * browser, nothing in tests) persists every change.
 *
 * It mirrors backend/src/controllers/{Session,Arrow,Init,Profile}Controller.ts
 * and backend/src/models/Session.ts: same response shapes, totals, end
 * numbering and inheritance, finishing rules, ordering and 404s. The stats
 * math is the backend's own (shared/utils/metricsCalculations.ts).
 * backend/src/utils/localBackendParity.test.ts runs the same scenarios through
 * both and compares the results.
 *
 * No DOM or Node APIs here: ids and time are injected.
 */

import type {
  ArrowHit,
  BowType,
  Distance,
  End,
  Session,
  TargetSize,
  UserProfile,
} from '../types/archery.js';
import type {
  CreateArrowRequest,
  CreateEndRequest,
  CreateUserProfileRequest,
  PaginationInfo,
  UpdateEndRequest,
  UpdateSessionRequest,
} from '../types/api.js';
import type { DartInfo, GameConfig, VisitInfo } from '../types/darts.js';
import {
  buildMetrics,
  endsForMetrics,
  parseTimeRange,
  type MetricsResult,
} from '../utils/metricsCalculations.js';
import {
  buildSessionDetail,
  historyPage,
  summarizeSession,
  type SessionDetail,
  type SessionSummary,
} from '../utils/sessionHistory.js';
import {
  calculatePersonalBests,
  findPersonalBests,
  sessionTotals,
  type PersonalBests,
} from '../utils/personalBests.js';
import { getRound } from '../constants/rounds.js';
import { resolveArrowFace, scoreArrow } from '../utils/scoring.js';
import { TARGET_SIZES } from '../constants/archery.js';

// ---------------------------------------------------------------------------
// Stored rows (the backend's table columns, timestamps in epoch ms)
// ---------------------------------------------------------------------------

export interface LocalUserRow {
  id: string;
  display_name: string;
  default_bow_type: BowType;
  default_distance: string;
  default_target_size: TargetSize;
  created_at: number;
  updated_at: number;
}

export interface LocalSessionRow {
  id: string;
  start_time: number;
  end_time: number | null;
  total_score: number;
  arrow_count: number;
  x_count: number;
  ten_count: number;
  average: number;
  is_complete: boolean;
  /** Round preset (shared/constants/rounds.ts); absent in older data */
  round_id?: string | null;
  created_at: number;
  /** Insertion order: breaks created_at ties the way row order does */
  seq: number;
  /** Darts only: the game played */
  game?: GameConfig;
}

export interface LocalEndRow {
  id: string;
  session_id: string;
  end_number: number;
  end_total: number;
  num_arrows: number;
  target_size: TargetSize;
  distance: string;
  bow_type: BowType;
  created_at: number;
  seq: number;
  /** Darts only: the visit's outcome */
  visit?: VisitInfo;
}

export interface LocalArrowRow {
  id: string;
  end_id: string;
  x_coord: number;
  y_coord: number;
  /** 0-10 for archery; darts scores up to 60 (see `dart`) */
  score: ArrowHit['score'];
  is_x_ring: boolean;
  is_miss: boolean;
  hit_timestamp: number;
  created_at: number;
  seq: number;
  /** Darts only: the bed hit and the aim */
  dart?: DartInfo;
}

/** Everything the local backend stores (also the export format's data) */
export interface LocalData {
  user: LocalUserRow | null;
  sessions: LocalSessionRow[];
  ends: LocalEndRow[];
  arrows: LocalArrowRow[];
  /** Next insertion sequence number */
  seq: number;
}

export type LocalTable = 'sessions' | 'ends' | 'arrows';

/** One persisted change, applied by the store in order */
export type LocalChange =
  | { kind: 'user'; row: LocalUserRow }
  | { kind: 'put'; table: 'sessions'; row: LocalSessionRow }
  | { kind: 'put'; table: 'ends'; row: LocalEndRow }
  | { kind: 'put'; table: 'arrows'; row: LocalArrowRow }
  | { kind: 'delete'; table: LocalTable; id: string }
  | { kind: 'seq'; value: number }
  /**
   * Data the store keeps next to the rows, in the same transaction (the
   * profile picture on import; null removes it). The backend never reads it.
   */
  | { kind: 'attachment'; key: 'profilePicture'; value: unknown };

export interface LocalStore {
  load(): Promise<LocalData>;
  /** Persist one mutation's changes atomically */
  commit(changes: LocalChange[]): Promise<void>;
}

export interface LocalBackendOptions {
  store: LocalStore;
  newId: () => string;
  now?: () => number;
}

/**
 * The score of a dart from its board bed: segment 1-20 or 25 (bull) times
 * its multiplier (0 miss, 1 single, 2 double, 3 treble; no treble bull).
 * A bed the board cannot have is refused, so a bad request cannot store a
 * score darts could never throw.
 */
function scoreDartBed(dart: DartInfo): {
  score: ArrowHit['score'];
  isX: boolean;
  isMiss: boolean;
} {
  const { segment, multiplier } = dart;
  const valid =
    Number.isInteger(segment) &&
    [0, 1, 2, 3].includes(multiplier) &&
    (multiplier === 0
      ? true
      : (segment >= 1 && segment <= 20) || (segment === 25 && multiplier <= 2));
  if (!valid) throw new LocalBackendError('Invalid dart', 400);
  return {
    // The shared type is archery's 0-10; darts scores up to 60
    score: (segment * multiplier) as ArrowHit['score'],
    isX: false,
    isMiss: multiplier === 0,
  };
}

/** An error the real backend would answer with this HTTP status */
export class LocalBackendError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'LocalBackendError';
    this.status = status;
  }
}

export function emptyLocalData(): LocalData {
  return { user: null, sessions: [], ends: [], arrows: [], seq: 1 };
}

/** In-memory store: nothing persisted (tests, or storage unavailable) */
export function createMemoryStore(initial?: LocalData): LocalStore {
  return {
    async load() {
      return initial ? structuredCloneData(initial) : emptyLocalData();
    },
    async commit() {
      // nothing to persist
    },
  };
}

/**
 * Apply committed changes to a data snapshot, the way a store persists them.
 * Mutates and returns `data`.
 */
export function applyLocalChanges(
  data: LocalData,
  changes: LocalChange[]
): LocalData {
  for (const change of changes) {
    if (change.kind === 'attachment') {
      continue;
    } else if (change.kind === 'user') {
      data.user = { ...change.row };
    } else if (change.kind === 'seq') {
      data.seq = change.value;
    } else if (change.kind === 'delete') {
      const rows = data[change.table] as Array<{ id: string }>;
      data[change.table] = rows.filter((r) => r.id !== change.id) as never;
    } else {
      const rows = data[change.table] as Array<{ id: string }>;
      const index = rows.findIndex((r) => r.id === change.row.id);
      if (index >= 0) rows[index] = { ...change.row };
      else rows.push({ ...change.row });
    }
  }
  return data;
}

function structuredCloneData(data: LocalData): LocalData {
  return {
    user: data.user ? { ...data.user } : null,
    sessions: data.sessions.map((r) => ({ ...r })),
    ends: data.ends.map((r) => ({ ...r })),
    arrows: data.arrows.map((r) => ({ ...r })),
    seq: data.seq,
  };
}

/**
 * Imported data: derive the totals from the arrows (as recomputeTotals does)
 * and keep the insertion counter past every row's seq. Mutates `data`.
 */
function normalizeImported(data: LocalData): LocalData {
  const arrowsByEnd = new Map<string, LocalArrowRow[]>();
  for (const arrow of data.arrows) {
    const list = arrowsByEnd.get(arrow.end_id) ?? [];
    list.push(arrow);
    arrowsByEnd.set(arrow.end_id, list);
  }
  const arrowsBySession = new Map<string, LocalArrowRow[]>();
  for (const end of data.ends) {
    const arrows = arrowsByEnd.get(end.id) ?? [];
    end.end_total = arrows.reduce((sum, a) => sum + a.score, 0);
    const list = arrowsBySession.get(end.session_id) ?? [];
    list.push(...arrows);
    arrowsBySession.set(end.session_id, list);
  }
  for (const session of data.sessions) {
    const arrows = arrowsBySession.get(session.id) ?? [];
    session.total_score = arrows.reduce((sum, a) => sum + a.score, 0);
    session.arrow_count = arrows.length;
    session.x_count = arrows.filter((a) => a.is_x_ring).length;
    session.ten_count = arrows.filter((a) => a.score === 10).length;
    session.average =
      session.arrow_count > 0 ? session.total_score / session.arrow_count : 0;
  }
  let maxSeq = 0;
  for (const row of [...data.sessions, ...data.ends, ...data.arrows]) {
    maxSeq = Math.max(maxSeq, row.seq);
  }
  data.seq = Math.max(data.seq, maxSeq + 1);
  return data;
}

// ---------------------------------------------------------------------------
// Response shapes (what the frontend api.ts methods return)
// ---------------------------------------------------------------------------

export type { MetricsResult };

export interface MetricsFilters {
  bowType?: BowType | 'all';
  distance?: string | 'all';
  targetSize?: TargetSize | 'all';
  timeRangeType?: 'sessions' | 'days';
  timeRangeValue?: number;
}

export interface InitResult {
  session: Session;
  initialEnd: End;
  user: {
    id: string;
    displayName?: string;
    defaultBowType: BowType;
    defaultDistance: Distance;
    defaultTargetSize: TargetSize;
  };
}

// ---------------------------------------------------------------------------
// Row -> API transforms (same as the backend controllers)
// ---------------------------------------------------------------------------

function distanceFromLabel(label: string): Distance {
  return { value: parseInt(label.replace(/[^0-9]/g, '')), label };
}

function toApiArrow(arrow: LocalArrowRow): ArrowHit {
  return {
    id: arrow.id,
    // Same casts as the backend's serializer (integer timestamp)
    x: parseFloat(String(arrow.x_coord)),
    y: parseFloat(String(arrow.y_coord)),
    score: arrow.score,
    isX: Boolean(arrow.is_x_ring),
    isMiss: Boolean(arrow.is_miss),
    timestamp: parseInt(String(arrow.hit_timestamp), 10),
    ...(arrow.dart && { dart: arrow.dart }),
  };
}

function toApiEnd(end: LocalEndRow, arrows: LocalArrowRow[]): End {
  return {
    id: end.id,
    endNumber: end.end_number,
    arrows: arrows.map(toApiArrow),
    numArrows: end.num_arrows,
    endTotal: end.end_total,
    targetSize: end.target_size,
    distance: distanceFromLabel(end.distance),
    bowType: end.bow_type,
    ...(end.visit && { visit: end.visit }),
  };
}

function toApiSession(
  session: LocalSessionRow,
  ends: Array<{ end: LocalEndRow; arrows: LocalArrowRow[] }> = []
): Session {
  return {
    id: session.id,
    startTime: session.start_time,
    endTime: session.end_time ? session.end_time : 0,
    ends: ends.map((e) => toApiEnd(e.end, e.arrows)),
    totalScore: session.total_score,
    arrowCount: session.arrow_count,
    xCount: session.x_count,
    tenCount: session.ten_count,
    average: session.average,
    isComplete: Boolean(session.is_complete),
    roundId: session.round_id ?? null,
    ...(session.game && { game: session.game }),
  };
}

function toApiProfile(user: LocalUserRow): UserProfile {
  return {
    displayName: user.display_name,
    defaultBowType: user.default_bow_type,
    defaultDistance: distanceFromLabel(user.default_distance),
    defaultTargetSize: user.default_target_size,
    createdAt: user.created_at,
    updatedAt: user.updated_at,
  };
}

/** Older first, insertion order on ties (the backend's created_at order) */
function byCreated<T extends { created_at: number; seq: number }>(
  a: T,
  b: T
): number {
  return a.created_at - b.created_at || a.seq - b.seq;
}

// ---------------------------------------------------------------------------
// The backend
// ---------------------------------------------------------------------------

export class LocalBackend {
  private readonly store: LocalStore;
  private readonly newId: () => string;
  private readonly now: () => number;
  /** What the store holds: only replaced once a commit has succeeded */
  private data: LocalData | null = null;
  private loading: Promise<LocalData> | null = null;
  /**
   * Mutations (and so commits) run one at a time, each on the result of the
   * previous one. A failure rejects only the call that failed: the queue
   * itself never stays rejected.
   */
  private mutations: Promise<unknown> = Promise.resolve();
  /**
   * The id the user row has (setUserId): one person on this device, the
   * same in every app that shares it. Unset: a new row gets a new id.
   */
  private userId: string | null = null;

  constructor(options: LocalBackendOptions) {
    this.store = options.store;
    this.newId = options.newId;
    this.now = options.now ?? (() => Date.now());
  }

  // ----- infrastructure ---------------------------------------------------

  private async db(): Promise<LocalData> {
    if (this.data) return this.data;
    if (!this.loading) {
      this.loading = this.store.load().then(
        (loaded) => {
          this.data = loaded;
          return loaded;
        },
        (error: unknown) => {
          // Let the next call try again instead of failing forever
          this.loading = null;
          throw error;
        }
      );
    }
    return this.loading;
  }

  /**
   * Run one mutation as a transaction: `apply` works on a copy of the data
   * and lists the changes to persist; the copy replaces the data only after
   * the store has committed them. A failed commit leaves the data as it was,
   * so memory never holds rows (or totals) the store does not.
   */
  private mutate<T>(
    apply: (data: LocalData, changes: LocalChange[]) => T
  ): Promise<T> {
    const run = async (): Promise<T> => {
      const draft = structuredCloneData(await this.db());
      const changes: LocalChange[] = [];
      const result = apply(draft, changes);
      // Nothing to persist (e.g. getProfile with an existing user): no store
      // call, so an earlier failed or pending write cannot affect this one
      if (changes.length > 0) await this.store.commit(changes);
      this.data = draft;
      return result;
    };
    const next = this.mutations.then(run, run);
    this.mutations = next.catch(() => undefined);
    return next;
  }

  private nextSeq(data: LocalData, changes: LocalChange[]): number {
    const seq = data.seq;
    data.seq += 1;
    const last = changes[changes.length - 1];
    if (last && last.kind === 'seq') {
      last.value = data.seq;
    } else {
      changes.push({ kind: 'seq', value: data.seq });
    }
    return seq;
  }

  /** The single local user, created on first use like the backend does */
  private ensureUser(data: LocalData, changes: LocalChange[]): LocalUserRow {
    if (data.user) return data.user;
    const now = this.now();
    data.user = {
      id: this.userId ?? this.newId(),
      display_name: '',
      default_bow_type: 'recurve',
      default_distance: '18m',
      default_target_size: '40cm',
      created_at: now,
      updated_at: now,
    };
    changes.push({ kind: 'user', row: { ...data.user } });
    return data.user;
  }

  private findSession(data: LocalData, id: string): LocalSessionRow | null {
    return data.sessions.find((s) => s.id === id) ?? null;
  }

  private endsOf(data: LocalData, sessionId: string): LocalEndRow[] {
    return data.ends
      .filter((e) => e.session_id === sessionId)
      .sort((a, b) => a.end_number - b.end_number || a.seq - b.seq);
  }

  private arrowsOf(data: LocalData, endId: string): LocalArrowRow[] {
    return data.arrows.filter((a) => a.end_id === endId).sort(byCreated);
  }

  private details(
    data: LocalData,
    session: LocalSessionRow
  ): Array<{ end: LocalEndRow; arrows: LocalArrowRow[] }> {
    return this.endsOf(data, session.id).map((end) => ({
      end,
      arrows: this.arrowsOf(data, end.id),
    }));
  }

  private createSessionRow(
    data: LocalData,
    changes: LocalChange[],
    options: { roundId?: string | null; game?: GameConfig | undefined } = {}
  ): LocalSessionRow {
    const { roundId = null, game } = options;
    const now = this.now();
    const row: LocalSessionRow = {
      ...(game && { game }),
      id: this.newId(),
      start_time: now,
      end_time: null,
      total_score: 0,
      arrow_count: 0,
      x_count: 0,
      ten_count: 0,
      average: 0,
      is_complete: false,
      round_id: roundId,
      created_at: now,
      seq: this.nextSeq(data, changes),
    };
    data.sessions.push(row);
    changes.push({ kind: 'put', table: 'sessions', row: { ...row } });
    return row;
  }

  private createEndRow(
    data: LocalData,
    changes: LocalChange[],
    fields: Pick<
      LocalEndRow,
      'session_id' | 'end_number' | 'target_size' | 'distance' | 'bow_type'
    >
  ): LocalEndRow {
    const row: LocalEndRow = {
      id: this.newId(),
      ...fields,
      end_total: 0,
      num_arrows: 0,
      created_at: this.now(),
      seq: this.nextSeq(data, changes),
    };
    data.ends.push(row);
    changes.push({ kind: 'put', table: 'ends', row: { ...row } });
    return row;
  }

  /**
   * Recompute the end total and the session stats from the stored arrows
   * (SessionModel.recomputeTotals). Totals are always derived, never
   * incremented. ten_count counts every 10 (X included), x_count the Xs, and
   * the average is 0 when the session has no arrows.
   */
  private recomputeTotals(
    data: LocalData,
    changes: LocalChange[],
    sessionId: string,
    end?: LocalEndRow
  ): void {
    if (end) {
      end.end_total = this.arrowsOf(data, end.id).reduce(
        (sum, a) => sum + a.score,
        0
      );
      changes.push({ kind: 'put', table: 'ends', row: { ...end } });
    }

    const session = this.findSession(data, sessionId);
    if (!session) return;
    const endIds = new Set(
      data.ends.filter((e) => e.session_id === sessionId).map((e) => e.id)
    );
    const arrows = data.arrows.filter((a) => endIds.has(a.end_id));
    session.total_score = arrows.reduce((sum, a) => sum + a.score, 0);
    session.arrow_count = arrows.length;
    session.x_count = arrows.filter((a) => a.is_x_ring).length;
    session.ten_count = arrows.filter((a) => a.score === 10).length;
    session.average =
      session.arrow_count > 0 ? session.total_score / session.arrow_count : 0;
    changes.push({ kind: 'put', table: 'sessions', row: { ...session } });
  }

  private deleteEndCascade(
    data: LocalData,
    changes: LocalChange[],
    endId: string
  ): void {
    for (const arrow of data.arrows.filter((a) => a.end_id === endId)) {
      changes.push({ kind: 'delete', table: 'arrows', id: arrow.id });
    }
    data.arrows = data.arrows.filter((a) => a.end_id !== endId);
    data.ends = data.ends.filter((e) => e.id !== endId);
    changes.push({ kind: 'delete', table: 'ends', id: endId });
  }

  // ----- data access for export / import ----------------------------------

  /** A copy of everything stored */
  async exportData(): Promise<LocalData> {
    return structuredCloneData(await this.db());
  }

  /**
   * Replace all data (import). The store is told to drop every current row
   * and write the new ones, plus any attachments, in one commit: if it
   * fails, the old data stays, on disk and in memory.
   */
  replaceData(
    next: LocalData,
    attachments: Extract<LocalChange, { kind: 'attachment' }>[] = []
  ): Promise<void> {
    return this.mutate((data, changes) => {
      for (const s of data.sessions)
        changes.push({ kind: 'delete', table: 'sessions', id: s.id });
      for (const e of data.ends)
        changes.push({ kind: 'delete', table: 'ends', id: e.id });
      for (const a of data.arrows)
        changes.push({ kind: 'delete', table: 'arrows', id: a.id });

      const copy = normalizeImported(structuredCloneData(next));
      // The imported user is this device's user (setUserId)
      if (copy.user && this.userId) copy.user.id = this.userId;
      if (copy.user) changes.push({ kind: 'user', row: { ...copy.user } });
      for (const row of copy.sessions)
        changes.push({ kind: 'put', table: 'sessions', row: { ...row } });
      for (const row of copy.ends)
        changes.push({ kind: 'put', table: 'ends', row: { ...row } });
      for (const row of copy.arrows)
        changes.push({ kind: 'put', table: 'arrows', row: { ...row } });
      changes.push({ kind: 'seq', value: copy.seq });
      changes.push(...attachments);

      data.user = copy.user ?? data.user;
      data.sessions = copy.sessions;
      data.ends = copy.ends;
      data.arrows = copy.arrows;
      data.seq = copy.seq;
    });
  }

  // ----- the device's user (local mode only, no backend endpoint) ---------

  /** A copy of the user row, or null before it is created (never creates it) */
  async userRow(): Promise<LocalUserRow | null> {
    const data = await this.db();
    return data.user ? { ...data.user } : null;
  }

  /**
   * Give the user row this id, now (an existing row is moved to it) and
   * when it is created later. Nothing else stores the user id, so no other
   * row changes. A no-op when the row already has it.
   */
  setUserId(id: string): Promise<void> {
    const unchanged = this.userId === id;
    this.userId = id;
    // Called on every start and focus: when nothing changes, skip the
    // mutation (and its copy of all the data). A queued mutation cannot
    // move the row elsewhere: new and imported rows take this.userId.
    if (unchanged && this.data?.user?.id === id) return Promise.resolve();
    return this.mutate((data, changes) => {
      if (data.user && data.user.id !== id) {
        data.user.id = id;
        changes.push({ kind: 'user', row: { ...data.user } });
      }
    });
  }

  // ----- profile (ProfileController) --------------------------------------

  getProfile(): Promise<UserProfile | null> {
    return this.mutate((data, changes) =>
      toApiProfile(this.ensureUser(data, changes))
    );
  }

  createOrUpdateProfile(
    profile: CreateUserProfileRequest
  ): Promise<UserProfile> {
    return this.mutate((data, changes) => {
      const user = this.ensureUser(data, changes);
      user.display_name = profile.displayName;
      user.default_bow_type = profile.defaultBowType;
      user.default_distance = profile.defaultDistance.label;
      user.default_target_size = profile.defaultTargetSize;
      user.updated_at = this.now();
      changes.push({ kind: 'user', row: { ...user } });
      return toApiProfile(user);
    });
  }

  deleteProfile(): Promise<void> {
    return this.mutate((data, changes) => {
      const user = this.ensureUser(data, changes);
      user.display_name = '';
      user.default_bow_type = 'recurve';
      user.default_distance = '18m';
      user.default_target_size = '40cm';
      user.updated_at = this.now();
      changes.push({ kind: 'user', row: { ...user } });
    });
  }

  // ----- init (InitController) --------------------------------------------

  createInitialSession(
    options: {
      targetSize?: TargetSize;
      bowType?: BowType;
      distance?: Distance;
      roundId?: string | null;
    } = {}
  ): Promise<InitResult> {
    return this.mutate((data, changes) => {
      const user = this.ensureUser(data, changes);

      if (options.bowType || options.distance || options.targetSize) {
        if (options.bowType) user.default_bow_type = options.bowType;
        if (options.distance?.label)
          user.default_distance = options.distance.label;
        if (options.targetSize) user.default_target_size = options.targetSize;
        user.updated_at = this.now();
        changes.push({ kind: 'user', row: { ...user } });
      }

      const targetSize =
        options.targetSize || user.default_target_size || '40cm';
      const bowType = options.bowType || user.default_bow_type || 'recurve';
      const distanceLabel =
        options.distance?.label || user.default_distance || '18m';

      // Unknown round ids are stored as null, like the backend
      const roundId = getRound(options.roundId)?.id ?? null;
      const session = this.createSessionRow(data, changes, { roundId });
      const end = this.createEndRow(data, changes, {
        session_id: session.id,
        end_number: 1,
        target_size: targetSize,
        distance: distanceLabel,
        bow_type: bowType,
      });

      const userResponse: InitResult['user'] = {
        id: user.id,
        displayName: user.display_name,
        defaultBowType: user.default_bow_type || 'recurve',
        defaultDistance: {
          value: parseInt(
            user.default_distance?.replace(/[^0-9]/g, '') || '18'
          ),
          label: user.default_distance || '18m',
        },
        defaultTargetSize: user.default_target_size || '40cm',
      };

      return {
        session: toApiSession(session, [{ end, arrows: [] }]),
        initialEnd: toApiEnd(end, []),
        user: userResponse,
      };
    });
  }

  // ----- sessions (SessionController) -------------------------------------

  async getSessions(
    options: { page?: number; limit?: number; includeIncomplete?: boolean } = {}
  ): Promise<{
    sessions: Session[];
    total: number;
    pagination: PaginationInfo;
  }> {
    const data = await this.db();
    const page = Number(options.page) || 1;
    const limit = Number(options.limit) || 50;
    const includeIncomplete = options.includeIncomplete !== false;

    const matching = data.sessions
      .filter((s) => includeIncomplete || s.is_complete)
      .sort((a, b) => byCreated(b, a));
    const pageRows = matching.slice((page - 1) * limit, page * limit);

    return {
      sessions: pageRows.map((s) => toApiSession(s)),
      total: matching.length,
      pagination: {
        page,
        limit,
        total: matching.length,
        totalPages: Math.ceil(matching.length / limit),
      },
    };
  }

  /** POST /api/sessions; darts pass the game (the backend takes no body) */
  createSession(options: { game?: GameConfig } = {}): Promise<Session> {
    return this.mutate((data, changes) => {
      this.ensureUser(data, changes);
      return toApiSession(
        this.createSessionRow(data, changes, { game: options.game })
      );
    });
  }

  /**
   * GET /api/sessions/:id: the session with ends, grouping, end stats and
   * fatigue split
   */
  async getSession(sessionId: string): Promise<SessionDetail> {
    const data = await this.db();
    const row = this.findSession(data, sessionId);
    if (!row) throw new LocalBackendError('Session not found', 404);
    return buildSessionDetail(toApiSession(row, this.details(data, row)));
  }

  /** All sessions with ends and arrows, newest first */
  private allSessions(data: LocalData): Session[] {
    return data.sessions
      .slice()
      .sort((a, b) => b.start_time - a.start_time || byCreated(b, a))
      .map((row) => toApiSession(row, this.details(data, row)));
  }

  /**
   * GET /api/sessions/history: sessions with at least one arrow, newest
   * first, summarized for the history list
   */
  async getHistory(options: { page?: number; limit?: number } = {}): Promise<{
    sessions: SessionSummary[];
    pagination: PaginationInfo;
  }> {
    let paging: { page: number; limit: number };
    try {
      paging = historyPage(options.page, options.limit);
    } catch (error) {
      // The backend's validation answers a 400 too
      throw new LocalBackendError((error as Error).message, 400);
    }
    const { page, limit } = paging;
    const data = await this.db();
    const matching = data.sessions
      .filter((s) => s.arrow_count > 0)
      .sort((a, b) => b.start_time - a.start_time || byCreated(b, a));
    const pageRows = matching.slice((page - 1) * limit, page * limit);
    const { sessionBadges } = findPersonalBests(
      this.allSessions(data).map(sessionTotals)
    );
    return {
      sessions: pageRows.map((row) =>
        summarizeSession(
          toApiSession(row, this.details(data, row)),
          sessionBadges[row.id] ?? []
        )
      ),
      pagination: {
        page,
        limit,
        total: matching.length,
        totalPages: Math.ceil(matching.length / limit),
      },
    };
  }

  /** GET /api/sessions/personal-bests */
  async getPersonalBests(): Promise<PersonalBests> {
    return calculatePersonalBests(this.allSessions(await this.db()));
  }

  updateSession(
    sessionId: string,
    updates: UpdateSessionRequest
  ): Promise<Session> {
    return this.mutate((data, changes) => {
      const row = this.findSession(data, sessionId);
      if (!row) throw new LocalBackendError('Session not found', 404);

      if (updates.endTime !== undefined) row.end_time = updates.endTime;
      if (updates.isComplete !== undefined) {
        row.is_complete = updates.isComplete;
        // Completing a session removes its ends that have no arrows
        if (updates.isComplete) {
          for (const end of this.endsOf(data, sessionId)) {
            if (!data.arrows.some((a) => a.end_id === end.id)) {
              this.deleteEndCascade(data, changes, end.id);
            }
          }
        }
      }
      changes.push({ kind: 'put', table: 'sessions', row: { ...row } });
      return toApiSession(row);
    });
  }

  deleteSession(sessionId: string): Promise<void> {
    return this.mutate((data, changes) => {
      if (!this.findSession(data, sessionId)) {
        throw new LocalBackendError('Session not found', 404);
      }
      for (const end of this.endsOf(data, sessionId)) {
        this.deleteEndCascade(data, changes, end.id);
      }
      data.sessions = data.sessions.filter((s) => s.id !== sessionId);
      changes.push({ kind: 'delete', table: 'sessions', id: sessionId });
    });
  }

  createEnd(sessionId: string, endData: CreateEndRequest): Promise<End> {
    return this.mutate((data, changes) => {
      if (!this.findSession(data, sessionId)) {
        throw new LocalBackendError('Session not found', 404);
      }
      // Next number is max(end_number) + 1, so a deleted end never causes a
      // reused number; settings left out are inherited from that previous end
      const existing = this.endsOf(data, sessionId);
      const previous = existing.reduce<LocalEndRow | undefined>(
        (max, e) => (!max || e.end_number > max.end_number ? e : max),
        undefined
      );
      const endNumber = previous ? previous.end_number + 1 : 1;
      const targetSize: TargetSize =
        endData.targetSize || previous?.target_size || '40cm';
      const distance = endData.distance || previous?.distance || '18m';
      const bowType: BowType =
        endData.bowType || previous?.bow_type || 'recurve';

      const end = this.createEndRow(data, changes, {
        session_id: sessionId,
        end_number: endNumber,
        target_size: targetSize,
        distance,
        bow_type: bowType,
      });
      return toApiEnd(end, []);
    });
  }

  updateEnd(
    sessionId: string,
    endId: string,
    updates: UpdateEndRequest & { visit?: VisitInfo }
  ): Promise<End> {
    return this.mutate((data, changes) => {
      const end = this.findSession(data, sessionId)
        ? data.ends.find((e) => e.id === endId && e.session_id === sessionId)
        : undefined;
      if (!end) throw new LocalBackendError('End not found', 404);

      if (updates.targetSize !== undefined)
        end.target_size = updates.targetSize;
      if (updates.distance !== undefined) end.distance = updates.distance;
      if (updates.bowType !== undefined) end.bow_type = updates.bowType;
      if (updates.visit !== undefined) end.visit = updates.visit;
      changes.push({ kind: 'put', table: 'ends', row: { ...end } });
      // Like the backend, the update response does not list the arrows
      return toApiEnd(end, []);
    });
  }

  finishEnd(sessionId: string, endId: string): Promise<End> {
    return this.mutate((data, changes) => {
      if (!this.findSession(data, sessionId)) {
        throw new LocalBackendError('Session not found', 404);
      }
      const end = data.ends.find(
        (e) => e.id === endId && e.session_id === sessionId
      );
      if (!end) throw new LocalBackendError('End not found', 404);

      const arrows = this.arrowsOf(data, end.id);
      end.num_arrows = arrows.length;
      changes.push({ kind: 'put', table: 'ends', row: { ...end } });
      return toApiEnd(end, arrows);
    });
  }

  /** GET /api/sessions/metrics */
  async getMetrics(filters: MetricsFilters = {}): Promise<MetricsResult> {
    const data = await this.db();
    // Newest first; completed sessions plus incomplete ones with finished
    // ends (see endsForMetrics). The time range counts those sessions.
    const range = parseTimeRange(
      filters.timeRangeType,
      filters.timeRangeValue,
      this.now()
    );
    const rows = data.sessions
      .slice()
      .sort((a, b) => b.start_time - a.start_time || b.seq - a.seq)
      .filter((s) => range.since === undefined || s.start_time >= range.since);
    const limit = range.limit;

    const sessions: Session[] = [];
    for (const row of rows) {
      if (sessions.length >= limit) break;
      const session = toApiSession(row, this.details(data, row));
      if (endsForMetrics(session).length > 0) sessions.push(session);
    }

    const { bowType, distance, targetSize } = filters;
    return buildMetrics(sessions, { bowType, distance, targetSize });
  }

  // ----- arrows (ArrowController) -----------------------------------------

  addArrow(
    endId: string,
    arrow: CreateArrowRequest & { dart?: DartInfo }
  ): Promise<ArrowHit> {
    return this.mutate((data, changes) => {
      const end = data.ends.find((e) => e.id === endId);
      if (!end || !this.findSession(data, end.session_id)) {
        throw new LocalBackendError('End not found', 404);
      }
      if (
        arrow.targetSize !== undefined &&
        !(TARGET_SIZES as readonly string[]).includes(arrow.targetSize)
      ) {
        throw new LocalBackendError('Invalid target size', 400);
      }
      // The score follows from where the arrow landed on the face it was
      // shot on (line-cutting rule included), like the backend; a first
      // arrow also fixes a stale end face (resolveArrowFace)
      const faces = resolveArrowFace(
        end.target_size,
        arrow.targetSize,
        data.arrows.some((a) => a.end_id === endId)
      );
      if (faces.endFace !== end.target_size) {
        end.target_size = faces.endFace;
        changes.push({ kind: 'put', table: 'ends', row: { ...end } });
      }
      // A dart scores its board bed (segment x multiplier), not a ring on
      // an archery face; its x/y are on the dartboard
      const scored = arrow.dart
        ? scoreDartBed(arrow.dart)
        : scoreArrow(arrow.x, arrow.y, faces.scoringFace);
      const row: LocalArrowRow = {
        id: this.newId(),
        end_id: endId,
        x_coord: arrow.x,
        y_coord: arrow.y,
        score: scored.score,
        is_x_ring: scored.isX,
        is_miss: scored.isMiss,
        hit_timestamp: arrow.timestamp,
        created_at: this.now(),
        seq: this.nextSeq(data, changes),
        ...(arrow.dart && { dart: arrow.dart }),
      };
      data.arrows.push(row);
      changes.push({ kind: 'put', table: 'arrows', row: { ...row } });
      this.recomputeTotals(data, changes, end.session_id, end);
      return toApiArrow(row);
    });
  }

  removeArrow(arrowId: string): Promise<void> {
    return this.mutate((data, changes) =>
      this.deleteArrow(data, changes, arrowId)
    );
  }

  private deleteArrow(
    data: LocalData,
    changes: LocalChange[],
    arrowId: string
  ): void {
    const arrow = data.arrows.find((a) => a.id === arrowId);
    const end = arrow ? data.ends.find((e) => e.id === arrow.end_id) : null;
    if (!arrow || !end || !this.findSession(data, end.session_id)) {
      throw new LocalBackendError('Arrow not found', 404);
    }
    data.arrows = data.arrows.filter((a) => a.id !== arrowId);
    changes.push({ kind: 'delete', table: 'arrows', id: arrowId });
    this.recomputeTotals(data, changes, end.session_id, end);
  }

  removeLastArrow(endId: string): Promise<void> {
    return this.mutate((data, changes) => {
      const end = data.ends.find((e) => e.id === endId);
      if (!end || !this.findSession(data, end.session_id)) {
        throw new LocalBackendError('End not found', 404);
      }
      // Last shot first, like the backend: hit_timestamp, then created_at,
      // then id (binary string order, as SQLite compares TEXT)
      const last = data.arrows
        .filter((a) => a.end_id === endId)
        .sort(
          (a, b) =>
            b.hit_timestamp - a.hit_timestamp ||
            b.created_at - a.created_at ||
            (b.id < a.id ? -1 : b.id > a.id ? 1 : 0)
        )[0];
      if (!last) throw new LocalBackendError('No arrows to remove', 404);
      this.deleteArrow(data, changes, last.id);
    });
  }
}
