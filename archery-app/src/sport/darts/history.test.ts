/**
 * Game results in a line (recent games), the solo cricket personal best and
 * the pass-and-play player names.
 */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import type { Bed } from './board';
import { gameResult, soloBestText, soloCricketBest } from './history';
import { cleanNames, defaultName } from './players';
import type { DartArrow, DartsSession, GameConfig, Visit } from './types';

function bed(label: string): Bed {
  if (label === 'Bull') return { segment: 25, multiplier: 2 };
  if (label === 'Miss') return { segment: 0, multiplier: 0 };
  const m = /^([TD]?)(\d+)$/.exec(label)!;
  return {
    segment: Number(m[2]),
    multiplier: m[1] === 'T' ? 3 : m[1] === 'D' ? 2 : 1,
  };
}

let n = 0;
function session(game: GameConfig, ...visits: string[]): DartsSession {
  const ends: Visit[] = visits.map((v, i) => ({
    id: `e${++n}`,
    endNumber: i + 1,
    numArrows: 0,
    endTotal: 0,
    arrows: v.split(' ').map((label) => {
      const b = bed(label);
      return {
        id: `a${++n}`,
        x: 0,
        y: 0,
        score: b.segment * b.multiplier,
        isX: false,
        isMiss: b.segment === 0,
        timestamp: n,
        dart: b,
      } as DartArrow;
    }),
  }));
  return { id: `s${++n}`, ends, game } as unknown as DartsSession;
}

const SOLO: GameConfig = { mode: 'cricket', players: ['You'] };
const CLOSE_OUT = ['T20 T19 T18', 'T17 T16 T15', 'Bull 25'];

describe('gameResult', () => {
  it('cricket: the winner and your MPR, or not finished', () => {
    const duel: GameConfig = { mode: 'cricket', players: ['You', 'Bob'] };
    const won = session(
      duel,
      CLOSE_OUT[0]!,
      'Miss Miss Miss',
      CLOSE_OUT[1]!,
      'Miss Miss Miss',
      CLOSE_OUT[2]!
    );
    assert.equal(gameResult(won), 'You won · MPR 7.88');
    assert.equal(
      gameResult(session(duel, 'Miss Miss Miss', 'T20')),
      'Not finished · MPR 0.00'
    );
    const lost = session(
      { mode: 'cricket', players: ['Ann', 'Bob'] },
      'Miss Miss Miss',
      CLOSE_OUT[0]!,
      'Miss Miss Miss',
      CLOSE_OUT[1]!,
      'Miss Miss Miss',
      CLOSE_OUT[2]!
    );
    assert.equal(gameResult(lost), 'Bob won · MPR 0.00');
  });

  it('solo cricket: darts to close out', () => {
    assert.equal(
      gameResult(session(SOLO, ...CLOSE_OUT)),
      'Closed out in 8 darts'
    );
    assert.equal(gameResult(session(SOLO, 'T20')), 'Not finished · 1 dart');
  });

  it('x01 and practice', () => {
    const x01: GameConfig = {
      mode: 'x01',
      start: 301,
      doubleIn: false,
      doubleOut: true,
    };
    assert.equal(
      gameResult(session(x01, 'T20 T20 T20')),
      'Not finished · 121 left'
    );
    assert.equal(
      gameResult(session(x01, 'T20 T20 T20', 'T20 T15 D8')),
      'Leg won in 6 darts'
    );
    assert.equal(
      gameResult(session({ mode: 'practice' }, '20 20 20')),
      '3 darts · average 60.00'
    );
  });
});

describe('soloCricketBest', () => {
  it('the fewest darts of the finished solo games, the current one left out', () => {
    const quick = session(SOLO, ...CLOSE_OUT);
    const slow = session(SOLO, 'Miss Miss Miss', ...CLOSE_OUT);
    const open = session(SOLO, 'T20');
    const duel = session(
      { mode: 'cricket', players: ['You', 'Bob'] },
      'T20 T19 T18',
      'Miss',
      'T17 T16 T15',
      'Miss',
      'Bull 25'
    );
    assert.equal(soloCricketBest([slow, open, duel]), 11);
    assert.equal(soloCricketBest([quick, slow, open]), 8);
    assert.equal(soloCricketBest([quick, slow], quick.id), 11);
    assert.equal(soloCricketBest([open]), null);
  });
});

describe('soloBestText', () => {
  it('says nothing while the best loads, then the right line', () => {
    assert.equal(soloBestText(9, undefined), null);
    assert.equal(
      soloBestText(9, null),
      'First game: your personal best is 9 darts'
    );
    assert.equal(soloBestText(8, 9), 'New personal best! (was 9 darts)');
    assert.equal(soloBestText(9, 9), 'Personal best: 9 darts');
    assert.equal(soloBestText(12, 9), 'Personal best: 9 darts');
  });
});

describe('player names', () => {
  it('trims, defaults empty names and keeps the count asked for', () => {
    assert.deepEqual(cleanNames(['  Ann ', '', 'Cy'], 2), ['Ann', 'Player 2']);
    assert.deepEqual(cleanNames([], 1), ['You']);
    assert.equal(defaultName(3), 'Player 4');
    assert.equal(cleanNames(['x'.repeat(30)], 1)[0]!.length, 20);
  });
});
