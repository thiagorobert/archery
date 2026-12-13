/**
 * Checkout hints for x01 with double-out: the darts that finish a remaining
 * score, fewest darts first, in the usual order of preference (trebles of
 * 20 and 19 to set up, D20 / D16 / D18 to finish, bull as a last resort).
 */
import { BULL, type Bed } from './board';
import { isOneDartFinish } from './x01';

/** How hard a finishing double is to use: the top doubles are the classics */
function doubleCost(double: Bed): number {
  const s = double.segment;
  if (s === BULL) return 4;
  if (s === 20 || s === 16) return 0;
  if (s === 18 || s === 12 || s === 10 || s === 8) return 1;
  if (s === 14 || s === 6 || s === 4) return 2;
  return 3;
}

/** How hard a set-up dart is: T20 / T19 are the usual, then other big beds */
function setupCost(setup: Bed): number {
  if (setup.multiplier === 3 && setup.segment >= 19) return 0;
  if (setup.multiplier === 3 && setup.segment >= 10) return 1.5;
  if (setup.multiplier === 1 && setup.segment <= 20) return 2;
  if (setup.segment === BULL) return setup.multiplier === 1 ? 3 : 4;
  return 4;
}

/** Set-up darts, most preferred first: big trebles, then singles, then bulls */
const SETUPS: Bed[] = [
  ...[20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10].map((segment) => ({
    segment,
    multiplier: 3 as const,
  })),
  ...Array.from({ length: 20 }, (_, i) => ({
    segment: 20 - i,
    multiplier: 1 as const,
  })),
  { segment: BULL, multiplier: 1 },
  ...[9, 8, 7, 6, 5, 4, 3, 2, 1].map((segment) => ({
    segment,
    multiplier: 3 as const,
  })),
  { segment: BULL, multiplier: 2 },
];

const value = (bed: Bed) => bed.segment * bed.multiplier;

function finishWith(remaining: number, darts: number): Bed[] | null {
  if (darts < 1) return null;
  if (isOneDartFinish(remaining)) {
    return [
      remaining === 50
        ? { segment: BULL, multiplier: 2 }
        : { segment: remaining / 2, multiplier: 2 },
    ];
  }
  if (darts === 1) return null;
  // Two darts: the set-up and double that are easiest together
  let best: { route: Bed[]; cost: number } | null = null;
  for (const setup of SETUPS) {
    const rest = remaining - value(setup);
    if (!isOneDartFinish(rest)) continue;
    const double: Bed =
      rest === 50
        ? { segment: BULL, multiplier: 2 }
        : { segment: rest / 2, multiplier: 2 };
    const cost = setupCost(setup) + doubleCost(double);
    if (!best || cost < best.cost) best = { route: [setup, double], cost };
  }
  if (best) return best.route;
  if (darts >= 3) {
    for (const first of SETUPS) {
      const rest = remaining - value(first);
      // Leave at least 2, and never a 1-dart-impossible bogey
      if (rest < 2) continue;
      const route = finishWith(rest, 2);
      if (route && route.length === 2) return [first, ...route];
    }
  }
  return null;
}

/**
 * The darts that check out `remaining` with at most `darts` darts (1-3),
 * or null when it cannot be done (over 170, a bogey number, 1).
 */
export function checkoutRoute(remaining: number, darts: number): Bed[] | null {
  if (remaining < 2 || remaining > 170) return null;
  return finishWith(remaining, Math.min(Math.max(darts, 0), 3));
}

const T20: Bed = { segment: 20, multiplier: 3 };

/**
 * Where an x01 player aims next (recorded as the dart's aim, for the hit
 * rates and grouping): the first dart of the checkout when there is one;
 * otherwise a set-up that leaves a one-dart finish; otherwise T20. Before
 * opening a double-in leg: D20.
 */
export function suggestedAim(
  remaining: number,
  dartsLeft: number,
  opened: boolean
): Bed {
  if (!opened) return { segment: 20, multiplier: 2 };
  const route = checkoutRoute(remaining, dartsLeft);
  if (route) return route[0]!;
  if (remaining <= 60) {
    const setup = SETUPS.find(
      (s) => value(s) < remaining && isOneDartFinish(remaining - value(s))
    );
    if (setup) return setup;
  }
  return T20;
}
