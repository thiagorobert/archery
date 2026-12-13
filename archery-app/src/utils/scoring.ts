// Scoring utilities for archery target calculation
import type { ScoreCalculationResult, TargetSize } from '../types/archery';
import { TARGET_SPECIFICATIONS } from '../constants/targets';
import { scoreArrow } from '@shared/utils/scoring';

/**
 * Calculates the score for an arrow based on its position relative to target center.
 * An arrow whose shaft touches a line scores the higher zone.
 * @param x - X coordinate relative to target center (in cm)
 * @param y - Y coordinate relative to target center (in cm)
 * @param targetSize - Size of the target face
 * @returns Score calculation result with score, X-ring status, and ring hit
 */
export function calculateScore(
  x: number,
  y: number,
  targetSize: TargetSize
): ScoreCalculationResult {
  // Shared with both backends (line-cutting rule included), which score
  // stored arrows the same way
  const { score, isX } = scoreArrow(x, y, targetSize);
  return { score, isX, ringHit: score };
}

/**
 * Converts pixel coordinates to target coordinates (in cm)
 * @param pixelX - X coordinate in pixels from SVG origin
 * @param pixelY - Y coordinate in pixels from SVG origin
 * @param svgWidth - Width of the SVG target in pixels
 * @param svgHeight - Height of the SVG target in pixels
 * @param targetSize - Size of the target face
 * @returns Object with x, y coordinates in cm relative to target center
 */
export function pixelToTargetCoordinates(
  pixelX: number,
  pixelY: number,
  svgWidth: number,
  svgHeight: number,
  targetSize: TargetSize
): { x: number; y: number } {
  const targetSpec = TARGET_SPECIFICATIONS[targetSize];

  // Convert to center-relative coordinates (0,0 at center)
  const centerX = svgWidth / 2;
  const centerY = svgHeight / 2;

  const relativeX = pixelX - centerX;
  const relativeY = pixelY - centerY;

  // Scale to cm based on target diameter
  const pixelsPerCm = svgWidth / targetSpec.totalDiameter;

  return {
    x: relativeX / pixelsPerCm,
    y: relativeY / pixelsPerCm,
  };
}

/**
 * Converts target coordinates (in cm) to pixel coordinates
 * @param targetX - X coordinate in cm relative to target center
 * @param targetY - Y coordinate in cm relative to target center
 * @param svgWidth - Width of the SVG target in pixels
 * @param svgHeight - Height of the SVG target in pixels
 * @param targetSize - Size of the target face
 * @returns Object with x, y coordinates in pixels from SVG origin
 */
export function targetToPixelCoordinates(
  targetX: number,
  targetY: number,
  svgWidth: number,
  svgHeight: number,
  targetSize: TargetSize
): { x: number; y: number } {
  const targetSpec = TARGET_SPECIFICATIONS[targetSize];

  // Scale from cm to pixels
  const pixelsPerCm = svgWidth / targetSpec.totalDiameter;

  const pixelX = targetX * pixelsPerCm;
  const pixelY = targetY * pixelsPerCm;

  // Convert to SVG coordinates (0,0 at top-left)
  const centerX = svgWidth / 2;
  const centerY = svgHeight / 2;

  return {
    x: centerX + pixelX,
    y: centerY + pixelY,
  };
}
