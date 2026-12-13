/**
 * Cricket rules: marks, closing, scoring while an opponent is open, dead
 * targets, the bull, the win rule (closed out but behind plays on), solo,
 * turns, undo (a replay of fewer darts) and MPR.
 */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { bedLabel, type Bed } from './board';
import {
  cricketAim,
  cricketTarget,
  closedAll,
  isDead,
  markSymbol,
  mpr,
  playCricket,
} from './cricket';

function bed(label: string): Bed {
  if (label === 'Bull') return { segment: 25, multiplier: 2 };
  if (label === '25') return { segment: 25, multiplier: 1 };
  if (label === 'Miss') return { segment: 0, multiplier: 0 };
  const m = /^([TD]?)(\d+)$/.exec(label)!;
  return {
    segment: Number(m[2]),
    multiplier: m[1] === 'T' ? 3 : m[1] === 'D' ? 2 : 1,
  };
}

/** Visits as space-separated labels: "T20 19 Miss" */
function play(players: number, ...visits: string[]) {
  return playCricket(
    players,
    visits.map((v) => (v ? v.split(' ').map(bed) : []))
  );
}

/** Close every target in 7 visits' worth of darts (no scoring) */
const CLOSE_ALL = ['T20 T19 T18', 'T17 T16 T15', 'Bull 25'];

