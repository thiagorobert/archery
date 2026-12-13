/**
 * Personal bests and round progress.
 *
 * The bests come from per-end totals (score, 10s, Xs, arrows): the backend
 * adds them up in SQL, so neither the history list nor the bests load every
 * arrow of the user. Only the pace line of a round's best (its running
 * score) needs arrows, of that one session. The local backend derives the
 * same totals from its sessions (sessionTotals). The practice screen calls
 * calculateRoundProgress.
 */

import type { ArrowHit, End, Session, TargetSize } from '../types/archery.js';
import { ROUNDS, getRound, type RoundDefinition } from '../constants/rounds.js';
import { finishedEnds } from './metricsCalculations.js';
import { isXArrow } from './scoring.js';

/** What the bests need of an end: its totals, not its arrows */
export interface EndTotals {
  endNumber: number;
  /** Arrows of the finished end (0 while it is open; see endsForMetrics) */
  numArrows: number;
  targetSize: TargetSize | null;
  distanceLabel: string | null;
  /** Arrows shot in the end */
  arrowCount: number;
  score: number;
  /** 10s, X included */
  tenCount: number;
  /** Xs (isXArrow) */
  xCount: number;
}

/** What the bests need of a session */
export interface SessionTotals {
  id: string;
  startTime: number;
  isComplete: boolean;
  roundId: string | null;
  ends: EndTotals[];
}

/** The totals of an API-shaped session (ends and arrows included) */
export function sessionTotals(session: Session): SessionTotals {
  return {
    id: session.id,
    startTime: session.startTime,
    isComplete: session.isComplete,
    roundId: session.roundId ?? null,
    ends: session.ends.map((end) => ({
      endNumber: end.endNumber,
      numArrows: end.numArrows,
      targetSize: end.targetSize ?? null,
      distanceLabel: end.distance?.label ?? null,
      arrowCount: end.arrows.length,
      score: end.arrows.reduce((sum, a) => sum + a.score, 0),
      tenCount: end.arrows.filter((a) => a.score === 10).length,
      xCount: end.arrows.filter(isXArrow).length,
    })),
  };
}

/** Where and when a best was set */
interface BestAt {
  sessionId: string;
  startTime: number;
}

/** Best score of a round, shot in full */
export interface RoundBest extends BestAt {
  roundId: string;
  name: string;
  score: number;
  maxScore: number;
  tenCount: number;
  xCount: number;
  /** Rounds shot in full */
  attempts: number;
  /** Running score after each arrow of the best round, in shot order */
  cumulative: number[];
}

/** Best end of a given size at one distance and face */
export interface EndBest extends BestAt {
  arrowsPerEnd: number;
  score: number;
  endNumber: number;
}

/** Bests at one distance and face */
export interface SetupBests {
  distance: string;
  targetSize: TargetSize;
  /** One per end size (3-arrow ends, then 6-arrow ends) */
  bestEnds: EndBest[];
  /** Most Xs in one session at this distance and face */
  mostXs: (BestAt & { xCount: number }) | null;
}

export interface PersonalBests {
  /** In the order of ROUNDS; only rounds shot in full */
  rounds: RoundBest[];
  /** Ordered by distance, then face */
  setups: SetupBests[];
  /** sessionId -> what that session holds, for the history list */
  sessionBadges: Record<string, string[]>;
}

/** The bests without the rounds' pace lines (no arrows needed) */
export interface PersonalBestsFromTotals extends Omit<PersonalBests, 'rounds'> {
  rounds: Array<Omit<RoundBest, 'cumulative'>>;
}

/**
 * End sizes with a best end: the 3- and 6-arrow ends of the rulebook. Other
 * sizes (free practice, an end left partly shot) would each make a "best"
 * of their own.
 */
export const BEST_END_SIZES: readonly number[] = [3, 6];

function arrowsInShotOrder(ends: End[]): ArrowHit[] {
  return ends
    .slice()
    .sort((a, b) => a.endNumber - b.endNumber)
    .flatMap((end) =>
      end.arrows.slice().sort((a, b) => a.timestamp - b.timestamp)
    );
}

