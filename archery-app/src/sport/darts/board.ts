/**
 * Dartboard geometry and scoring (steel tip, WDF / PDC regulation board).
 *
 * Coordinates are in cm from the board centre, x to the right and y DOWN
 * (SVG), like the archery targets. Pure functions, no DOM.
 *
 * Radii (nominal, to the wire): inner bull 6.35 mm, outer bull 15.9 mm,
 * treble 99-107 mm, double 162-170 mm, board 451 mm across. 20 segments of
 * 18 degrees, 20 at the top, clockwise: SEGMENT_ORDER.
 */

export const BOARD = {
  innerBull: 0.635,
  outerBull: 1.59,
  trebleInner: 9.9,
  trebleOuter: 10.7,
  doubleInner: 16.2,
  doubleOuter: 17.0,
  /** The whole board, number ring included (no score outside doubleOuter) */
  radius: 22.55,
} as const;

/** Segment numbers clockwise from the top */
export const SEGMENT_ORDER = [
  20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5,
] as const;

export const BULL = 25;

/** 0 = miss, 1 = single, 2 = double (inner bull: D25), 3 = treble */
export type Multiplier = 0 | 1 | 2 | 3;

/** Where a dart landed: segment 1-20, 25 (bull) or 0 (miss) */
export interface Bed {
  segment: number;
  multiplier: Multiplier;
}

interface DartScore extends Bed {
  score: number;
  isMiss: boolean;
}

const MISS: DartScore = {
  segment: 0,
  multiplier: 0,
  score: 0,
  isMiss: true,
};

function result(segment: number, multiplier: Multiplier): DartScore {
  return { segment, multiplier, score: segment * multiplier, isMiss: false };
}

/** Clockwise angle from the top, in degrees [0, 360) */
export function angleOf(x: number, y: number): number {
  const degrees = (Math.atan2(x, -y) * 180) / Math.PI;
  return (degrees + 360) % 360;
}

/**
 * Score a dart at (x, y) cm. A dart exactly on a ring wire counts for the
 * inner region of the two (bull side), like archery's calculateScore; one on
 * a segment wire counts for the next segment clockwise.
 */
export function scoreDart(x: number, y: number): DartScore {
  const r = Math.hypot(x, y);
  if (r <= BOARD.innerBull) return result(BULL, 2);
  if (r <= BOARD.outerBull) return result(BULL, 1);
  if (r > BOARD.doubleOuter) return MISS;

  const index = Math.floor(((angleOf(x, y) + 9) % 360) / 18) % 20;
  const segment = SEGMENT_ORDER[index]!;
  if (r < BOARD.trebleInner) return result(segment, 1);
  if (r <= BOARD.trebleOuter) return result(segment, 3);
  if (r < BOARD.doubleInner) return result(segment, 1);
  return result(segment, 2);
}

/** "T20", "D16", "5", "25", "Bull" (inner bull), "Miss" */
export function bedLabel(bed: Bed): string {
  if (bed.multiplier === 0 || bed.segment === 0) return 'Miss';
  if (bed.segment === BULL) return bed.multiplier === 2 ? 'Bull' : '25';
  if (bed.multiplier === 3) return `T${bed.segment}`;
  if (bed.multiplier === 2) return `D${bed.segment}`;
  return String(bed.segment);
}

/** Centre angle of a segment, degrees clockwise from the top */
export function segmentAngle(segment: number): number {
  const index = SEGMENT_ORDER.indexOf(
    segment as (typeof SEGMENT_ORDER)[number]
  );
  if (index < 0) throw new Error(`No segment ${segment}`);
  return index * 18;
}

/** Inner and outer radius of a bed (singles: the larger, outer single) */
function bedRadii(bed: Bed): [number, number] {
  if (bed.segment === BULL) {
    return bed.multiplier === 2
      ? [0, BOARD.innerBull]
      : [BOARD.innerBull, BOARD.outerBull];
  }
  if (bed.multiplier === 3) return [BOARD.trebleInner, BOARD.trebleOuter];
  if (bed.multiplier === 2) return [BOARD.doubleInner, BOARD.doubleOuter];
  return [BOARD.trebleOuter, BOARD.doubleInner];
}

function point(r: number, angle: number): { x: number; y: number } {
  const t = (angle * Math.PI) / 180;
  return { x: r * Math.sin(t), y: -r * Math.cos(t) };
}

/** The middle of a bed: where a player aims at it */
export function aimPoint(bed: Bed): { x: number; y: number } {
  if (bed.segment === BULL || bed.segment === 0) return { x: 0, y: 0 };
  const [r0, r1] = bedRadii(bed);
  return point((r0 + r1) / 2, segmentAngle(bed.segment));
}

/**
 * The point of a bed closest to (x, y): where a dart the player corrected
 * ("edit last dart") most likely landed. A dart already in the bed stays
 * put; a miss is moved just outside the double ring if it was inside it.
 */
export function projectIntoBed(
  x: number,
  y: number,
  bed: Bed
): { x: number; y: number } {
  const current = scoreDart(x, y);
  if (
    current.segment === bed.segment &&
    current.multiplier === bed.multiplier
  ) {
    return { x, y };
  }
  const r = Math.hypot(x, y);
  const angle = angleOf(x, y);
  // Stay clearly inside the wires
  const inset = 0.05;
  const clamp = (value: number, lo: number, hi: number) =>
    Math.min(Math.max(value, lo + inset), hi - inset);

  if (bed.multiplier === 0 || bed.segment === 0) {
    return point(BOARD.doubleOuter + 1, angle);
  }
  if (bed.segment === BULL) {
    const [r0, r1] =
      bed.multiplier === 2
        ? [0, BOARD.innerBull]
        : [BOARD.innerBull, BOARD.outerBull];
    return point(clamp(r, r0, r1), angle);
  }
  const centre = segmentAngle(bed.segment);
  // Signed difference to the segment centre, in [-180, 180)
  const delta = ((angle - centre + 540) % 360) - 180;
  const a = centre + Math.min(Math.max(delta, -8.5), 8.5);
  if (bed.multiplier === 1) {
    // Two single beds: the nearer one
    const inner = clamp(r, BOARD.outerBull, BOARD.trebleInner);
    const outer = clamp(r, BOARD.trebleOuter, BOARD.doubleInner);
    return point(Math.abs(inner - r) <= Math.abs(outer - r) ? inner : outer, a);
  }
  const [r0, r1] =
    bed.multiplier === 3
      ? [BOARD.trebleInner, BOARD.trebleOuter]
      : [BOARD.doubleInner, BOARD.doubleOuter];
  return point(clamp(r, r0, r1), a);
}
