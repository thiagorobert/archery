import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  computeTargetFrame,
  pxPerUserUnit,
  VISIBLE_FRAME,
} from './targetFrame';

function assertFrameClose(
  actual: { x: number; y: number; width: number; height: number },
  expected: { x: number; y: number; width: number; height: number }
) {
  for (const key of ['x', 'y', 'width', 'height'] as const) {
    assert.ok(
      Math.abs(actual[key] - expected[key]) < 1e-9,
      `${key}: ${actual[key]} != ${expected[key]}`
    );
  }
}

const base = { width: 800, height: 800, expansionFactor: 1.8, arrowMargin: 20 };
// User-space centre of the 1440x1440 expanded square.
const C = 720;

test('frames the face plus the visible margin when no arrow is far out', () => {
  const frame = computeTargetFrame({
    ...base,
    arrows: [{ x: C, y: C }],
  });
  assertFrameClose(frame, {
    x: C - 440,
    y: C - 440,
    width: 800 * VISIBLE_FRAME,
    height: 800 * VISIBLE_FRAME,
  });
});

test('grows each axis to keep a far miss (1.5R) in view', () => {
  // 1.5R right of centre (R = 400) and 1.3R above it.
  const frame = computeTargetFrame({
    ...base,
    arrows: [
      { x: C + 600, y: C },
      { x: C, y: C - 520 },
    ],
  });
  assert.equal(frame.width, 2 * (600 + 20));
  assert.equal(frame.height, 2 * (520 + 20));
  assert.equal(frame.x, C - 620);
  assert.equal(frame.y, C - 540);
});

test('never frames beyond the clickable user-space square', () => {
  const frame = computeTargetFrame({
    ...base,
    arrows: [{ x: 1439, y: 1 }],
  });
  assertFrameClose(frame, { x: 0, y: 0, width: 1440, height: 1440 });
});

test('px per unit follows "meet" scaling and is null before measuring', () => {
  const frame = { x: 0, y: 0, width: 880, height: 880 };
  assert.equal(pxPerUserUnit(null, frame), null);
  assert.equal(pxPerUserUnit({ width: 0, height: 400 }, frame), null);
  assert.equal(pxPerUserUnit({ width: 1000, height: 440 }, frame), 0.5);
  assert.equal(pxPerUserUnit({ width: 440, height: 1000 }, frame), 0.5);
});
