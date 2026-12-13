/**
 * x01 rules: subtracting visits, busts (below zero, 1, zero without a
 * double), checkouts on doubles and the bull, double-in, undo by replay.
 */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import type { Bed } from './board';
import { isOneDartFinish, playX01, type X01Config } from './x01';
import { checkoutRoute, suggestedAim } from './checkout';
import { bedLabel } from './board';

/** "T20" -> bed */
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

const visits = (...v: string[][]) => v.map((darts) => darts.map(bed));

const X501: X01Config = { start: 501, doubleIn: false, doubleOut: true };
const X301: X01Config = { start: 301, doubleIn: false, doubleOut: true };

describe('x01', () => {
  it('subtracts each visit', () => {
    const state = playX01(
      X501,
      visits(['T20', 'T20', 'T20'], ['20', '5', '1'])
    );
    assert.equal(state.remaining, 501 - 180 - 26);
    assert.deepEqual(
      state.visits.map((v) => [v.remainingBefore, v.scored, v.remainingAfter]),
      [
        [501, 180, 321],
        [321, 26, 295],
      ]
    );
    assert.equal(state.visits[0]!.over, true);
    assert.equal(state.finished, false);
  });

  it('keeps a visit open until three darts', () => {
    const state = playX01(X501, visits(['T20', '1']));
    assert.equal(state.visits[0]!.over, false);
    assert.equal(state.remaining, 440);
    assert.deepEqual(state.visits[0]!.remainingBeforeDart, [501, 441]);
  });

  it('busts below zero: the visit scores nothing and ends at once', () => {
    // 301 - 180 = 121; then 61, 21, and T20 goes below zero
    const state = playX01(
      X301,
      visits(['T20', 'T20', 'T20'], ['T20', 'D20', 'T20'], ['T20'])
    );
    assert.equal(state.visits[1]!.bust, true);
    assert.equal(state.visits[1]!.over, true);
    assert.equal(state.visits[1]!.scored, 0);
    assert.equal(state.visits[1]!.remainingAfter, 121);
    assert.equal(state.visits[2]!.remainingBefore, 121);
    assert.equal(state.remaining, 61);
  });

  it('busts on exactly 1 and on zero without a double', () => {
    let state = playX01(
      { start: 301, doubleIn: false, doubleOut: true },
      visits(['T20', 'T20', 'T20'], ['T20', 'T20'])
    );
    // 121 - 120 = 1: bust after the 2nd dart, the visit is over
    assert.deepEqual(state.visits[1]!.bust, true);
    assert.equal(state.visits[1]!.over, true);
    assert.equal(state.remaining, 121);

    state = playX01(X301, visits(['T20', 'T20', 'T20'], ['T20', 'T20', '1']));
    assert.equal(state.visits[1]!.bust, true);
    assert.equal(state.remaining, 121);
  });

  it('busts on the first dart and ignores the rest of the visit', () => {
    // 301: 121, then 20 left; T20 busts at once
    const state = playX01(
      X301,
      visits(['T20', 'T20', 'T20'], ['T20', 'D20', '1'], ['T20', 'D10', 'D10'])
    );
    assert.equal(state.visits[2]!.bust, true);
    assert.deepEqual(state.visits[2]!.remainingBeforeDart, [20]);
    assert.equal(state.remaining, 20);
    assert.equal(state.finished, false);
  });

  it('checks out on a double, including the bull, mid-visit', () => {
    // 301: 121, then 4 left, then D2 with the first dart of the visit
    let state = playX01(
      X301,
      visits(['T20', 'T20', 'T20'], ['T20', 'T19'], ['D2'])
    );
    assert.equal(state.visits[1]!.over, false);
    assert.equal(state.finished, true);
    assert.equal(state.remaining, 0);
    assert.equal(state.visits[2]!.checkout, true);
    assert.equal(state.visits[2]!.over, true);
    assert.equal(state.visits[2]!.scored, 4);
    assert.deepEqual(state.visits[2]!.remainingBeforeDart, [4]);

    // 121 -> T17 (70) 20 (50) Bull
    state = playX01(X301, visits(['T20', 'T20', 'T20'], ['T17', '20', 'Bull']));
    assert.equal(state.finished, true);
    assert.equal(state.visits[1]!.checkout, true);
  });

  it('ignores darts after the leg is won', () => {
    const state = playX01(
      X301,
      visits(['T20', 'T20', 'T20'], ['T20', 'T19'], ['D2'], ['T20'])
    );
    assert.equal(state.remaining, 0);
    assert.equal(state.visits[3]!.scored, 0);
    assert.equal(state.visits[3]!.over, true);
  });

  it('without double-out any exact zero wins', () => {
    const state = playX01(
      { start: 301, doubleIn: false, doubleOut: false },
      visits(['T20', 'T20', 'T20'], ['T20', 'T20', '1'])
    );
    assert.equal(state.finished, true);
  });

  it('double-in: nothing counts before the first double, which counts', () => {
    const config: X01Config = { start: 301, doubleIn: true, doubleOut: true };
    let state = playX01(config, visits(['T20', '20', 'D10']));
    assert.equal(state.visits[0]!.scored, 20);
    assert.equal(state.remaining, 281);
    assert.deepEqual(state.visits[0]!.openBeforeDart, [false, false, false]);
    assert.equal(state.opened, true);

    state = playX01(config, visits(['Bull', 'T20', '5']));
    assert.equal(state.visits[0]!.scored, 115);

    state = playX01(config, visits(['T20', 'T20', 'T20'], ['D1']));
    assert.equal(state.remaining, 299);
  });

  it('undo is a replay without the last dart', () => {
    const leg = visits(['T20', 'T20', 'T20'], ['T20', 'D20', 'T20']);
    const before = playX01(X301, leg);
    assert.equal(before.visits[1]!.bust, true);
    leg[1]!.pop();
    const after = playX01(X301, leg);
    assert.equal(after.visits[1]!.bust, false);
    assert.equal(after.visits[1]!.over, false);
    assert.equal(after.remaining, 21);
  });

  it('knows the one-dart finishes', () => {
    const finishes = Array.from({ length: 171 }, (_, i) => i).filter(
      isOneDartFinish
    );
    assert.deepEqual(finishes, [
      ...Array.from({ length: 20 }, (_, i) => 2 * (i + 1)),
      50,
    ]);
  });
});

