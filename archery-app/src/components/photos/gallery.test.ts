import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  SWIPE_MIN_PX,
  aspectRatioOf,
  counterText,
  galleryOf,
  indexOfPhoto,
  stepIndex,
  swipeAction,
  trapFocusIndex,
  type GalleryPhoto,
} from './gallery';

const photo = (key: string, extra: Partial<GalleryPhoto> = {}) => ({
  key,
  url: `blob:${key}`,
  alt: `${key} picture`,
  caption: key,
  ...extra,
});

describe('galleryOf', () => {
  it('lists the photos end by end, skipping ends without any', () => {
    const gallery = galleryOf([
      { photos: [photo('e1a'), photo('e1b')] },
      { photos: [] },
      { photos: [photo('e3')] },
    ]);
    assert.deepEqual(
      gallery.map((p) => p.key),
      ['e1a', 'e1b', 'e3']
    );
    assert.equal(indexOfPhoto(gallery, 'e3'), 2);
    assert.equal(indexOfPhoto(gallery, 'nope'), null);
  });
});

describe('stepIndex', () => {
  it('moves within the gallery without wrapping', () => {
    assert.equal(stepIndex(0, 1, 3), 1);
    assert.equal(stepIndex(2, 1, 3), 2);
    assert.equal(stepIndex(0, -1, 3), 0);
    assert.equal(stepIndex(1, -1, 3), 0);
    assert.equal(stepIndex(0, 1, 0), 0);
  });

  it('counts from one', () => {
    assert.equal(counterText(0, 3), '1 / 3');
    assert.equal(counterText(2, 3), '3 / 3');
  });
});

describe('swipeAction', () => {
  it('left is next, right is previous, down closes', () => {
    assert.equal(swipeAction(-SWIPE_MIN_PX, 0), 'next');
    assert.equal(swipeAction(SWIPE_MIN_PX + 20, 10), 'previous');
    assert.equal(swipeAction(5, 2 * SWIPE_MIN_PX), 'close');
  });

  it('ignores short, diagonal and upward drags', () => {
    assert.equal(swipeAction(SWIPE_MIN_PX - 1, 0), null);
    assert.equal(swipeAction(80, 60), null);
    assert.equal(swipeAction(0, -200), null);
    assert.equal(swipeAction(0, SWIPE_MIN_PX), null);
  });
});

describe('trapFocusIndex', () => {
  it('cycles round in both directions', () => {
    assert.equal(trapFocusIndex(0, 3, false), 1);
    assert.equal(trapFocusIndex(2, 3, false), 0);
    assert.equal(trapFocusIndex(0, 3, true), 2);
    assert.equal(trapFocusIndex(1, 3, true), 0);
  });

  it('brings focus from outside to the first (or last) element', () => {
    assert.equal(trapFocusIndex(-1, 3, false), 0);
    assert.equal(trapFocusIndex(-1, 3, true), 2);
    assert.equal(trapFocusIndex(-1, 0, false), -1);
  });
});

describe('aspectRatioOf', () => {
  it('is width / height when both are known', () => {
    assert.equal(aspectRatioOf(photo('a', { width: 640, height: 480 })), 4 / 3);
    assert.equal(aspectRatioOf(photo('a')), null);
    assert.equal(aspectRatioOf(photo('a', { width: 640, height: 0 })), null);
  });
});
