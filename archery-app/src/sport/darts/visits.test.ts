/**
 * Which visit the next dart goes into, also after undo emptied one.
 */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import type { ArrowHit, End, Session } from '../../types/api';
import type { DartsSession } from './types';
import { lastDart, nextVisit } from './visits';

function end(endNumber: number, darts: number): End {
  return {
    id: `e${endNumber}`,
    endNumber,
    numArrows: darts,
    endTotal: 0,
    arrows: Array.from(
      { length: darts },
      (_, i) =>
        ({
          id: `e${endNumber}a${i}`,
          x: 0,
          y: 0,
          score: 0,
          isX: false,
          isMiss: false,
          timestamp: endNumber * 10 + i,
        }) as ArrowHit
    ),
  };
}

function session(...ends: End[]): DartsSession {
  return {
    id: 's',
    startTime: 0,
    ends,
    totalScore: 0,
    arrowCount: 0,
    xCount: 0,
    tenCount: 0,
    average: 0,
    isComplete: false,
  } as Session as DartsSession;
}

describe('visits', () => {
  it('fills the latest visit up to three darts', () => {
    assert.equal(nextVisit(null), null);
    assert.equal(nextVisit(session()), null);
    assert.equal(nextVisit(session(end(1, 0)))?.id, 'e1');
    assert.equal(nextVisit(session(end(1, 2)))?.id, 'e1');
    // Full: a new visit
    assert.equal(nextVisit(session(end(1, 3))), null);
  });

  it('reuses an empty visit after the latest one, never an earlier gap', () => {
    // Undo removed visit 2's only dart
    assert.equal(nextVisit(session(end(1, 3), end(2, 0)))?.id, 'e2');
    // ...then one more undo: visit 1 is open again
    assert.equal(nextVisit(session(end(1, 2), end(2, 0)))?.id, 'e1');
  });

  it('asks the game whether a visit is over', () => {
    // e.g. a bust after one dart ends the visit
    const over = (e: { arrows: unknown[] }) => e.arrows.length >= 1;
    assert.equal(nextVisit(session(end(1, 1)), over), null);
  });

  it('finds the latest dart across visits', () => {
    assert.equal(lastDart(session(end(1, 3), end(2, 0)))?.arrow.id, 'e1a2');
    assert.equal(lastDart(session(end(1, 0))), null);
  });
});
