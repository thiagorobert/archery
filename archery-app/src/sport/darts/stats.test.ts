/**
 * Darts stats: averages (busts count as thrown), first 9, checkout %
 * (darts at double), hit rates, ton bands, grouping and bias around the aim.
 */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { aimPoint, type Bed } from './board';
import { assessDartsGrouping, describeBias, dartsStats } from './stats';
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
/** A dart: "hit" or "hit@aim", landing in the middle of the hit bed */
function dart(spec: string): DartArrow {
  const [hit, aim] = spec.split('@') as [string, string | undefined];
  const b = bed(hit);
  const p = b.segment === 0 ? { x: 0, y: -20 } : aimPoint(b);
  return {
    id: `a${++n}`,
    x: p.x,
    y: p.y,
    score: b.segment * b.multiplier,
    isX: false,
    isMiss: b.segment === 0,
    timestamp: n,
    dart: { ...b, aim: aim ? bed(aim) : null },
  } as DartArrow;
}

function session(game: GameConfig, ...visits: string[][]): DartsSession {
  const ends: Visit[] = visits.map((darts, i) => ({
    id: `e${++n}`,
    endNumber: i + 1,
    numArrows: darts.length,
    endTotal: 0,
    arrows: darts.map(dart),
  }));
  return { id: `s${++n}`, ends, game } as unknown as DartsSession;
}

const X301: GameConfig = {
  mode: 'x01',
  start: 301,
  doubleIn: false,
  doubleOut: true,
};
const PRACTICE: GameConfig = { mode: 'practice' };