describe('cricket', () => {
  it('maps beds to targets: 15-20 and the bull, nothing else', () => {
    assert.equal(cricketTarget(bed('T20')), 20);
    assert.equal(cricketTarget(bed('15')), 15);
    assert.equal(cricketTarget(bed('25')), 25);
    assert.equal(cricketTarget(bed('Bull')), 25);
    assert.equal(cricketTarget(bed('T14')), null);
    assert.equal(cricketTarget(bed('Miss')), null);
  });

  it('counts marks: single 1, double 2, treble 3; outer bull 1, bullseye 2', () => {
    const s = play(2, '20 D19 T18');
    const p = s.players[0]!;
    assert.equal(p.marks[20], 1);
    assert.equal(p.marks[19], 2);
    assert.equal(p.marks[18], 3);
    const b = play(2, '25 Bull 14');
    assert.equal(b.players[0]!.marks[25], 3);
    assert.equal(b.visits[0]!.darts[2]!.hit, 0);
    assert.equal(b.visits[0]!.marks, 3);
  });

  it('closes on three marks and scores the extra marks while an opponent is open', () => {
    // 20 then T20: 2 marks close it, the third scores 20
    const s = play(2, '20 T20 Miss');
    assert.equal(s.players[0]!.marks[20], 3);
    assert.equal(s.players[0]!.points, 20);
    assert.deepEqual(s.visits[0]!.darts[1], {
      target: 20,
      hit: 3,
      marks: 3,
      points: 20,
    });
    // Another T20 next turn: 60
    const t = play(2, '20 T20 Miss', 'Miss Miss Miss', 'T20');
    assert.equal(t.players[0]!.points, 80);
  });

  it('a target both players closed is dead: no points, no marks', () => {
    const s = play(2, 'T20', 'T20', 'T20');
    assert.ok(isDead(s.players, 20));
    // Visit 1: the first T20 closes it; visit 3: the extra marks are dead
    assert.equal(s.players[0]!.points, 0);
    assert.equal(s.visits[2]!.darts[0]!.marks, 0);
    // Before the opponent closed it, it scored
    const before = play(2, 'T20 T20', 'T20', 'T20');
    assert.equal(before.players[0]!.points, 60);
    assert.equal(before.players[1]!.points, 0);
  });

  it('scores the bull at 25 a mark (bullseye: 50)', () => {
    const s = play(2, 'Bull 25 Bull');
    // 2 + 1 close it, the bullseye adds 2 marks: 50
    assert.equal(s.players[0]!.points, 50);
    const t = play(2, 'Bull Bull');
    // 2 marks, then 1 to close and 1 scoring: 25
    assert.equal(t.players[0]!.points, 25);
  });

  it('wins by closing everything with at least the opponents points', () => {
    const s = play(2, CLOSE_ALL[0]!, 'Miss', CLOSE_ALL[1]!, 'Miss', 'Bull 25');
    assert.equal(s.finished, true);
    assert.equal(s.winner, 0);
    // The winning dart ends the visit
    assert.equal(s.visits[4]!.over, true);
    assert.equal(s.visits[4]!.darts.length, 2);
    assert.ok(closedAll(s.players[0]!));
  });

  it('a tie on points with everything closed wins', () => {
    // Both score 60 (on 20 and on 15), then player 1 closes out level
    const s = play(
      2,
      'T20 T20 Miss',
      'T15 T15 15',
      'T19 T18 T17',
      'Miss',
      'T16 T15 Bull',
      'Miss',
      '25'
    );
    assert.equal(s.players[0]!.points, 60);
    assert.equal(s.players[1]!.points, 60);
    assert.equal(s.winner, 0);
    // Level at 0 counts too
    const zero = play(2, ...CLOSE_ALL.flatMap((v) => [v, 'Miss']));
    assert.equal(zero.winner, 0);
  });

  it('closed out but behind: play goes on until the leader closes or is caught', () => {
    // Player 2 scores 60 on 20 while player 1 has it open
    const s = play(
      2,
      'Miss',
      'T20 T20',
      'T20 T19 T18',
      'Miss',
      'T17 T16 T15',
      'Miss',
      'Bull 25 Miss'
    );
    // Player 1 closed everything but trails 0-60
    assert.ok(closedAll(s.players[0]!));
    assert.equal(s.players[1]!.points, 60);
    assert.equal(s.finished, false);
    assert.equal(s.winner, null);
    assert.equal(s.current, 1);
    // Player 1 now scores on 19 (player 2 has it open): 57 is not enough...
    const t = play(
      2,
      'Miss',
      'T20 T20',
      'T20 T19 T18',
      'Miss',
      'T17 T16 T15',
      'Miss',
      'Bull 25 Miss',
      'Miss',
      'T19'
    );
    assert.equal(t.players[0]!.points, 57);
    assert.equal(t.finished, false);
    // ...19 more makes 76 > 60: player 1 wins on that dart
    const u = play(
      2,
      'Miss',
      'T20 T20',
      'T20 T19 T18',
      'Miss',
      'T17 T16 T15',
      'Miss',
      'Bull 25 Miss',
      'Miss',
      'T19 19 Miss'
    );
    assert.equal(u.players[0]!.points, 76);
    assert.equal(u.winner, 0);
    assert.equal(u.visits[8]!.darts.length, 2);
  });

  it('the leader wins by closing out while the other is closed but behind', () => {
    const s = play(
      2,
      'T20 T20 T19',
      'T20 T19 T18',
      'T18 T17 T16',
      'T17 T16 T15',
      'T15 Miss Miss',
      'Bull 25',
      'Bull 25'
    );
    // Player 2 closed first but trailed 60-0; player 1 closes and wins
    assert.equal(s.players[0]!.points, 60);
    assert.equal(s.winner, 0);
  });

  it('turns: three darts each, in order; whose turn it is', () => {
    const s = play(3, 'Miss Miss Miss', 'Miss Miss Miss', 'Miss');
    assert.deepEqual(
      s.visits.map((v) => v.player),
      [0, 1, 2]
    );
    assert.equal(s.current, 2);
    const t = play(3, 'Miss Miss Miss', 'Miss Miss Miss', 'Miss Miss Miss');
    assert.equal(t.current, 0);
    // An empty visit after the last (undo can leave one) is the next turn's
    const u = play(2, 'Miss Miss Miss', '');
    assert.equal(u.current, 1);
    assert.equal(u.visits[1]!.player, 1);
  });

  it('undo across a turn change: the replay of fewer darts is the earlier game', () => {
    const full = play(2, '20 20 20', '19');
    assert.equal(full.current, 1);
    // Undo player 2's first dart: player 2's turn, nothing thrown
    const undo1 = play(2, '20 20 20', '');
    assert.equal(undo1.current, 1);
    assert.equal(undo1.players[1]!.marks[19], 0);
    // Undo again, across the turn change: player 1 has one dart left
    const undo2 = play(2, '20 20', '');
    assert.equal(undo2.current, 0);
    assert.equal(undo2.visits[0]!.over, false);
    assert.equal(undo2.players[0]!.marks[20], 2);
  });

  it('solo: nothing scores, closing everything wins', () => {
    const s = play(1, 'T20 T20 T19', 'T18 T17 T16', 'T15 Bull');
    assert.equal(s.players[0]!.points, 0);
    assert.equal(s.finished, false);
    // The extra T20 counted no marks
    assert.equal(s.visits[0]!.darts[1]!.marks, 0);
    const done = play(1, 'T20 T20 T19', 'T18 T17 T16', 'T15 Bull 25');
    assert.equal(done.finished, true);
    assert.equal(done.winner, 0);
    assert.equal(done.players[0]!.darts, 9);
    assert.equal(done.current, 0);
  });

  it('ignores darts after the win', () => {
    const s = play(1, 'T20 T19 T18', 'T17 T16 T15', 'Bull 25 T20', 'T20');
    assert.equal(s.finished, true);
    assert.equal(s.players[0]!.darts, 8);
    assert.equal(s.visits[3]!.over, true);
    assert.equal(s.visits[3]!.darts.length, 0);
  });

  it('MPR: marks that counted per three darts', () => {
    // 3 + 2 + 0 marks in 3 darts, then 3 in 3: 8 marks in 6 darts = 4.0
    const s = play(2, 'T20 D19 Miss', 'Miss Miss Miss', 'T18 Miss Miss');
    assert.equal(mpr(s.players[0]!), 4);
    assert.equal(mpr(s.players[1]!), 0);
    assert.equal(mpr(play(2).players[0]!), null);
    // Dead marks do not count: 3 marks in 6 darts (the opponent closed 20)
    const dead = play(2, 'T20 Miss Miss', 'T20', 'T20 Miss Miss');
    assert.equal(dead.players[0]!.marksCounted, 3);
    // Scoring marks do count: T20 + T20 (opponent open) = 6 marks
    const scoring = play(2, 'T20 T20 Miss');
    assert.equal(scoring.players[0]!.marksCounted, 6);
    assert.equal(mpr(scoring.players[0]!), 6);
  });

  it('aims at the highest target still open, then where it can score', () => {
    const s = play(2);
    assert.equal(bedLabel(cricketAim(s, 0)), 'T20');
    const t = play(2, 'T20 T19 T18', 'Miss');
    assert.equal(bedLabel(cricketAim(t, 0)), 'T17');
    assert.equal(bedLabel(cricketAim(t, 1)), 'T20');
    const bull = play(2, 'T20 T19 T18', 'Miss', 'T17 T16 T15');
    assert.equal(bedLabel(cricketAim(bull, 0)), 'Bull');
    // Player 1 closed out but trails: aim where player 2 is still open
    const behind = play(
      2,
      'Miss',
      'T20 T20 T19',
      'T20 T19 T18',
      'Miss',
      'T17 T16 T15',
      'Miss',
      'Bull 25'
    );
    assert.equal(behind.finished, false);
    assert.equal(bedLabel(cricketAim(behind, 0)), 'T18');
  });

  it('marks on the scoreboard: /, X, circled X', () => {
    assert.deepEqual([0, 1, 2, 3, 4].map(markSymbol), ['', '/', 'X', 'Ⓧ', 'Ⓧ']);
  });
});
