/**
 * The game view over stored sessions: practice visits, x01 replay with
 * busts and checkouts, hints and inferred aims, after undo too.
 */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { bedLabel, type Bed } from './board';
import { gameName, gameView } from './game';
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
function session(game: GameConfig | undefined, ...visits: string[][]) {
  const ends: Visit[] = visits.map((darts, i) => ({
    id: `e${i + 1}`,
    endNumber: i + 1,
    numArrows: darts.length,
    endTotal: 0,
    arrows: darts.map((label) => {
      const b = bed(label);
      return {
        id: `a${++n}`,
        x: 0,
        y: 0,
        score: b.segment * b.multiplier,
        isX: false,
        isMiss: false,
        timestamp: n,
        dart: { ...b },
      } as DartArrow;
    }),
  }));
  return { id: 's', ends, game } as unknown as DartsSession;
}

const X501: GameConfig = {
  mode: 'x01',
  start: 501,
  doubleIn: false,
  doubleOut: true,
};

describe('gameView', () => {
  it('free practice: visits of three, scored as thrown', () => {
    const view = gameView(
      session({ mode: 'practice' }, ['T20', 'T20', '5'], ['1'])
    );
    assert.deepEqual(view.outcomes.get('e1'), { scored: 125 });
    assert.equal(view.next?.id, 'e2');
    assert.equal(view.dartsLeft, 2);
    assert.equal(view.x01, null);
    // Sessions from before games existed are practice
    assert.equal(gameView(session(undefined, ['5'])).config.mode, 'practice');
  });

  it('x01: remaining, outcomes, the hint and the aim', () => {
    const view = gameView(
      session(X501, ['T20', 'T20', 'T20'], ['T20', 'T20', 'T20'], ['T19'])
    );
    assert.equal(view.x01!.remaining, 501 - 360 - 57);
    assert.deepEqual(view.outcomes.get('e2'), {
      scored: 180,
      remainingBefore: 321,
      remainingAfter: 141,
      bust: false,
      checkout: false,
    });
    // 84 with two darts: T20 + D12
    assert.deepEqual(view.x01!.checkout!.map(bedLabel), ['T20', 'D12']);
    assert.equal(bedLabel(view.x01!.aim), 'T20');
    assert.equal(view.dartsLeft, 2);
  });

  it('x01: a bust ends the visit early; the next dart starts a new one', () => {
    // 501 - 3 x 180 is not possible; 301: 121 left, then T20 D20 T20 busts
    const game: GameConfig = { ...X501, start: 301 } as GameConfig;
    const view = gameView(
      session(game, ['T20', 'T20', 'T20'], ['T20', 'D20', 'T20'])
    );
    assert.equal(view.outcomes.get('e2')!.bust, true);
    assert.equal(view.next, null);
    assert.equal(view.dartsLeft, 3);
    assert.equal(view.x01!.remaining, 121);

    // Bust on the first dart: visit over after one dart
    const early = gameView(
      session(game, ['T20', 'T20', 'T20'], ['T20', 'D20', '1'], ['T20'])
    );
    assert.equal(early.outcomes.get('e3')!.bust, true);
    assert.equal(early.isOver(early.next ?? ({ id: 'e3' } as Visit)), true);
    assert.equal(early.next, null);
  });

  it('x01: a checkout wins the leg', () => {
    const game: GameConfig = { ...X501, start: 301 } as GameConfig;
    const view = gameView(
      session(game, ['T20', 'T20', 'T20'], ['T20', 'T19'], ['D2'])
    );
    assert.equal(view.finished, true);
    assert.equal(view.outcomes.get('e3')!.checkout, true);
    assert.equal(view.x01!.remaining, 0);
  });

  it('names games', () => {
    assert.equal(gameName({ mode: 'practice' }), 'Free practice');
    assert.equal(gameName(X501), '501');
    assert.equal(
      gameName({ mode: 'x01', start: 301, doubleIn: true, doubleOut: true }),
      '301 double-in'
    );
  });
  it("cricket: turns, each visit's player, marks and points, and the aim", () => {
    const game: GameConfig = { mode: 'cricket', players: ['You', 'Bob'] };
    const view = gameView(session(game, ['T20', '20', 'Miss'], ['T19', 'T19']));
    assert.deepEqual(view.outcomes.get(view.next!.id), {
      player: 1,
      scored: 57,
      marks: 6,
    });
    assert.equal(view.x01, null);
    assert.equal(view.cricket?.current, 1);
    assert.equal(view.dartsLeft, 1);
    // Bob has 19 closed and 20 open: aims at T20
    assert.equal(bedLabel(view.cricket!.aim), 'T20');
    assert.equal(view.finished, false);
    assert.equal(gameName(game), 'Cricket');
    // After Bob's third dart, your turn again in a new visit
    const after = gameView(
      session(game, ['T20', '20', 'Miss'], ['T19', 'T19', 'Miss'])
    );
    assert.equal(after.next, null);
    assert.equal(after.cricket?.current, 0);
    assert.equal(bedLabel(after.cricket!.aim), 'T19');
  });

  it("cricket: an empty visit mid-game takes nobody's turn", () => {
    const game: GameConfig = { mode: 'cricket', players: ['You', 'Bob'] };
    // A failed save left an empty visit (e2) before Bob's first dart (e3)
    const view = gameView(session(game, ['T20', 'T20', 'T20'], [], ['T19']));
    assert.equal(view.outcomes.get('e1')?.player, 0);
    assert.equal(view.outcomes.get('e3')?.player, 1);
    assert.equal(view.outcomes.has('e2'), false);
    // Still Bob's visit, two darts left, in the second turn of round 1
    assert.equal(view.cricket!.current, 1);
    assert.equal(view.next?.id, 'e3');
    assert.equal(view.dartsLeft, 2);
    assert.equal(view.cricket!.turn, 1);
    // The 19 marks are Bob's
    assert.equal(view.cricket!.state.players[1]!.marks[19], 3);
    assert.equal(view.cricket!.state.players[0]!.marks[19], 0);
    assert.equal(view.cricket!.state.players[0]!.darts, 3);

    // An empty visit after the last thrown one is the next visit, and the
    // next player's
    const after = gameView(
      session(game, ['T20', 'T20', 'T20'], ['T19', 'T19', 'T19'], [])
    );
    assert.equal(after.next?.id, 'e3');
    assert.equal(after.cricket!.current, 0);
    assert.equal(after.cricket!.turn, 2);
    assert.deepEqual(after.outcomes.get('e3'), {
      player: 0,
      scored: 0,
      marks: 0,
    });
  });

  it("cricket: an aim key per visit and suggestion (a chosen aim's scope)", () => {
    const game: GameConfig = { mode: 'cricket', players: ['You', 'Bob'] };
    const key = (...visits: string[][]) =>
      gameView(session(game, ...visits)).cricket!.aimKey;
    // The same visit and suggestion: the same key
    assert.equal(key(['T19']), key(['T19', 'Miss']));
    // The suggestion changes (20 closed): a new key
    assert.notEqual(key(['Miss']), key(['T20']));
    // Play passes: a new key, even with the same suggestion (T20)
    assert.notEqual(key(['Miss', 'Miss']), key(['Miss', 'Miss', 'Miss']));
  });

  it('cricket: a won game is finished', () => {
    const solo: GameConfig = { mode: 'cricket', players: ['You'] };
    const view = gameView(
      session(
        solo,
        ['T20', 'T19', 'T18'],
        ['T17', 'T16', 'T15'],
        ['Bull', '25']
      )
    );
    assert.equal(view.finished, true);
    assert.equal(view.cricket?.state.winner, 0);
    assert.equal(view.outcomes.get(view.next?.id ?? 'e3')?.marks, 3);
  });
});
