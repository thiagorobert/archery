/**
 * Arrow scoring from impact coordinates, shared by the frontend, the backend
 * and the in-browser local backend so all three score an arrow the same way.
 *
 * World Archery faces (Book 2, target faces): ten scoring zones of equal
 * width (diameter / 20) and an inner X ring (2 cm on the 40 cm face, 4 cm on
 * the 80 cm face, 6.1 cm on the 122 cm face).
 */

import type { ArrowHit, TargetSize } from '../types/archery.js';

/**
 * Arrow shaft diameter used for the line-cutting rule, in centimetres.
 *
 * WA rules let shafts be up to 9.3 mm thick; target shafts are typically
 * about 5–5.5 mm outdoors (slim carbon) and anything up to 9.3 mm indoors.
 * The app does not know the archer's shaft, so it uses 5 mm: at the slim
 * end of real target shafts, it never awards a line cutter that a legal
 * shaft of that size would not, while still crediting the common
 * "touching the line" cases. A tap's own precision (a few mm on a phone) is
 * coarser than the difference between shafts anyway.
 *
 * Open question: make this a per-bow/profile setting.
 */
export const ARROW_DIAMETER_CM = 0.5;

/** Diameter of the X (inner 10) ring per face, in centimetres */
const X_RING_DIAMETER_CM: Record<TargetSize, number> = {
  '40cm': 2,
  '80cm': 4,
  '122cm': 6.1,
};

/** Diameter of each face, in centimetres */
export const FACE_DIAMETER_CM: Record<TargetSize, number> = {
  '40cm': 40,
  '80cm': 80,
  '122cm': 122,
};

export interface ArrowScore {
  score: ArrowHit['score'];
  isX: boolean;
  isMiss: boolean;
}

/**
 * Score an arrow from its centre's coordinates (cm from the face centre).
 *
 * Line-cutting rule (WA Book 2, "scoring"): if the shaft touches the line
 * between two zones, the arrow scores the higher value. The shaft edge is
 * `arrowDiameterCm / 2` closer to the centre than the arrow's centre, so the
 * ring lookup and the X check use that distance. An arrow whose shaft still
 * touches the outer line of the 1 ring scores 1; only one entirely outside
 * the face is a miss.
 *
 * TODO(inner-10): WA compound divisions score only the inner 10 (the X ring)
 * as 10 on the 40 cm face indoors, and possibly outdoors on the 80 cm 6-ring
 * face. The current rulebook text could not be verified, so compound is
 * scored like every other bow for now.
 */
export function scoreArrow(
  x: number,
  y: number,
  targetSize: TargetSize,
  arrowDiameterCm: number = ARROW_DIAMETER_CM
): ArrowScore {
  const faceDiameter = FACE_DIAMETER_CM[targetSize] ?? 40;
  const ringWidth = faceDiameter / 20;
  const shaftEdge = Math.max(0, Math.sqrt(x * x + y * y) - arrowDiameterCm / 2);

  if (shaftEdge > faceDiameter / 2) {
    return { score: 0, isX: false, isMiss: true };
  }
  // Ring k (1..10) spans (10 - k) to (11 - k) ring widths from the centre;
  // a shaft exactly on a line belongs to the inner (higher) zone
  const ring = Math.min(10, 10 - Math.ceil(shaftEdge / ringWidth) + 1);
  const score = Math.max(1, ring) as ArrowHit['score'];
  const isX =
    score === 10 && shaftEdge <= (X_RING_DIAMETER_CM[targetSize] ?? 2) / 2;
  return { score, isX, isMiss: false };
}

/**
 * Whether an arrow counts as an X: an X is always a 10. Every count of Xs
 * (summary, histogram) uses this, so a stored row with isX on another score
 * (written before the backends scored arrows themselves) is counted the
 * same way everywhere.
 */
export function isXArrow(arrow: Pick<ArrowHit, 'isX' | 'score'>): boolean {
  return arrow.isX && arrow.score === 10;
}

/**
 * Which face an uploaded arrow is scored on, and which face its end ends up
 * with, in both backends.
 *
 * The client scores an arrow on the face it shows when the arrow is shot,
 * and sends that face with the arrow. The end's face on the server can be
 * stale: a face change made offline (or still in flight) has not reached
 * it. So:
 * - the arrow is scored on the face it was shot on (the one the archer saw);
 *   requests without a face (older clients) are scored on the end's face;
 * - if the end has no arrows yet, the end takes the arrow's face, so a lost
 *   face change cannot leave the end labelled with the wrong face. Once an
 *   end has arrows its face is only changed explicitly (updateEnd).
 */
export function resolveArrowFace(
  endFace: TargetSize,
  arrowFace: TargetSize | undefined,
  endHasArrows: boolean
): { scoringFace: TargetSize; endFace: TargetSize } {
  const scoringFace = arrowFace ?? endFace;
  return {
    scoringFace,
    endFace: endHasArrows ? endFace : scoringFace,
  };
}

/**
 * A point (cm from the centre) where an arrow scores `score` on the face:
 * the middle of that zone, or the centre for an X, or well off the face for
 * a miss (0). Used to build arrows with a known score (tests, fixtures).
 */
export function pointForScore(
  score: number,
  targetSize: TargetSize,
  isX = false
): { x: number; y: number } {
  const faceDiameter = FACE_DIAMETER_CM[targetSize] ?? 40;
  const ringWidth = faceDiameter / 20;
  const radius = ARROW_DIAMETER_CM / 2;
  if (score <= 0) return { x: faceDiameter / 2 + 5, y: 0 };
  if (score >= 10) {
    if (isX) return { x: 0, y: 0 };
    const xRadius = (X_RING_DIAMETER_CM[targetSize] ?? 2) / 2;
    return { x: (xRadius + ringWidth) / 2 + radius, y: 0 };
  }
  return { x: (10 - score + 0.5) * ringWidth + radius, y: 0 };
}
