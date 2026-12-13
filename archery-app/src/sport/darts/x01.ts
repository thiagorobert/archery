/**
 * x01 (501 / 301) rules, as a pure replay of the darts thrown.
 *
 * Each visit's score is subtracted from the remaining score. With double-out
 * the leg must finish exactly on zero with a double (the inner bull is D25).
 * A bust (below zero, exactly 1, or zero without a double) scores nothing for
 * the visit: the remaining score goes back to its value before the visit,
 * and the visit ends at once. A checkout ends the visit and the leg. With
 * double-in, points only count from the first double (that double counts).
 */
import type { Bed } from './board';

export interface X01Config {
  start: 301 | 501;
  doubleIn: boolean;
  doubleOut: boolean;
}

interface X01Visit {
  remainingBefore: number;
  remainingAfter: number;
  /** Points the visit counted (0 on a bust) */
  scored: number;
  bust: boolean;
  checkout: boolean;
  /** No more darts in this visit (3 thrown, bust or checkout) */
  over: boolean;
  /** Per dart: the remaining score before it was thrown */
  remainingBeforeDart: number[];
  /** Per dart: whether the player had opened (double-in) before it */
  openBeforeDart: boolean[];
}

export interface X01State {
  remaining: number;
  /** Double-in: a double has been hit (always true without double-in) */
  opened: boolean;
  visits: X01Visit[];
  /** The leg is won */
  finished: boolean;
}

const DARTS_PER_VISIT = 3;

function isDouble(bed: Bed): boolean {
  return bed.multiplier === 2;
}

/** Replay a leg: one array of darts per visit, in order */
export function playX01(config: X01Config, visits: Bed[][]): X01State {
  let remaining: number = config.start;
  let opened = !config.doubleIn;
  let finished = false;
  const results: X01Visit[] = [];

  for (const darts of visits) {
    const before = remaining;
    const openedBefore = opened;
    const visit: X01Visit = {
      remainingBefore: before,
      remainingAfter: before,
      scored: 0,
      bust: false,
      checkout: false,
      over: finished,
      remainingBeforeDart: [],
      openBeforeDart: [],
    };
    for (const dart of darts) {
      if (visit.over) break;
      visit.remainingBeforeDart.push(remaining);
      visit.openBeforeDart.push(opened);
      if (!opened && isDouble(dart)) opened = true;
      const value = opened ? dart.segment * dart.multiplier : 0;
      const next = remaining - value;
      const bust = config.doubleOut
        ? next < 0 || next === 1 || (next === 0 && !isDouble(dart))
        : next < 0;
      if (bust) {
        remaining = before;
        opened = openedBefore;
        visit.bust = true;
        visit.over = true;
      } else {
        remaining = next;
        if (remaining === 0) {
          visit.checkout = true;
          visit.over = true;
          finished = true;
        }
      }
      if (visit.remainingBeforeDart.length >= DARTS_PER_VISIT) {
        visit.over = true;
      }
    }
    visit.remainingAfter = remaining;
    visit.scored = before - remaining;
    results.push(visit);
  }
  return { remaining, opened, visits: results, finished };
}

/** A one-dart finish: a double (2-40) or the bull (50) */
export function isOneDartFinish(remaining: number): boolean {
  return (
    remaining === 50 ||
    (remaining >= 2 && remaining <= 40 && remaining % 2 === 0)
  );
}
