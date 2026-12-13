import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { calculateScore } from './scoring';

describe('calculateScore', () => {
  it('scores a line cutter in the higher zone, like the backends', () => {
    // 40 cm face: the 10 line is 2 cm from the centre; a 5 mm shaft centred
    // 0.1 cm outside it still touches it
    assert.deepEqual(calculateScore(2.1, 0, '40cm'), {
      score: 10,
      isX: false,
      ringHit: 10,
    });
    assert.equal(calculateScore(2.5, 0, '40cm').score, 9);
  });

  it('touching the outer line scores 1; clear of it is a miss', () => {
    assert.equal(calculateScore(0, 20.2, '40cm').score, 1);
    assert.equal(calculateScore(0, 20.3, '40cm').score, 0);
  });

  it('keeps the X for a shaft touching the X line', () => {
    assert.equal(calculateScore(1.2, 0, '40cm').isX, true);
    assert.equal(calculateScore(0, 0, '122cm').isX, true);
  });
});
