/**
 * Geometry for framing the practice target's SVG.
 *
 * User space is the "expanded" square (face plus miss area) the Target draws
 * in; it never changes, so click mapping and scoring are unaffected. The
 * viewBox frames only part of it, and "meet" scaling makes that part as large
 * as the box allows.
 */

// Margin framed around the face, as a fraction of the face diameter.
export const VISIBLE_FRAME = 1.1;

// On-screen sizes (CSS px) of the marks drawn on the face. They are divided by
// the rendered px-per-unit so they stay the same size however large the face is.
export const SCREEN_PX = {
  markerRadius: 6,
  markerStroke: 2,
  scoreFont: 10,
  scoreStroke: 0.5,
  ringNumberFont: 14,
  centerXFont: 12,
} as const;

export interface FrameInput {
  /** Face diameter in user units. */
  width: number;
  height: number;
  /** Size of the clickable user-space square, as a multiple of the face. */
  expansionFactor: number;
  /** User-space centres of the arrows currently drawn. */
  arrows: { x: number; y: number }[];
  /** Extra room kept around a framed arrow, in user units. */
  arrowMargin: number;
}

export interface Frame {
  x: number;
  y: number;
  width: number;
  height: number;
}

/**
 * The region to frame: the face plus VISIBLE_FRAME margin, grown on either axis
 * just enough to keep every current arrow (plus margin) in view, and never
 * beyond the clickable user-space square.
 */
export function computeTargetFrame({
  width,
  height,
  expansionFactor,
  arrows,
  arrowMargin,
}: FrameInput): Frame {
  const expandedWidth = width * expansionFactor;
  const expandedHeight = height * expansionFactor;
  const centerX = expandedWidth / 2;
  const centerY = expandedHeight / 2;

  let halfWidth = (width * VISIBLE_FRAME) / 2;
  let halfHeight = (height * VISIBLE_FRAME) / 2;
  for (const arrow of arrows) {
    halfWidth = Math.max(halfWidth, Math.abs(arrow.x - centerX) + arrowMargin);
    halfHeight = Math.max(
      halfHeight,
      Math.abs(arrow.y - centerY) + arrowMargin
    );
  }
  halfWidth = Math.min(halfWidth, expandedWidth / 2);
  halfHeight = Math.min(halfHeight, expandedHeight / 2);

  return {
    x: centerX - halfWidth,
    y: centerY - halfHeight,
    width: 2 * halfWidth,
    height: 2 * halfHeight,
  };
}

/**
 * Rendered CSS px per user unit for a frame drawn with "meet" scaling into a
 * box of the given size, or null if the box hasn't been measured yet.
 */
export function pxPerUserUnit(
  box: { width: number; height: number } | null,
  frame: Frame
): number | null {
  if (!box || box.width <= 0 || box.height <= 0) return null;
  return Math.min(box.width / frame.width, box.height / frame.height);
}