function roundShotInFull(session: SessionTotals): RoundDefinition | null {
  const round = getRound(session.roundId);
  if (!round) return null;
  const arrows = session.ends.reduce((sum, end) => sum + end.arrowCount, 0);
  if (arrows !== round.arrows) return null;
  const sameSetup = session.ends.every(
    (end) =>
      end.arrowCount === 0 ||
      (end.targetSize === round.targetSize &&
        end.distanceLabel === round.distance.label &&
        end.arrowCount <= round.arrowsPerEnd)
  );
  return sameSetup ? round : null;
}

/**
 * The round a session shot, when it shot it in full: the round's number of
 * arrows, every one at the round's distance and face, in ends no longer
 * than the round's
 */
export function completedRound(session: Session): RoundDefinition | null {
  return roundShotInFull(sessionTotals(session));
}

/**
 * Whether a beats b by the WA qualification tie-break: score, then 10s (X
 * included), then Xs. On a full tie the earlier one keeps the best.
 */
function beats(
  a: { score: number; tenCount: number; xCount: number },
  b: { score: number; tenCount: number; xCount: number }
): boolean {
  if (a.score !== b.score) return a.score > b.score;
  if (a.tenCount !== b.tenCount) return a.tenCount > b.tenCount;
  return a.xCount > b.xCount;
}

function distanceValue(label: string): number {
  const value = parseInt(label, 10);
  return Number.isNaN(value) ? Infinity : value;
}

/**
 * Personal bests over a user's sessions, from their per-end totals:
 * - per round shot in full: best score (WA tie-break: 10s, then Xs);
 * - per distance and face: best 3-arrow and 6-arrow end, and most Xs in a
 *   session.
 * Only finished ends count (see endsForMetrics). Ties keep the earliest:
 * by start time, then, for the same start time, the order of `sessions`,
 * which both backends give newest first (the later insert first).
 */
export function findPersonalBests(
  sessions: SessionTotals[]
): PersonalBestsFromTotals {
  const oldestFirst = sessions
    .map((session, index) => ({ session, index }))
    .sort(
      (a, b) => a.session.startTime - b.session.startTime || b.index - a.index
    )
    .map(({ session }) => session);

  const rounds = new Map<string, Omit<RoundBest, 'cumulative'>>();
  const setups = new Map<
    string,
    {
      distance: string;
      targetSize: TargetSize;
      bestEnds: Map<number, EndBest>;
      mostXs: (BestAt & { xCount: number }) | null;
    }
  >();

  for (const session of oldestFirst) {
    const at = { sessionId: session.id, startTime: session.startTime };

    const round = session.isComplete ? roundShotInFull(session) : null;
    if (round) {
      const candidate = {
        score: session.ends.reduce((sum, end) => sum + end.score, 0),
        tenCount: session.ends.reduce((sum, end) => sum + end.tenCount, 0),
        xCount: session.ends.reduce((sum, end) => sum + end.xCount, 0),
      };
      const best = rounds.get(round.id);
      if (!best || beats(candidate, best)) {
        rounds.set(round.id, {
          ...at,
          roundId: round.id,
          name: round.name,
          maxScore: round.maxScore,
          ...candidate,
          attempts: (best?.attempts ?? 0) + 1,
        });
      } else {
        best.attempts += 1;
      }
    }

    const xsBySetup = new Map<string, number>();
    const finished = finishedEnds(
      session.isComplete,
      session.ends,
      (end) => end.arrowCount
    );
    for (const end of finished) {
      if (end.arrowCount === 0) continue;
      const targetSize = end.targetSize ?? '40cm';
      const distance = end.distanceLabel ?? 'unknown';
      const key = `${distance}|${targetSize}`;
      let setup = setups.get(key);
      if (!setup) {
        setup = { distance, targetSize, bestEnds: new Map(), mostXs: null };
        setups.set(key, setup);
      }
      const size = end.arrowCount;
      if (BEST_END_SIZES.includes(size)) {
        const bestEnd = setup.bestEnds.get(size);
        if (!bestEnd || end.score > bestEnd.score) {
          setup.bestEnds.set(size, {
            ...at,
            arrowsPerEnd: size,
            score: end.score,
            endNumber: end.endNumber,
          });
        }
      }
      xsBySetup.set(key, (xsBySetup.get(key) ?? 0) + end.xCount);
    }
    for (const [key, xCount] of xsBySetup) {
      const setup = setups.get(key)!;
      if (xCount > 0 && (!setup.mostXs || xCount > setup.mostXs.xCount)) {
        setup.mostXs = { ...at, xCount };
      }
    }
  }

  const roundList = ROUNDS.flatMap((r) => {
    const best = rounds.get(r.id);
    return best ? [best] : [];
  });
  const setupList: SetupBests[] = [...setups.values()]
    .map((s) => ({
      distance: s.distance,
      targetSize: s.targetSize,
      bestEnds: [...s.bestEnds.values()].sort(
        (a, b) => a.arrowsPerEnd - b.arrowsPerEnd
      ),
      mostXs: s.mostXs,
    }))
    .filter((s) => s.bestEnds.length > 0 || s.mostXs !== null)
    .sort(
      (a, b) =>
        distanceValue(a.distance) - distanceValue(b.distance) ||
        parseInt(a.targetSize, 10) - parseInt(b.targetSize, 10)
    );

  const sessionBadges: Record<string, string[]> = {};
  const badge = (sessionId: string, label: string) => {
    (sessionBadges[sessionId] ??= []).push(label);
  };
  for (const r of roundList) badge(r.sessionId, `PB ${r.name}`);
  for (const s of setupList) {
    const where = `${s.distance} ${s.targetSize}`;
    for (const e of s.bestEnds) {
      badge(e.sessionId, `Best ${e.arrowsPerEnd}-arrow end ${where}`);
    }
    if (s.mostXs) badge(s.mostXs.sessionId, `Most Xs ${where}`);
  }

  return { rounds: roundList, setups: setupList, sessionBadges };
}

