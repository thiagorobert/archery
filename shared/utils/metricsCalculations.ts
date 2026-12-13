/**
 * Performance Metrics Calculation Utilities
 *
 * This module provides statistical calculations for archery performance analysis
 * based on USA Archery standards and precision shooting methodologies.
 *
 * Definitions and caveats: docs/domain/metrics.md
 */

import type { ArrowHit, End, Session, TargetSize } from '../types/archery.js';
import { calculateScoreBreakdown } from './scoreBreakdown.js';
import { isXArrow } from './scoring.js';

/**
 * Centroid (group center) calculation result
 */
export interface Centroid {
  x: number;
  y: number;
}

/**
 * Complete grouping metrics for a set of arrows
 */
interface GroupingMetrics {
  meanRadius: number;
  cep: number;
  radialStdDev: number;
  extremeSpread: number;
  centroid: Centroid;
  arrowCount: number;
}

/**
 * Grouping quality assessment levels
 */
export type GroupingAssessment =
  | 'excellent'
  | 'good'
  | 'fair'
  | 'needs-work'
  | 'insufficient-data';

/**
 * End-to-end statistical analysis
 */
interface EndStats {
  endScores: number[];
  mean: number;
  stdDev: number;
  min: number;
  max: number;
  coefficientOfVariation: number;
}

/**
 * Calculate the centroid (geometric center) of a group of arrows
 *
 * @param arrows - Array of arrow hits with x, y coordinates
 * @returns Centroid coordinates
 */
function calculateCentroid(arrows: ArrowHit[]): Centroid {
  if (arrows.length === 0) {
    return { x: 0, y: 0 };
  }

  const sumX = arrows.reduce((sum, arrow) => sum + arrow.x, 0);
  const sumY = arrows.reduce((sum, arrow) => sum + arrow.y, 0);

  return {
    x: sumX / arrows.length,
    y: sumY / arrows.length,
  };
}

/**
 * Calculate Mean Radius (MR) - average distance from group center
 *
 * Formula: MR = (1/n) × Σ√[(xi - x̄)² + (yi - ȳ)²]
 *
 * Mean Radius is a statistically robust measure of shot precision that uses
 * all data points rather than just extremes (unlike Extreme Spread).
 *
 * @param arrows - Array of arrow hits with x, y coordinates
 * @returns Mean radius in centimeters
 */
function calculateMeanRadius(arrows: ArrowHit[]): number {
  if (arrows.length === 0) return 0;
  if (arrows.length === 1) return 0; // Single arrow has no dispersion

  const centroid = calculateCentroid(arrows);

  // Calculate distance of each arrow from centroid
  const distances = arrows.map((arrow) => {
    const dx = arrow.x - centroid.x;
    const dy = arrow.y - centroid.y;
    return Math.sqrt(dx * dx + dy * dy);
  });

  // Mean of all distances
  const meanRadius =
    distances.reduce((sum, d) => sum + d, 0) / distances.length;

  return meanRadius;
}

/**
 * Ratio of CEP to Mean Radius for a circular normal distribution.
 *
 * For impacts with per-axis standard deviation σ:
 *   CEP = σ × √(2 ln 2) ≈ 1.1774σ   (median radius)
 *   MR  = σ × √(π / 2)  ≈ 1.2533σ   (mean radius)
 * so CEP / MR = √(4 ln 2 / π) ≈ 0.9394.
 */
export const CEP_TO_MEAN_RADIUS = Math.sqrt((4 * Math.LN2) / Math.PI);

/**
 * Calculate Circular Error Probable (CEP)
 *
 * Formula: CEP ≈ 0.94 × MR
 *
 * CEP is the radius of a circle, centred on the group, that contains 50% of
 * arrow impacts. Because the radial distribution is right-skewed, its median
 * (CEP) is about 6% smaller than its mean (MR).
 *
 * @param meanRadius - Pre-calculated mean radius
 * @returns Circular Error Probable in centimeters
 */
function calculateCEP(meanRadius: number): number {
  return meanRadius * CEP_TO_MEAN_RADIUS;
}

