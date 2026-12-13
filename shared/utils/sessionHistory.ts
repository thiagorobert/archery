/**
 * Session history and session detail.
 *
 * Both backends call these with API-shaped sessions (ends and arrows
 * included), so the history list and the detail view are computed the same
 * way in remote and local mode.
 */

import type { BowType, End, Session, TargetSize } from '../types/archery.js';
import { VALIDATION } from '../constants/archery.js';
import { getRound } from '../constants/rounds.js';
import {
  calculateEndStats,
  calculateSessionGrouping,
  endsForMetrics,
  groupByFaceAndDistance,
  totalsOfEnds,
} from './metricsCalculations.js';

/** One face/distance/bow combination shot in a session */
export interface SessionSetup {
  targetSize: TargetSize;
  distance: string;
  bowType: BowType;
  arrowCount: number;
}

/** A row of the session history list */
export interface SessionSummary {
  id: string;
  startTime: number;
  endTime: number;
  isComplete: boolean;
  /** Ends with at least one arrow */
  endCount: number;
  totalScore: number;
  arrowCount: number;
  xCount: number;
  tenCount: number;
  missCount: number;
  /** Score per arrow (0 with no arrows) */
  average: number;
  /**
   * What was shot, most arrows first (ties keep the order of the first
   * end): the first entry is the session's main face, distance and bow.
   * Counted over every arrow, misses included, and split by bow too. The
   * detail's fatigue split and grouping pick their main face and distance
   * from scored arrows only (groupByFaceAndDistance), so in a session with
   * many misses on one face they can name another face than this row.
   */
  setups: SessionSetup[];
  /** Round preset the session shot, if any */
  roundId: string | null;
  roundName: string | null;
  /** Personal bests this session holds (for example "PB WA 18m") */
  personalBests: string[];
}

function setupsOf(ends: End[]): SessionSetup[] {
  const setups = new Map<string, SessionSetup>();
  for (const end of ends) {
    if (end.arrows.length === 0) continue;
    const targetSize = end.targetSize ?? '40cm';
    const distance = end.distance?.label ?? 'unknown';
    const bowType = end.bowType ?? 'recurve';
    const key = `${targetSize}|${distance}|${bowType}`;
    const setup = setups.get(key) ?? {
      targetSize,
      distance,
      bowType,
      arrowCount: 0,
    };
    setup.arrowCount += end.arrows.length;
    setups.set(key, setup);
  }
  // Array.prototype.sort is stable: ties keep first-shot order
  return [...setups.values()].sort((a, b) => b.arrowCount - a.arrowCount);
}

/** Summarize a session (with its ends) for the history list */
export function summarizeSession(
  session: Session,
  personalBests: string[] = []
): SessionSummary {
  const ends = session.ends.filter((end) => end.arrows.length > 0);
  const totals = totalsOfEnds(ends);
  return {
    id: session.id,
    startTime: session.startTime,
    endTime: session.endTime ?? 0,
    isComplete: session.isComplete,
    endCount: ends.length,
    totalScore: totals.totalScore,
    arrowCount: totals.arrowCount,
    xCount: totals.xCount,
    tenCount: totals.tenCount,
    missCount: totals.missCount,
    average: totals.arrowCount > 0 ? totals.totalScore / totals.arrowCount : 0,
    setups: setupsOf(ends),
    roundId: session.roundId ?? null,
    roundName: getRound(session.roundId)?.name ?? null,
    personalBests,
  };
}

/** One half of a session for the fatigue split */
export interface FatigueHalf {
  /** End numbers in this half */
  endNumbers: number[];
  arrowCount: number;
  totalScore: number;
  averagePerArrow: number;
  /** Mean end total */
  averageEnd: number;
  /**
   * Grouping of this half on the session's main face and distance (misses
   * excluded), or null with fewer than 3 arrows there
   */
  meanRadius: number | null;
  cep: number | null;
  groupArrowCount: number;
}

/**
 * First half vs second half of a session's ends: does the score or the
 * group size change as the archer tires?
 */
export interface FatigueSplit {
  firstHalf: FatigueHalf;
  secondHalf: FatigueHalf;
  /** End left out of both halves when the number of ends is odd */
  middleEndNumber: number | null;
  /** Face and distance the grouping of each half is computed on */
  targetSize: TargetSize;
  distance: string;
  /** secondHalf - firstHalf: negative means the score dropped */
  averagePerArrowChange: number;
  /** secondHalf - firstHalf: positive means the group opened up */
  meanRadiusChange: number | null;
}