/** Running score after each arrow of a session, in shot order */
export function roundCumulative(session: Session): number[] {
  let running = 0;
  return arrowsInShotOrder(session.ends).map((a) => (running += a.score));
}

/**
 * The bests with each round's pace line, from the sessions holding a round
 * best (ends and arrows included)
 */
export function withRoundPace(
  bests: PersonalBestsFromTotals,
  roundBestSessions: Session[]
): PersonalBests {
  const byId = new Map(roundBestSessions.map((s) => [s.id, s]));
  return {
    ...bests,
    rounds: bests.rounds.map((r) => {
      const session = byId.get(r.sessionId);
      return { ...r, cumulative: session ? roundCumulative(session) : [] };
    }),
  };
}

/** Personal bests of API-shaped sessions (ends and arrows included) */
export function calculatePersonalBests(sessions: Session[]): PersonalBests {
  return withRoundPace(
    findPersonalBests(sessions.map(sessionTotals)),
    sessions
  );
}

/** Progress through a round, against the personal best's pace */
export interface RoundProgress {
  arrowsShot: number;
  arrowsLeft: number;
  /** Ends started (a partly shot end counts) */
  endsShot: number;
  score: number;
  /** Score if every arrow left were a 10 */
  maxPossible: number;
  /** PB's running score after the same number of arrows (null: no PB) */
  pbPaceScore: number | null;
  /** score - pbPaceScore */
  pbPaceDiff: number | null;
  /** The current end holds the round's arrows per end */
  endFull: boolean;
  complete: boolean;
}

/**
 * Progress of a session through a round. Only arrows at the round's
 * distance and face count.
 */
export function calculateRoundProgress(
  round: RoundDefinition,
  ends: End[],
  best: Pick<RoundBest, 'cumulative'> | null
): RoundProgress {
  const roundEnds = ends.filter(
    (end) =>
      end.targetSize === round.targetSize &&
      end.distance?.label === round.distance.label
  );
  // Arrows past the round's count (an old client, another device) are not
  // part of the round
  const arrows = arrowsInShotOrder(roundEnds).slice(0, round.arrows);
  const arrowsShot = arrows.length;
  const score = arrows.reduce((sum, a) => sum + a.score, 0);
  const pbPaceScore = !best
    ? null
    : arrowsShot === 0
      ? 0
      : (best.cumulative[arrowsShot - 1] ?? null);
  const current = ends.slice().sort((a, b) => b.endNumber - a.endNumber)[0];
  return {
    arrowsShot,
    arrowsLeft: round.arrows - arrowsShot,
    endsShot: roundEnds.filter((end) => end.arrows.length > 0).length,
    score,
    maxPossible: score + (round.arrows - arrowsShot) * 10,
    pbPaceScore,
    pbPaceDiff: pbPaceScore === null ? null : score - pbPaceScore,
    endFull: (current?.arrows.length ?? 0) >= round.arrowsPerEnd,
    complete: arrowsShot >= round.arrows,
  };
}
