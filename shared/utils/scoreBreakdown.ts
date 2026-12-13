/**
 * Score-only breakdowns of the arrows in the metrics view: how often each
 * zone was hit, the miss rate, and the average by the arrow's position in
 * its end (1st, 2nd, … arrow shot).
 */

import type { ArrowHit, Session } from '../types/archery.js';
import { isXArrow } from './scoring.js';

/** Histogram labels, best first: X, then 10 (not X) down to 1, then M */
export const ZONE_LABELS = [
  'X',
  '10',
  '9',
  '8',
  '7',
  '6',
  '5',
  '4',
  '3',
  '2',
  '1',
  'M',
] as const;

export type ZoneLabel = (typeof ZONE_LABELS)[number];

export interface ZoneCount {
  zone: ZoneLabel;
  count: number;
  /** Share of all arrows, in % */
  percent: number;
}

export interface PositionStat {
  /** 1 for the first arrow shot in an end */
  position: number;
  /** Arrows shot at this position (n) */
  arrowCount: number;
  average: number;
}

export interface ScoreBreakdown {
  arrowCount: number;
  missCount: number;
  /** % of arrows that missed the face */
  missRate: number;
  zones: ZoneCount[];
  byPosition: PositionStat[];
}

function zoneOf(arrow: ArrowHit): ZoneLabel {
  if (arrow.isMiss || arrow.score === 0) return 'M';
  if (isXArrow(arrow)) return 'X';
  return String(arrow.score) as ZoneLabel;
}

/**
 * Breakdown of the arrows of some sessions (the ends that pass the metrics
 * filters). Positions follow the shot time within each end, so an undo and
 * re-shoot keeps the order the archer shot in.
 */
export function calculateScoreBreakdown(sessions: Session[]): ScoreBreakdown {
  const counts = new Map<ZoneLabel, number>(ZONE_LABELS.map((z) => [z, 0]));
  const positions: Array<{ total: number; count: number }> = [];
  let arrowCount = 0;

  for (const session of sessions) {
    for (const end of session.ends) {
      const ordered = end.arrows
        .map((arrow, index) => ({ arrow, index }))
        .sort(
          (a, b) => a.arrow.timestamp - b.arrow.timestamp || a.index - b.index
        )
        .map(({ arrow }) => arrow);
      ordered.forEach((arrow, i) => {
        arrowCount += 1;
        const zone = zoneOf(arrow);
        counts.set(zone, (counts.get(zone) ?? 0) + 1);
        const slot = (positions[i] ??= { total: 0, count: 0 });
        slot.total += arrow.score;
        slot.count += 1;
      });
    }
  }

  const percent = (count: number) =>
    arrowCount > 0 ? (count / arrowCount) * 100 : 0;
  const missCount = counts.get('M') ?? 0;

  return {
    arrowCount,
    missCount,
    missRate: percent(missCount),
    zones: ZONE_LABELS.map((zone) => ({
      zone,
      count: counts.get(zone) ?? 0,
      percent: percent(counts.get(zone) ?? 0),
    })),
    byPosition: positions.map((slot, i) => ({
      position: i + 1,
      arrowCount: slot.count,
      average: slot.count > 0 ? slot.total / slot.count : 0,
    })),
  };
}