describe('dartsStats', () => {
  it('is empty without darts', () => {
    const stats = dartsStats([session(PRACTICE)]);
    assert.equal(stats.sessions, 0);
    assert.equal(stats.threeDartAverage, null);
    assert.equal(stats.checkoutPercent, null);
    assert.deepEqual(stats.grouping, []);
  });

  it('3-dart average: busted darts count as thrown and score 0', () => {
    // 301: 180 (121), bust T20 T20 (2 darts, 0), T20 T15 D8 (121): leg won
    const leg = session(
      X301,
      ['T20', 'T20', 'T20'],
      ['T20', 'T20'],
      ['T20', 'T15', 'D8']
    );
    const stats = dartsStats([leg]);
    assert.equal(stats.darts, 8);
    assert.equal(stats.points, 301);
    assert.equal(stats.threeDartAverage, (301 / 8) * 3);
    // First 9 = the first three visits = the whole leg here
    assert.equal(stats.firstNineAverage, (301 / 8) * 3);
    assert.equal(stats.legsWon, 1);
    assert.equal(stats.highestCheckout, 121);
    assert.deepEqual(stats.visits, { count: 3, ton80: 1, ton40: 0, ton: 1 });
  });

  it('first 9 uses only the first three visits of each leg', () => {
    const leg = session(
      { ...X301, start: 501 } as GameConfig,
      ['T20', 'T20', 'T20'],
      ['T20', 'T20', 'T20'],
      ['20', '20', '20'],
      ['1', '1', '1']
    );
    const stats = dartsStats([leg]);
    assert.equal(stats.firstNineAverage, ((180 + 180 + 60) / 9) * 3);
    assert.equal(stats.threeDartAverage, ((180 + 180 + 60 + 3) / 12) * 3);
    // Practice sessions have no first 9
    assert.equal(
      dartsStats([session(PRACTICE, ['T20', 'T20', 'T20'])]).firstNineAverage,
      null
    );
  });

  it('checkout %: legs won per dart thrown on a one-dart finish', () => {
    // 301: 180 (121); T20 T15 (16 left) then D8 misses twice (single 8 = 8
    // left, still a finish) ... : 121 -> T20 (61) -> T15 (16) -> 8 (8);
    // then D4 (checkout)
    const leg = session(
      X301,
      ['T20', 'T20', 'T20'],
      ['T20', 'T15', '8'],
      ['D4']
    );
    const stats = dartsStats([leg]);
    // On a finish before: '8' (16 left) and 'D4' (8 left)
    assert.equal(stats.dartsAtDouble, 2);
    assert.equal(stats.legsWon, 1);
    assert.equal(stats.checkoutPercent, 0.5);
  });

  it('counts no darts at double before opening a double-in leg, or in practice', () => {
    const din = session({ ...X301, doubleIn: true } as GameConfig, [
      'D20',
      'Miss',
      'Miss',
    ]);
    // 301 - 40 = 261: no finish
    assert.equal(dartsStats([din]).dartsAtDouble, 0);
    assert.equal(
      dartsStats([session(PRACTICE, ['D20', 'D20', 'D20'])]).dartsAtDouble,
      0
    );
  });

  it('hit rates: darts aimed at a double or treble that hit that bed', () => {
    const s = session(
      PRACTICE,
      ['T20@T20', '20@T20', 'T5@T20'],
      ['D16@D16', '8@D16', 'Bull@Bull'],
      ['T19@T19']
    );
    const stats = dartsStats([s]);
    assert.deepEqual(stats.trebles, { aimed: 4, hit: 2, rate: 0.5 });
    // Bull counts as a double (D25)
    assert.deepEqual(stats.doubles, { aimed: 3, hit: 2, rate: 2 / 3 });
  });

  it('ton bands are exclusive; busts score 0', () => {
    const s = session(
      PRACTICE,
      ['T20', 'T20', 'T20'],
      ['T20', 'T20', '20'],
      ['T20', '20', '20'],
      ['T20', 'T19', '1']
    );
    assert.deepEqual(dartsStats([s]).visits, {
      count: 4,
      ton80: 1,
      ton40: 1,
      ton: 2,
    });
  });

  it('groups darts around their aim point and finds the bias', () => {
    const t20 = aimPoint(bed('T20'));
    const darts = [
      [0.5, 1],
      [-0.5, 1],
      [0.5, 2],
      [-0.5, 2],
    ].map(([dx, dy], i) => ({
      id: `g${i}`,
      x: t20.x + dx!,
      y: t20.y + dy!,
      score: 20,
      isX: false,
      isMiss: false,
      timestamp: i,
      dart: {
        segment: 20,
        multiplier: 1,
        aim: { segment: 20, multiplier: 3 },
      },
    })) as DartArrow[];
    const s = {
      id: 's',
      game: PRACTICE,
      ends: [
        { id: 'e', endNumber: 1, numArrows: 4, endTotal: 80, arrows: darts },
      ],
    } as unknown as DartsSession;
    const stats = dartsStats([s]);
    const [t20Group] = stats.grouping;
    assert.equal(t20Group!.aim, 'T20');
    assert.equal(t20Group!.darts, 4);
    assert.equal(t20Group!.hits, 0);
    assert.ok(Math.abs(t20Group!.bias.x) < 1e-9);
    assert.ok(Math.abs(t20Group!.bias.y - 1.5) < 1e-9);
    // Every dart is sqrt(0.5^2 + 0.5^2) from the centre of the group
    assert.ok(Math.abs(t20Group!.meanRadius - Math.SQRT1_2) < 1e-9);
    assert.equal(describeBias(t20Group!.bias), '1.5 cm low');
    assert.equal(
      describeBias({ x: -0.4, y: -1.2 }),
      '1.2 cm high, 0.4 cm left'
    );
    assert.equal(describeBias({ x: 0, y: 0.01 }), 'centred');
  });

  it('assesses groupings', () => {
    assert.equal(assessDartsGrouping(1, 2), 'Not enough darts');
    assert.equal(assessDartsGrouping(1.2, 10), 'Excellent');
    assert.equal(assessDartsGrouping(2, 10), 'Good');
    assert.equal(assessDartsGrouping(3.5, 10), 'Fair');
    assert.equal(assessDartsGrouping(6, 10), 'Wide');
  });
});

