/**
 * Group-centre offset and aiming hint.
 *
 * The centre (centroid) of the group shot at one face from one distance,
 * measured from the X in cm, with a clock direction and a plain-language
 * hint. Coordinates are the stored ones: +x right, +y down.
 *
 * Sighted bows (recurve, compound): the sight correction "follows the
 * arrow": move the sight (pin or aperture) toward the group. With the sight
 * moved down, the archer has to raise the bow to hold the pin on the gold,
 * so the arrows land higher; the same holds left/right. A group low and left
 * therefore means: move the sight down and left.
 *
 * Bows without a sight (barebow, longbow, horse bow, yumi): there is no
 * sight to move, so the hint is about the point of aim, which moves away
 * from the group: a group low and left means aim up and right (by gap,
 * string walk or instinct, whatever the archer uses).
 */

import type { BowType, TargetSize } from '../types/archery.js';
import type { Centroid } from './metricsCalculations.js';
import { FACE_DIAMETER_CM } from './scoring.js';

/** Fewest arrows before a hint is given: fewer give unstable centres */
export const MIN_ARROWS_FOR_OFFSET = 6;

/** Fewest arrows before the centre is shown at all (offset and crosshair) */
export const MIN_ARROWS_FOR_CENTRE = 3;

/**
 * Chance that a group whose true centre is on the X still gets a hint (the
 * false-hint rate of the test below), for round Gaussian groups
 */
export const HINT_FALSE_POSITIVE_RATE = 0.01;

/** Bows that carry a sight: the hint is a sight correction */
const SIGHTED_BOWS: ReadonlySet<BowType> = new Set(['recurve', 'compound']);

/**
 * Whether a group was shot with sighted bows only. An unknown bow type
 * (older ends) counts as sighted, like the app's default bow (recurve).
 */
export function isSighted(bowTypes: Array<BowType | undefined>): boolean {
  return bowTypes.every((b) => b === undefined || SIGHTED_BOWS.has(b));
}

type Vertical = 'high' | 'low' | null;
type Horizontal = 'left' | 'right' | null;

export interface GroupOffset {
  /** Offset of the group centre from the X, in cm (x right, y down) */
  dx: number;
  dy: number;
  /** Distance of the group centre from the X, in cm */
  distance: number;
  /** Clock hour of the direction from the X to the centre (12 = up) */
  clock: number;
  vertical: Vertical;
  horizontal: Horizontal;
  /** Whether the offset is large enough to act on */
  meaningful: boolean;
  /** Why no hint is given, when there is none */
  reason: 'too-few-arrows' | 'centred' | null;
  /** "Group is 4.0 cm low-left (7 o'clock)", or null when not meaningful */
  description: string | null;
  /** "Move sight down and left", or null when not meaningful */
  hint: string | null;
}

/**
 * Critical value of an F(2, m) distribution at upper tail `alpha`. F(2, m)
 * has a closed-form tail: P(F > f) = (1 + 2f/m)^(-m/2).
 */
export function fCritical2(m: number, alpha: number): number {
  return (m / 2) * (Math.pow(alpha, -2 / m) - 1);
}

/**
 * Offset of a group's centre and the hint.
 *
 * The hint is given only with at least MIN_ARROWS_FOR_OFFSET arrows, when
 * the offset is at least a quarter of a scoring zone (0.5 cm on the 40 cm
 * face), and when it stands out from the group's own scatter by a proper
 * two-dimensional test of "the true centre is on the X":
 *
 * With n arrows scattered round a true centre with the same spread σ in x
 * and y, the mean offset d satisfies n·d²/σ² ~ χ²₂, and σ² is estimated
 * from the same arrows by s² = Σ|arrow − centroid|² / (2(n − 1)), with
 * 2(n − 1)·s²/σ² ~ χ²₂₍ₙ₋₁₎ independently. So
 *   T = n·d² / (2·s²) = (n − 1)·d² / radialSD²   (radialSD² = Σ|…|²/n)
 * follows F(2, 2(n − 1)) when the centre is on the X. The hint needs
 * T above its HINT_FALSE_POSITIVE_RATE critical value, so a perfectly
 * centred group gets a hint at most 1% of the time (less with the zone
 * floor). Otherwise moving the sight (or the aim) would chase noise.
 */
export function calculateGroupOffset(group: {
  centroid: Centroid;
  radialStdDev: number;
  arrowCount: number;
  targetSize: TargetSize;
  /** Hint as a sight correction (default) or as an aim adjustment */
  sighted?: boolean;
}): GroupOffset {
  const { x: dx, y: dy } = group.centroid;
  const distance = Math.hypot(dx, dy);
  const clock = clockHour(dx, dy);
  const { vertical, horizontal } = directionOfClock(distance, clock);

  const n = group.arrowCount;
  const zone = (FACE_DIAMETER_CM[group.targetSize] ?? 40) / 20;
  const enoughArrows = n >= MIN_ARROWS_FOR_OFFSET;
  const statistic =
    group.radialStdDev > 0
      ? ((n - 1) * distance * distance) /
        (group.radialStdDev * group.radialStdDev)
      : distance > 0
        ? Infinity
        : 0;
  const standsOut =
    n >= 2 &&
    statistic > fCritical2(2 * (n - 1), HINT_FALSE_POSITIVE_RATE) &&
    distance >= zone / 4;
  const meaningful = enoughArrows && standsOut;

  const where = [vertical, horizontal].filter(Boolean).join('-');
  const towardGroup = [
    vertical === 'high' ? 'up' : vertical === 'low' ? 'down' : null,
    horizontal,
  ].filter(Boolean);
  const awayFromGroup = [
    vertical === 'high' ? 'down' : vertical === 'low' ? 'up' : null,
    horizontal === 'left' ? 'right' : horizontal === 'right' ? 'left' : null,
  ].filter(Boolean);
  const sighted = group.sighted ?? true;

  return {
    dx,
    dy,
    distance,
    clock,
    vertical,
    horizontal,
    meaningful,
    reason: !enoughArrows ? 'too-few-arrows' : !standsOut ? 'centred' : null,
    description: meaningful
      ? `Group is ${distance.toFixed(1)} cm ${where} (${clock} o'clock)`
      : null,
    hint: meaningful
      ? sighted
        ? `Move sight ${towardGroup.join(' and ')}`
        : `Aim ${awayFromGroup.join(' and ')}`
      : null,
  };
}

/** Clock hour (1–12) of a direction, 12 straight up, 3 to the right */
function clockHour(dx: number, dy: number): number {
  if (dx === 0 && dy === 0) return 12;
  // Angle clockwise from straight up; y grows downward
  const angle = Math.atan2(dx, -dy);
  const hour = Math.round(
    ((angle + 2 * Math.PI) % (2 * Math.PI)) / (Math.PI / 6)
  );
  return hour === 0 ? 12 : hour;
}

/**
 * Direction words of a clock hour, so the words and the hour never
 * disagree: 12 high, 1–2 high-right, 3 right, 4–5 low-right, 6 low, 7–8
 * low-left, 9 left, 10–11 high-left. No direction for a zero offset.
 */
function directionOfClock(
  distance: number,
  clock: number
): { vertical: Vertical; horizontal: Horizontal } {
  if (distance === 0) return { vertical: null, horizontal: null };
  const vertical: Vertical =
    clock === 3 || clock === 9
      ? null
      : clock >= 4 && clock <= 8
        ? 'low'
        : 'high';
  const horizontal: Horizontal =
    clock === 12 || clock === 6 ? null : clock < 6 ? 'right' : 'left';
  return { vertical, horizontal };
}