/**
 * Calculate Radial Standard Deviation
 *
 * Formula: σᵣ = √[(1/n) × Σ((xi - x̄)² + (yi - ȳ)²)]
 *
 * Measures the statistical spread of arrows from the group center.
 * This is the 2D equivalent of standard deviation for radial data.
 *
 * @param arrows - Array of arrow hits with x, y coordinates
 * @returns Radial standard deviation in centimeters
 */
function calculateRadialStdDev(arrows: ArrowHit[]): number {
  if (arrows.length === 0) return 0;
  if (arrows.length === 1) return 0;

  const centroid = calculateCentroid(arrows);

  // Calculate squared distances from centroid
  const squaredDistances = arrows.map((arrow) => {
    const dx = arrow.x - centroid.x;
    const dy = arrow.y - centroid.y;
    return dx * dx + dy * dy;
  });

  // Variance (mean of squared distances)
  const variance =
    squaredDistances.reduce((sum, d) => sum + d, 0) / arrows.length;

  // Standard deviation is square root of variance
  return Math.sqrt(variance);
}

/**
 * Calculate Extreme Spread (ES) - maximum distance between any two arrows
 *
 * Formula: ES = max(distance(i, j)) for all pairs i, j
 *
 * Note: ES increases with sample size and only uses the two most extreme
 * points, ignoring all other data. Use Mean Radius for statistical analysis.
 *
 * ES is useful for quick field assessment and identifying fliers.
 *
 * @param arrows - Array of arrow hits with x, y coordinates
 * @returns Extreme spread in centimeters
 */
function calculateExtremeSpread(arrows: ArrowHit[]): number {
  if (arrows.length < 2) return 0;

  let maxDistance = 0;

  // Check all pairs of arrows
  for (let i = 0; i < arrows.length; i++) {
    for (let j = i + 1; j < arrows.length; j++) {
      const dx = arrows[i].x - arrows[j].x;
      const dy = arrows[i].y - arrows[j].y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      maxDistance = Math.max(maxDistance, distance);
    }
  }

  return maxDistance;
}

/**
 * Calculate all grouping metrics for a set of arrows
 *
 * @param arrows - Array of arrow hits with x, y coordinates
 * @returns Complete grouping metrics
 */
export function calculateGroupingMetrics(arrows: ArrowHit[]): GroupingMetrics {
  const centroid = calculateCentroid(arrows);
  const meanRadius = calculateMeanRadius(arrows);

  return {
    meanRadius,
    cep: calculateCEP(meanRadius),
    radialStdDev: calculateRadialStdDev(arrows),
    extremeSpread: calculateExtremeSpread(arrows),
    centroid,
    arrowCount: arrows.length,
  };
}

/**
 * Assess grouping quality based on Mean Radius
 *
 * Benchmarks are scaled based on target size:
 * - 40cm target (baseline):
 *   - Excellent: MR ≤ 3.0 cm
 *   - Good: MR ≤ 5.0 cm
 *   - Fair: MR ≤ 8.0 cm
 *   - Needs Work: MR > 8.0 cm
 * - Larger targets: Thresholds scale proportionally
 *
 * Note: Requires at least 3 arrows for meaningful assessment
 *
 * @param meanRadius - Mean radius in centimeters
 * @param targetSize - Target size (40cm, 80cm, 122cm)
 * @param arrowCount - Number of arrows in the group
 * @returns Quality assessment
 */
export function assessGrouping(
  meanRadius: number,
  targetSize: TargetSize,
  arrowCount: number
): GroupingAssessment {
  // Need at least 3 arrows for meaningful grouping assessment
  if (arrowCount < 3) {
    return 'insufficient-data';
  }

  // Scale thresholds based on target size (40cm is baseline)
  const targetDiameter = parseInt(targetSize.replace('cm', ''));
  const scaleFactor = targetDiameter / 40;

  const thresholds = {
    excellent: 3.0 * scaleFactor,
    good: 5.0 * scaleFactor,
    fair: 8.0 * scaleFactor,
  };

  if (meanRadius <= thresholds.excellent) return 'excellent';
  if (meanRadius <= thresholds.good) return 'good';
  if (meanRadius <= thresholds.fair) return 'fair';
  return 'needs-work';
}