describe('checkouts', () => {
  const route = (r: number, darts = 3) =>
    checkoutRoute(r, darts)?.map(bedLabel).join(' ') ?? null;

  it('suggests the classic finishes', () => {
    assert.equal(route(170), 'T20 T20 Bull');
    assert.equal(route(167), 'T20 T19 Bull');
    assert.equal(route(100), 'T20 D20');
    assert.equal(route(60), '20 D20');
    assert.equal(route(50), 'Bull');
    assert.equal(route(40), 'D20');
    assert.equal(route(32), 'D16');
    assert.equal(route(2), 'D1');
    assert.equal(route(3), '1 D1');
  });

  it('has no checkout for bogey numbers, 1, and over 170', () => {
    for (const r of [169, 168, 166, 165, 163, 162, 159, 1, 0, 171, 501]) {
      assert.equal(route(r), null, String(r));
    }
  });

  it('finds a valid route for every finish from 2 to 170, fewest darts first', () => {
    const bogeys = new Set([169, 168, 166, 165, 163, 162, 159]);
    for (let r = 2; r <= 170; r++) {
      for (const darts of [1, 2, 3]) {
        const beds = checkoutRoute(r, darts);
        if (!beds) continue;
        assert.ok(beds.length <= darts, `${r} in ${darts}`);
        // It finishes exactly, on a double, through the x01 rules
        const state = playX01(
          { start: r as 301, doubleIn: false, doubleOut: true },
          [beds]
        );
        assert.equal(state.finished, true, `${r}: ${route(r, darts)}`);
      }
      assert.equal(checkoutRoute(r, 3) !== null, !bogeys.has(r), String(r));
      // Fewest darts: a one-dart finish is suggested as one dart
      if (isOneDartFinish(r)) assert.equal(checkoutRoute(r, 3)!.length, 1);
    }
    // With fewer darts left the route must fit
    assert.equal(route(100, 1), null);
    assert.equal(route(100, 2), 'T20 D20');
    assert.equal(route(170, 2), null);
  });

  it('suggests where to aim', () => {
    const label = (r: number, darts: number, opened = true) =>
      bedLabel(suggestedAim(r, darts, opened));
    assert.equal(label(501, 3), 'T20');
    assert.equal(label(170, 3), 'T20');
    assert.equal(label(40, 1), 'D20');
    assert.equal(label(100, 2), 'T20');
    assert.equal(label(32, 3), 'D16');
    // 41 with one dart: no finish, set up a double
    assert.equal(bedLabel(suggestedAim(41, 1, true)).startsWith('D'), false);
    assert.equal(label(301, 3, false), 'D20');
  });
});
