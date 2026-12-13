/**
 * The photos of a session for the summary's photo strips and the full-screen
 * photo viewer (PhotoStrip.tsx, PhotoViewer.tsx), shared by archery (end
 * pictures) and darts (visit pictures).
 */

export interface GalleryPhoto {
  /** Unique within the session's photos */
  key: string;
  url: string;
  /** The image's alt text, e.g. "End 1 picture" */
  alt: string;
  /** Shown with the full-size image, e.g. "End 1 · 30 points" */
  caption: string;
  /** Natural size in pixels, when known: the thumbnail keeps its shape while it loads */
  width?: number;
  height?: number;
}

/** One end (archery) or visit (darts) and its photos */
interface PhotoGroup {
  photos: GalleryPhoto[];
}

/** All the session's photos in order: end by end (or visit by visit) */
export function galleryOf(groups: readonly PhotoGroup[]): GalleryPhoto[] {
  return groups.flatMap((group) => group.photos);
}

/** Index of a photo in the gallery, or null */
export function indexOfPhoto(
  gallery: readonly GalleryPhoto[],
  key: string
): number | null {
  const index = gallery.findIndex((photo) => photo.key === key);
  return index < 0 ? null : index;
}

/**
 * The photo `step` places from `index`, staying within the gallery (no
 * wrapping: the counter reads "1 / 3" ... "3 / 3")
 */
export function stepIndex(index: number, step: number, length: number): number {
  if (length <= 0) return 0;
  return Math.min(length - 1, Math.max(0, index + step));
}

/** "2 / 3" */
export function counterText(index: number, length: number): string {
  return `${index + 1} / ${length}`;
}

/** Shortest swipe that counts, in CSS pixels */
export const SWIPE_MIN_PX = 50;

type SwipeAction = 'next' | 'previous' | 'close' | null;

/**
 * What a swipe (finger moved dx, dy between down and up) does in the viewer:
 * left shows the next photo, right the previous one, down closes it. Mostly
 * one direction: a diagonal drag does nothing.
 */
export function swipeAction(dx: number, dy: number): SwipeAction {
  const ax = Math.abs(dx);
  const ay = Math.abs(dy);
  if (ax >= SWIPE_MIN_PX && ax > 2 * ay) return dx < 0 ? 'next' : 'previous';
  if (dy >= 2 * SWIPE_MIN_PX && dy > 2 * ax) return 'close';
  return null;
}

/**
 * Focus trap: the element Tab (or Shift+Tab) moves to from `current` among
 * `count` focusable elements, cycling round. -1 (focus outside them) goes
 * to the first (last with Shift).
 */
export function trapFocusIndex(
  current: number,
  count: number,
  backwards: boolean
): number {
  if (count <= 0) return -1;
  if (current < 0) return backwards ? count - 1 : 0;
  return (current + (backwards ? count - 1 : 1)) % count;
}

/**
 * Width / height of a photo, when known and sane: the thumbnail's
 * aspect-ratio before the image loads
 */
export function aspectRatioOf(photo: GalleryPhoto): number | null {
  const { width, height } = photo;
  if (!width || !height || width <= 0 || height <= 0) return null;
  return width / height;
}