/**
 * Calculate end-to-end statistics for consistency analysis
 *
 * Analyzes variance between ends to identify:
 * - Consistency of performance
 * - Fatigue patterns
 * - Concentration lapses
 *
 * End SD is only comparable between sessions with the same end size, face and
 * distance (see docs/domain/metrics.md).
 *
 * @param ends - Array of ends with scores
 * @returns End-to-end statistical analysis
 */
export function calculateEndStats(ends: End[]): EndStats {
  if (ends.length === 0) {
    return {
      endScores: [],
      mean: 0,
      stdDev: 0,
      min: 0,
      max: 0,
      coefficientOfVariation: 0,
    };
  }

  const scores = ends.map((end) => end.endTotal);
  const mean = scores.reduce((sum, s) => sum + s, 0) / scores.length;

  // Calculate variance
  const squaredDiffs = scores.map((score) => Math.pow(score - mean, 2));
  const variance = squaredDiffs.reduce((sum, d) => sum + d, 0) / scores.length;
  const stdDev = Math.sqrt(variance);

  // Coefficient of Variation (CV) - normalized consistency measure
  // CV = (σ / μ) × 100%
  const coefficientOfVariation = mean !== 0 ? (stdDev / mean) * 100 : 0;

  return {
    endScores: scores,
    mean,
    stdDev,
    min: Math.min(...scores),
    max: Math.max(...scores),
    coefficientOfVariation,
  };
}

/**
 * Totals of a set of arrows
 */
interface ArrowTotals {
  totalScore: number;
  arrowCount: number;
  xCount: number;
  tenCount: number;
  missCount: number;
}

/**
 * Count the totals of the arrows of some ends (for example the ends that
 * pass the metrics filters, rather than the whole session)
 */
export function totalsOfEnds(ends: End[]): ArrowTotals {
  const arrows = ends.flatMap((end) => end.arrows);
  return {
    totalScore: arrows.reduce((sum, a) => sum + a.score, 0),
    arrowCount: arrows.length,
    xCount: arrows.filter(isXArrow).length,
    tenCount: arrows.filter((a) => a.score === 10).length,
    missCount: arrows.filter(isMissedArrow).length,
  };
}

/** A miss has no real impact position (the tap is just off the face) */
function isMissedArrow(arrow: ArrowHit): boolean {
  return arrow.isMiss || arrow.score === 0;
}

/**
 * Calculate session summary metrics
 *
 * @param sessions - Totals of each session (of the filtered ends)
 * @returns Aggregated summary statistics
 */
export function calculateSessionSummary(
  sessions: Array<{
    totalScore: number;
    arrowCount: number;
    xCount: number;
    tenCount: number;
    missCount?: number;
  }>
) {
  const totalArrows = sessions.reduce((sum, s) => sum + s.arrowCount, 0);
  const totalScore = sessions.reduce((sum, s) => sum + s.totalScore, 0);
  const xCountTotal = sessions.reduce((sum, s) => sum + s.xCount, 0);
  const tenCountTotal = sessions.reduce((sum, s) => sum + s.tenCount, 0);
  const missCountTotal = sessions.reduce(
    (sum, s) => sum + (s.missCount ?? 0),
    0
  );
  const rate = (count: number) =>
    totalArrows > 0 ? (count / totalArrows) * 100 : 0;

  return {
    totalSessions: sessions.length,
    totalArrows,
    totalScore,
    averagePerArrow: totalArrows > 0 ? totalScore / totalArrows : 0,
    xCountTotal,
    xRate: rate(xCountTotal),
    tenCountTotal,
    tenRate: rate(tenCountTotal),
    missCountTotal,
    missRate: rate(missCountTotal),
  };
}

/**
 * Grouping of the arrows shot at one face from one distance
 */
