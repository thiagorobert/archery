import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import type { ArrowHit, Session } from '../types/archery';
import { adjustTotals, applyServerScore, scoreDiffers } from './serverScore';

function arrow(id: string, score: number, isX = false): ArrowHit {
  return {
    id,
    x: 0,
    y: 0,
    score: score as ArrowHit['score'],
    isX,
    isMiss: score === 0,
    timestamp: 1,
  };
}

function session(): Session {
  const ends = [
    {
      id: 'e1',
      endNumber: 1,
      numArrows: 2,
      endTotal: 19,
      arrows: [arrow('a1', 10, true), arrow('a2', 9)],
    },
    {
      id: 'e2',
      endNumber: 2,
      numArrows: 0,
      endTotal: 9,
      arrows: [arrow('a3', 9)],
    },
  ];
  return {
    id: 's1',
    startTime: 1,
    ends,
    totalScore: 28,
    arrowCount: 3,
    xCount: 1,
    tenCount: 1,
    average: 28 / 3,
    isComplete: false,
  };
}

describe('applyServerScore', () => {
  it("replaces the arrow's score and recomputes end and session totals", () => {
    // The client scored a 10-line cutter 9 (old rule or stale face); the
    // backend stored 10
    const next = applyServerScore(session(), 'a3', { score: 10, isX: false });
    assert.equal(next.ends[1].arrows[0].score, 10);
    assert.equal(next.ends[1].endTotal, 10);
    assert.equal(next.ends[0].endTotal, 19);
    assert.equal(next.totalScore, 29);
    assert.equal(next.tenCount, 2);
    assert.equal(next.xCount, 1);
    assert.equal(next.average, 29 / 3);
  });

  it('marks a miss and drops an X', () => {
    const next = applyServerScore(session(), 'a1', { score: 0, isX: false });
    assert.equal(next.ends[0].arrows[0].isMiss, true);
    assert.equal(next.xCount, 0);
    assert.equal(next.totalScore, 18);
  });

  it('returns the same session when nothing changes', () => {
    const s = session();
    assert.equal(applyServerScore(s, 'a2', { score: 9, isX: false }), s);
    assert.equal(applyServerScore(s, 'nope', { score: 1, isX: false }), s);
  });
});

describe('adjustTotals / scoreDiffers', () => {
  it('moves one arrow from 9 to an X', () => {
    const record = {
      totalScore: 28,
      arrowCount: 3,
      xCount: 1,
      tenCount: 1,
      average: 28 / 3,
    };
    assert.deepEqual(
      adjustTotals(record, { score: 9, isX: false }, { score: 10, isX: true }),
      { totalScore: 29, arrowCount: 3, xCount: 2, tenCount: 2, average: 29 / 3 }
    );
    assert.equal(
      scoreDiffers({ score: 10, isX: false }, { score: 10, isX: true }),
      true
    );
    assert.equal(
      scoreDiffers({ score: 7, isX: false }, { score: 7, isX: false }),
      false
    );
  });
});