describe('dartsStats: cricket and pass-and-play', () => {
  const CRICKET: GameConfig = { mode: 'cricket', players: ['You', 'Bob'] };

  it("counts only the owner's darts: friends' visits are left out", () => {
    // You: T20 (aimed T20, hit) and 2 misses at T20, Bob: T19 x3 aimed
    // T19, You: D20 aimed D20
    const game = session(
      CRICKET,
      ['T20@T20', 'Miss@T20', 'Miss@T20'],
      ['T19@T19', 'T19@T19', 'T19@T19'],
      ['D20@D20']
    );
    const stats = dartsStats([game]);
    assert.equal(stats.darts, 4);
    assert.equal(stats.trebles.aimed, 3);
    assert.equal(stats.trebles.hit, 1);
    assert.equal(stats.doubles.aimed, 1);
    assert.equal(stats.doubles.hit, 1);
    assert.ok(!stats.grouping.some((g) => g.aim === 'T19'));
  });

  it('cricket darts stay out of the 3-dart average and ton bands', () => {
    const game = session(CRICKET, ['T20', 'T20', 'T20'], ['Miss']);
    const practice = session(PRACTICE, ['20', '20', '20']);
    const stats = dartsStats([game, practice]);
    assert.equal(stats.darts, 6);
    assert.equal(stats.scoringDarts, 3);
    assert.equal(stats.threeDartAverage, 60);
    assert.equal(stats.visits.ton80, 0);
  });

  it("cricket: games, wins and the owner's MPR", () => {
    // You close everything in 8 darts (21 marks) and win
    const won = session(
      CRICKET,
      ['T20', 'T19', 'T18'],
      ['Miss', 'Miss', 'Miss'],
      ['T17', 'T16', 'T15'],
      ['Miss', 'Miss', 'Miss'],
      ['Bull', '25']
    );
    const lost = session({ mode: 'cricket', players: ['You', 'Ann'] }, [
      'Miss',
      'Miss',
      'Miss',
    ]);
    const stats = dartsStats([won, lost]);
    assert.equal(stats.cricket.games, 2);
    assert.equal(stats.cricket.won, 1);
    assert.equal(stats.cricket.darts, 11);
    assert.equal(stats.cricket.marks, 21);
    assert.equal(stats.cricket.mpr, (21 / 11) * 3);
  });

  it("an empty visit mid-game does not give a friend's darts to the owner", () => {
    // A failed save left an empty visit before Bob's first dart
    const game = session(
      CRICKET,
      ['T20@T20', 'T20@T20', 'T20@T20'],
      [],
      ['T19@T20']
    );
    const stats = dartsStats([game]);
    assert.equal(stats.darts, 3);
    assert.equal(stats.cricket.darts, 3);
    assert.equal(stats.trebles.aimed, 3);
    assert.equal(stats.trebles.hit, 3);
  });

  it('cricket games won count games with friends only; solo close-outs apart', () => {
    // Bob closes everything first (0-0: a tie wins) and wins
    const bobWins = session(
      CRICKET,
      ['Miss', 'Miss', 'Miss'],
      ['T20', 'T19', 'T18'],
      ['Miss', 'Miss', 'Miss'],
      ['T17', 'T16', 'T15'],
      ['Miss', 'Miss', 'Miss'],
      ['Bull', '25']
    );
    const youWin = session(
      CRICKET,
      ['T20', 'T19', 'T18'],
      ['Miss', 'Miss', 'Miss'],
      ['T17', 'T16', 'T15'],
      ['Miss', 'Miss', 'Miss'],
      ['Bull', '25']
    );
    const SOLO: GameConfig = { mode: 'cricket', players: ['You'] };
    const quick = session(
      SOLO,
      ['T20', 'T19', 'T18'],
      ['T17', 'T16', 'T15'],
      ['Bull', '25']
    );
    const slow = session(
      SOLO,
      ['Miss', 'Miss', 'Miss'],
      ['T20', 'T19', 'T18'],
      ['T17', 'T16', 'T15'],
      ['Bull', '25']
    );
    const open = session(SOLO, ['T20']);

    const stats = dartsStats([bobWins, youWin, quick, slow, open]);
    assert.equal(stats.cricket.games, 2);
    assert.equal(stats.cricket.won, 1);
    assert.equal(stats.cricket.soloClosed, 2);
    assert.equal(stats.cricket.soloBest, 8);
    assert.equal(dartsStats([bobWins]).cricket.won, 0);
    // Solo games alone: no games with friends, nothing won
    const solo = dartsStats([quick, open]);
    assert.equal(solo.cricket.games, 0);
    assert.equal(solo.cricket.won, 0);
    assert.equal(solo.cricket.soloClosed, 1);
    assert.equal(dartsStats([open]).cricket.soloBest, null);
  });

  it('older sessions without players are all the owner', () => {
    const old = session(PRACTICE, ['T20@T20', '20@T20', '1@T20']);
    assert.equal(dartsStats([old]).darts, 3);
    assert.equal(dartsStats([old]).cricket.mpr, null);
  });
});