export interface FaceGroup {
  /** Distance label, for example "18m" ("unknown" when not recorded) */
  distance: string;
  targetSize: TargetSize;
  /** Arrows on the face (misses excluded): the grouping sample */
  arrowCount: number;
  /** Misses at this face and distance, reported apart from the grouping */
  missCount: number;
  meanRadius: number;
  cep: number;
  radialStdDev: number;
  extremeSpread: number;
  centroid: Centroid;
  assessment: GroupingAssessment;
}

/**
 * Grouping of a session: the main (largest) face/distance group, plus every
 * group. Coordinates on different faces or from different distances are not
 * comparable, so arrows are never pooled across them.
 */
export interface SessionGrouping {
  sessionId: string;
  meanRadius: number;
  cep: number;
  radialStdDev: number;
  extremeSpread: number;
  assessment: GroupingAssessment;
  /** Face and distance of the main group */
  targetSize: TargetSize;
  distance: string;
  /** Arrows in the main group */
  arrowCount: number;
  /** Misses across the session (all groups) */
  missCount: number;
  groups: FaceGroup[];
}

/**
 * Split the arrows of some ends by (distance, face) and compute the
 * grouping of each, misses excluded. Groups are ordered largest first (ties
 * keep the order in which they were first shot).
 */
export function groupByFaceAndDistance(ends: End[]): FaceGroup[] {
  const buckets = new Map<
    string,
    {
      distance: string;
      targetSize: TargetSize;
      arrows: ArrowHit[];
      missCount: number;
    }
  >();
  for (const end of ends) {
    const targetSize = end.targetSize ?? '40cm';
    const distance = end.distance?.label ?? 'unknown';
    const key = `${distance}|${targetSize}`;
    let bucket = buckets.get(key);
    if (!bucket) {
      bucket = { distance, targetSize, arrows: [], missCount: 0 };
      buckets.set(key, bucket);
    }
    for (const arrow of end.arrows) {
      if (isMissedArrow(arrow)) bucket.missCount += 1;
      else bucket.arrows.push(arrow);
    }
  }

  const groups: FaceGroup[] = [];
  for (const bucket of buckets.values()) {
    const metrics = calculateGroupingMetrics(bucket.arrows);
    groups.push({
      distance: bucket.distance,
      targetSize: bucket.targetSize,
      arrowCount: bucket.arrows.length,
      missCount: bucket.missCount,
      meanRadius: metrics.meanRadius,
      cep: metrics.cep,
      radialStdDev: metrics.radialStdDev,
      extremeSpread: metrics.extremeSpread,
      centroid: metrics.centroid,
      assessment: assessGrouping(
        metrics.meanRadius,
        bucket.targetSize,
        bucket.arrows.length
      ),
    });
  }
  // Array.prototype.sort is stable: equal sizes keep first-shot order
  return groups.sort((a, b) => b.arrowCount - a.arrowCount);
}

/**
 * Grouping of a session's ends, or null when no arrow landed on a face
 */
export function calculateSessionGrouping(
  sessionId: string,
  ends: End[]
): SessionGrouping | null {
  const groups = groupByFaceAndDistance(ends);
  const main = groups[0];
  if (!main || main.arrowCount === 0) return null;
  return {
    sessionId,
    meanRadius: main.meanRadius,
    cep: main.cep,
    radialStdDev: main.radialStdDev,
    extremeSpread: main.extremeSpread,
    assessment: main.assessment,
    targetSize: main.targetSize,
    distance: main.distance,
    arrowCount: main.arrowCount,
    missCount: groups.reduce((sum, g) => sum + g.missCount, 0),
    groups: groups.filter((g) => g.arrowCount > 0),
  };
}

/**
 * Whether a session's ends count towards metrics.
 *
 * Completed sessions count in full. Incomplete sessions (still in progress,
 * or abandoned by a reload) count with their finished ends only, so the end
 * being shot right now is left out until it is finished. An end is finished
 * once it has been closed with arrows (numArrows > 0), or when it has arrows
 * and a later end exists: a later end is only created by finishing this one,
 * even if that finish never reached the backend (offline sync, a failed
 * request).
 */
