/**
 * Dartboard geometry: every scoring region, every wire, every segment
 * boundary, both bulls and misses. The segment order is pinned here.
 */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  BOARD,
  SEGMENT_ORDER,
  aimPoint,
  angleOf,
  bedLabel,
  projectIntoBed,
  scoreDart,
  segmentAngle,
  type Bed,
  type Multiplier,
} from './board';

/** Polar (cm, degrees clockwise from the top) to board x/y (y down) */
function at(r: number, angle: number): [number, number] {
  const t = (angle * Math.PI) / 180;
  return [r * Math.sin(t), -r * Math.cos(t)];
}

function bedAt(r: number, angle: number): Bed {
  const { segment, multiplier } = scoreDart(...at(r, angle));
  return { segment, multiplier };
}

const EPS = 1e-6;

describe('dartboard', () => {
  it('has the standard segment order, 20 at the top, clockwise', () => {
    assert.deepEqual(
      [...SEGMENT_ORDER],
      [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5]
    );
    // Every number once
    assert.deepEqual(
      [...SEGMENT_ORDER].sort((a, b) => a - b),
      Array.from({ length: 20 }, (_, i) => i + 1)
    );
    // Screen directions (y down): 20 up, 6 right, 3 down, 11 left
    assert.equal(scoreDart(0, -5).segment, 20);
    assert.equal(scoreDart(5, 0).segment, 6);
    assert.equal(scoreDart(0, 5).segment, 3);
    assert.equal(scoreDart(-5, 0).segment, 11);
  });

  it('uses the regulation radii (cm)', () => {
    assert.deepEqual(
      [
        BOARD.innerBull,
        BOARD.outerBull,
        BOARD.trebleInner,
        BOARD.trebleOuter,
        BOARD.doubleInner,
        BOARD.doubleOuter,
      ],
      [0.635, 1.59, 9.9, 10.7, 16.2, 17.0]
    );
  });

  it('scores all 82 regions', () => {
    const regions = new Set<string>();
    SEGMENT_ORDER.forEach((segment, i) => {
      const angle = i * 18;
      for (const offset of [-8.5, 0, 8.5]) {
        const a = angle + offset;
        const cases: [number, Multiplier][] = [
          [5, 1], // inner single
          [10.3, 3], // treble
          [13.5, 1], // outer single
          [16.6, 2], // double
        ];
        for (const [r, multiplier] of cases) {
          const dart = scoreDart(...at(r, a));
          assert.deepEqual(
            dart,
            {
              segment,
              multiplier,
              score: segment * multiplier,
              isMiss: false,
            },
            `r=${r} angle=${a}`
          );
          regions.add(`${multiplier}x${segment}@${r < 10 ? 'in' : 'out'}`);
        }
      }
    });
    // Bulls anywhere in their circles
    for (const angle of [0, 45, 133, 270]) {
      assert.deepEqual(scoreDart(...at(0.3, angle)), {
        segment: 25,
        multiplier: 2,
        score: 50,
        isMiss: false,
      });
      assert.deepEqual(scoreDart(...at(1.2, angle)), {
        segment: 25,
        multiplier: 1,
        score: 25,
        isMiss: false,
      });
    }
    assert.deepEqual(scoreDart(0, 0).score, 50);
    // 20 x (inner single, treble, outer single, double)
    assert.equal(regions.size, 80);
  });

  it('puts a dart on a ring wire in the inner region', () => {
    const angle = 0; // segment 20
    const cases: [number, string][] = [
      [BOARD.innerBull, 'Bull'],
      [BOARD.innerBull + EPS, '25'],
      [BOARD.outerBull, '25'],
      [BOARD.outerBull + EPS, '20'],
      [BOARD.trebleInner - EPS, '20'],
      [BOARD.trebleInner, 'T20'],
      [BOARD.trebleOuter, 'T20'],
      [BOARD.trebleOuter + EPS, '20'],
      [BOARD.doubleInner - EPS, '20'],
      [BOARD.doubleInner, 'D20'],
      [BOARD.doubleOuter, 'D20'],
      [BOARD.doubleOuter + EPS, 'Miss'],
    ];
    for (const [r, label] of cases) {
      assert.equal(bedLabel(bedAt(r, angle)), label, `r=${r}`);
    }
  });

  it('splits segments at the wires, 9 degrees either side of the centre', () => {
    SEGMENT_ORDER.forEach((segment, i) => {
      const next = SEGMENT_ORDER[(i + 1) % 20];
      const wire = i * 18 + 9;
      for (const r of [5, 10.3, 13.5, 16.6]) {
        assert.equal(bedAt(r, wire - 1e-4).segment, segment, `${wire}-`);
        assert.equal(bedAt(r, wire + 1e-4).segment, next, `${wire}+`);
      }
    });
    // Around the top: 5 | 20 | 1
    assert.equal(bedAt(13, 360 - 9 - 1e-4).segment, 5);
    assert.equal(bedAt(13, 360 - 9 + 1e-4).segment, 20);
    assert.equal(bedAt(13, 359.9999).segment, 20);
  });

  it('misses outside the double ring, up to the edge of the board and beyond', () => {
    for (const r of [17.01, 20, BOARD.radius, 40]) {
      for (const angle of [0, 90, 200]) {
        assert.deepEqual(scoreDart(...at(r, angle)), {
          segment: 0,
          multiplier: 0,
          score: 0,
          isMiss: true,
        });
      }
    }
  });

  it('labels beds', () => {
    assert.equal(bedLabel({ segment: 20, multiplier: 3 }), 'T20');
    assert.equal(bedLabel({ segment: 16, multiplier: 2 }), 'D16');
    assert.equal(bedLabel({ segment: 5, multiplier: 1 }), '5');
    assert.equal(bedLabel({ segment: 25, multiplier: 1 }), '25');
    assert.equal(bedLabel({ segment: 25, multiplier: 2 }), 'Bull');
    assert.equal(bedLabel({ segment: 0, multiplier: 0 }), 'Miss');
  });

  it('measures angles clockwise from the top', () => {
    assert.equal(angleOf(0, -1), 0);
    assert.equal(angleOf(1, 0), 90);
    assert.equal(angleOf(0, 1), 180);
    assert.equal(angleOf(-1, 0), 270);
    SEGMENT_ORDER.forEach((segment, i) =>
      assert.equal(segmentAngle(segment), i * 18)
    );
  });

  it('aims at the middle of every bed', () => {
    const beds: Bed[] = [
      { segment: 25, multiplier: 2 },
      { segment: 25, multiplier: 1 },
    ];
    for (const segment of SEGMENT_ORDER) {
      for (const multiplier of [1, 2, 3] as Multiplier[]) {
        beds.push({ segment, multiplier });
      }
    }
    for (const bed of beds) {
      const p = aimPoint(bed);
      const dart = scoreDart(p.x, p.y);
      // The outer bull's aim point is the centre (it is aimed at as "bull")
      if (bed.segment === 25) {
        assert.equal(dart.segment, 25);
        continue;
      }
      assert.deepEqual(
        { segment: dart.segment, multiplier: dart.multiplier },
        bed,
        bedLabel(bed)
      );
    }
  });

  it('moves a corrected dart to the nearest point of the chosen bed', () => {
    // Deterministic pseudo-random taps all over the board
    let seed = 42;
    const random = () => {
      seed = (seed * 1103515245 + 12345) % 2 ** 31;
      return seed / 2 ** 31;
    };
    for (let n = 0; n < 500; n++) {
      const [x, y] = at(random() * 20, random() * 360);
      const segment = SEGMENT_ORDER[Math.floor(random() * 20)]!;
      const multiplier = (1 + Math.floor(random() * 3)) as Multiplier;
      for (const bed of [
        { segment, multiplier },
        { segment: 25, multiplier: 1 as Multiplier },
        { segment: 25, multiplier: 2 as Multiplier },
        { segment: 0, multiplier: 0 as Multiplier },
      ]) {
        const p = projectIntoBed(x, y, bed);
        const dart = scoreDart(p.x, p.y);
        assert.deepEqual(
          { segment: dart.segment, multiplier: dart.multiplier },
          bed,
          `${bedLabel(bed)} from ${x},${y}`
        );
      }
    }
    // A dart already in the bed stays where it is
    const [x, y] = at(10.4, 3);
    assert.deepEqual(projectIntoBed(x, y, { segment: 20, multiplier: 3 }), {
      x,
      y,
    });
  });
});