/** Fewest arrows a half needs on the main face for its MR and CEP */
const MIN_GROUP_ARROWS = 3;

function half(
  ends: End[],
  main: { targetSize: TargetSize; distance: string }
): FatigueHalf {
  const totals = totalsOfEnds(ends);
  const group = groupByFaceAndDistance(ends).find(
    (g) => g.targetSize === main.targetSize && g.distance === main.distance
  );
  const grouped = group && group.arrowCount >= MIN_GROUP_ARROWS;
  return {
    endNumbers: ends.map((end) => end.endNumber),
    arrowCount: totals.arrowCount,
    totalScore: totals.totalScore,
    averagePerArrow:
      totals.arrowCount > 0 ? totals.totalScore / totals.arrowCount : 0,
    averageEnd: ends.length > 0 ? totals.totalScore / ends.length : 0,
    meanRadius: grouped ? group.meanRadius : null,
    cep: grouped ? group.cep : null,
    groupArrowCount: group?.arrowCount ?? 0,
  };
}

/**
 * Split a session's finished ends (those metrics count, with arrows) into a
 * first and a second half of equal size. With an odd number of ends the
 * middle one belongs to neither half. Score is compared per arrow, so ends
 * of different sizes still compare. The grouping of each half uses only the
 * session's main face and distance, as coordinates on different faces are
 * not comparable. Null with fewer than 2 such ends.
 */
export function calculateFatigueSplit(session: Session): FatigueSplit | null {
  const ends = endsForMetrics(session)
    .filter((end) => end.arrows.length > 0)
    .slice()
    .sort((a, b) => a.endNumber - b.endNumber);
  if (ends.length < 2) return null;

  const size = Math.floor(ends.length / 2);
  const first = ends.slice(0, size);
  const second = ends.slice(ends.length - size);
  const middle = ends.length % 2 === 1 ? ends[size] : null;

  const groups = groupByFaceAndDistance(ends);
  const main = groups[0];
  const firstHalf = half(first, main);
  const secondHalf = half(second, main);

  return {
    firstHalf,
    secondHalf,
    middleEndNumber: middle ? middle.endNumber : null,
    targetSize: main.targetSize,
    distance: main.distance,
    averagePerArrowChange:
      secondHalf.averagePerArrow - firstHalf.averagePerArrow,
    meanRadiusChange:
      firstHalf.meanRadius !== null && secondHalf.meanRadius !== null
        ? secondHalf.meanRadius - firstHalf.meanRadius
        : null,
  };
}

/**
 * GET /api/sessions/:id: the session with its grouping (per face and
 * distance, misses excluded), end-to-end stats and fatigue split
 */
export function buildSessionDetail(session: Session) {
  // Finished ends with arrows only: the open (or abandoned, empty) end of
  // an incomplete session would otherwise read as a 0 and inflate the SD
  const scoredEnds = endsForMetrics(session).filter(
    (end) => end.arrows.length > 0
  );
  const endStats = scoredEnds.length > 0 ? calculateEndStats(scoredEnds) : null;
  return {
    ...session,
    groupingMetrics: calculateSessionGrouping(session.id, session.ends),
    endStats: endStats
      ? {
          endScores: endStats.endScores,
          mean: endStats.mean,
          stdDev: endStats.stdDev,
          min: endStats.min,
          max: endStats.max,
          coefficientOfVariation: endStats.coefficientOfVariation,
        }
      : null,
    fatigue: calculateFatigueSplit(session),
  };
}

export type SessionDetail = ReturnType<typeof buildSessionDetail>;

/**
 * Paging of the history list: page 1 and 20 a page when not given. Like the
 * backend's validation (historyQuery), anything else must be a whole number
 * of at least 1 (a limit of at most 100): a RangeError otherwise.
 */
export function historyPage(
  page: unknown,
  limit: unknown
): { page: number; limit: number } {
  const whole = (
    name: string,
    value: unknown,
    fallback: number,
    max: number
  ) => {
    if (value === undefined) return fallback;
    const n = Number(value);
    if (!Number.isInteger(n) || n < 1 || n > max) {
      throw new RangeError(
        `"${name}" must be a whole number from 1${max < Infinity ? ` to ${max}` : ''}`
      );
    }
    return n;
  };
  return {
    page: whole('page', page, 1, Infinity),
    limit: whole('limit', limit, 20, VALIDATION.pagination.maxLimit),
  };
}