export function endsForMetrics(session: Session): End[] {
  return finishedEnds(
    session.isComplete,
    session.ends,
    (end) => end.arrows.length
  );
}

/**
 * The rule of endsForMetrics for any shape of end: `arrowCount` gives the
 * arrows shot in an end (the personal bests only have per-end totals)
 */
export function finishedEnds<
  E extends { endNumber: number; numArrows: number },
>(isComplete: boolean, ends: E[], arrowCount: (end: E) => number): E[] {
  if (isComplete) return ends;
  const lastEndNumber = Math.max(0, ...ends.map((e) => e.endNumber));
  return ends.filter(
    (end) =>
      end.numArrows > 0 ||
      (arrowCount(end) > 0 && end.endNumber < lastEndNumber)
  );
}

/**
 * The time range of a metrics request: at most `limit` sessions (with
 * metrics data), started at or after `since` (epoch ms) when set. A missing
 * or invalid value (not a positive integer) falls back to the default of
 * the last 10 sessions.
 */
export function parseTimeRange(
  timeRangeType: unknown,
  timeRangeValue: unknown,
  now: number
): { limit: number; since?: number } {
  const value = Number(timeRangeValue);
  if (!Number.isInteger(value) || value < 1) return { limit: 10 };
  if (timeRangeType === 'sessions') return { limit: value };
  if (timeRangeType === 'days') {
    return { limit: Infinity, since: now - value * 24 * 60 * 60 * 1000 };
  }
  return { limit: 10 };
}

/**
 * Filters of the metrics view that apply to ends
 */
export interface EndFilters {
  bowType?: string | undefined;
  distance?: string | undefined;
  targetSize?: string | undefined;
}

/**
 * Whether an end was shot at a distance filter value. The metrics filter
 * sends the number ("18"); ends store the label ("18m"); both are accepted.
 */
function sameDistance(end: End, distance: string): boolean {
  if (!end.distance) return false;
  if (end.distance.label === distance) return true;
  const wanted = parseInt(distance, 10);
  return !Number.isNaN(wanted) && end.distance.value === wanted;
}

/** Whether an end passes the bow, distance and face filters */
export function endMatchesFilters(end: End, filters: EndFilters): boolean {
  const { bowType, distance, targetSize } = filters;
  if (bowType && bowType !== 'all' && end.bowType !== bowType) return false;
  if (distance && distance !== 'all' && !sameDistance(end, distance))
    return false;
  if (targetSize && targetSize !== 'all' && end.targetSize !== targetSize)
    return false;
  return true;
}

/**
 * The metrics response: summary, the sessions (restricted to the ends that
 * pass the filters, with totals of those ends) and their groupings.
 *
 * Both the backend and the local backend call this with API-shaped sessions,
 * newest first, already restricted by the time range.
 */
export function buildMetrics(sessions: Session[], filters: EndFilters = {}) {
  const filtered: Session[] = [];
  const totals: ArrowTotals[] = [];
  for (const session of sessions) {
    const ends = endsForMetrics(session).filter((end) =>
      endMatchesFilters(end, filters)
    );
    if (ends.length === 0) continue;
    const t = totalsOfEnds(ends);
    totals.push(t);
    filtered.push({
      ...session,
      ends,
      totalScore: t.totalScore,
      arrowCount: t.arrowCount,
      xCount: t.xCount,
      tenCount: t.tenCount,
      average: t.arrowCount > 0 ? t.totalScore / t.arrowCount : 0,
    });
  }

  const groupingMetrics: Record<string, SessionGrouping> = {};
  for (const session of filtered) {
    const grouping = calculateSessionGrouping(session.id, session.ends);
    if (grouping) groupingMetrics[session.id] = grouping;
  }

  return {
    summary: calculateSessionSummary(totals),
    sessions: filtered,
    groupingMetrics,
    breakdown: calculateScoreBreakdown(filtered),
  };
}

export type MetricsResult = ReturnType<typeof buildMetrics>;
