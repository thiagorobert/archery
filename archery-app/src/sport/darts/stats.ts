/**
 * Darts statistics over stored sessions (pure).
 *
 * Only the device owner's darts count (player 1, the first of a game's
 * players): friends' visits in a pass-and-play game are left out.
 *
 * - 3-dart average: points per dart x 3, over free practice and x01 darts
 *   (cricket points are not dart scores). In x01 a busted visit's darts
 *   count as thrown and score 0; darts after a won leg do not exist.
 * - First-9 average: the 3-dart average over the first three visits of each
 *   x01 leg.
 * - Checkout %: legs checked out / darts thrown at a double while on a
 *   one-dart finish (2-40 even, or 50), the DartCounter definition.
 * - Double / treble hit rate: darts aimed at a double (treble) that hit that
 *   exact bed.
 * - 180 / 140+ / 100+: visits scoring 180, 140-179, 100-139 (busts score 0).
 * - Grouping around the aim point: the archery grouping maths (mean radius,
 *   CEP, radial SD, extreme spread) on each dart's offset from the middle of
 *   the bed it was aimed at; the offsets' centre is the bias.
 * - Cricket: games with friends and the ones won, solo games closed out and
 *   the fewest darts one took (a solo game is always "won" once closed, so it
 *   is not a win), and MPR over all of them (marks that counted per three
 *   darts, see cricket.ts).
 */
import { calculateGroupingMetrics } from '@shared/utils/metricsCalculations';
import type { ArrowHit } from '../../types/api';
import { aimPoint, bedLabel, type Bed } from './board';
import { mpr } from './cricket';
import { gameView } from './game';
import { isOneDartFinish } from './x01';
import { bedOf } from './visits';
import type { DartsSession } from './types';

export interface AimGrouping {
  /** "T20" */
  aim: string;
  darts: number;
  /** Offsets from the aim point, cm (x right, y down) */
  offsets: { x: number; y: number }[];
  meanRadius: number;
  cep: number;
  radialStdDev: number;
  extremeSpread: number;
  /** Mean offset: where the darts land on average, relative to the aim */
  bias: { x: number; y: number };
  /** Hits in the aimed bed */
  hits: number;
}

interface DartsStats {
  sessions: number;
  /** All the owner's darts */
  darts: number;
  /** Practice and x01 darts and their points (the 3-dart average) */
  scoringDarts: number;
  points: number;
  threeDartAverage: number | null;
  firstNineAverage: number | null;
  legsWon: number;
  /** Darts thrown at a double while on a one-dart finish (x01) */
  dartsAtDouble: number;
  checkoutPercent: number | null;
  highestCheckout: number | null;
  doubles: { aimed: number; hit: number; rate: number | null };
  trebles: { aimed: number; hit: number; rate: number | null };
  visits: { count: number; ton80: number; ton40: number; ton: number };
  /** By aim point, most thrown first */
  grouping: AimGrouping[];
  cricket: {
    /** Games with friends (2-4 players), and the ones the owner won */
    games: number;
    won: number;
    /** Solo games closed out, and the fewest darts one took */
    soloClosed: number;
    soloBest: number | null;
    darts: number;
    marks: number;
    mpr: number | null;
  };
}

const rate = (hit: number, of: number) => (of > 0 ? hit / of : null);

/** Solo cricket: the darts a closed-out game took (null: not solo, or open) */
export function soloCloseOutDarts(session: DartsSession): number | null {
  const game = session.game;
  if (game?.mode !== 'cricket' || game.players.length !== 1) return null;
  return gameView(session).finished
    ? session.ends.reduce((n, e) => n + e.arrows.length, 0)
    : null;
}

function sameBed(a: Bed, b: Bed): boolean {
  return a.segment === b.segment && a.multiplier === b.multiplier;
}

/** The player who threw a visit: 0 (the owner) unless recorded otherwise */
function visitPlayer(outcome: { player?: number } | undefined): number {
  return outcome?.player ?? 0;
}

export function dartsStats(sessions: DartsSession[]): DartsStats {
  let darts = 0;
  let scoringDarts = 0;
  let points = 0;
  let firstNineDarts = 0;
  let firstNinePoints = 0;
  let legsWon = 0;
  let dartsAtDouble = 0;
  let highestCheckout: number | null = null;
  const doubles = { aimed: 0, hit: 0 };
  const trebles = { aimed: 0, hit: 0 };
  const visits = { count: 0, ton80: 0, ton40: 0, ton: 0 };
  const groups = new Map<
    string,
    { offsets: { x: number; y: number }[]; hits: number }
  >();
  let counted = 0;
  const cricket = {
    games: 0,
    won: 0,
    soloClosed: 0,
    soloBest: null as number | null,
    darts: 0,
    marks: 0,
  };

  for (const session of sessions) {
    const view = gameView(session);
    // The owner's visits with darts
    const ordered = [...session.ends]
      .filter(
        (e) =>
          e.arrows.length > 0 &&
          visitPlayer(view.outcomes.get(e.id) ?? e.visit) === 0
      )
      .sort((a, b) => a.endNumber - b.endNumber);
    if (ordered.length === 0) continue;
    counted += 1;
    const x01 = view.x01;
    const replay = x01?.state.visits ?? [];
    const allOrdered = [...session.ends].sort(
      (a, b) => a.endNumber - b.endNumber
    );

    if (view.cricket) {
      const owner = view.cricket.state.players[0]!;
      const solo = soloCloseOutDarts(session);
      if (view.cricket.players.length > 1) {
        cricket.games += 1;
        if (view.cricket.state.winner === 0) cricket.won += 1;
      } else if (solo !== null) {
        cricket.soloClosed += 1;
        cricket.soloBest = Math.min(cricket.soloBest ?? solo, solo);
      }
      cricket.darts += owner.darts;
      cricket.marks += owner.marksCounted;
    }

    ordered.forEach((visit, index) => {
      const outcome = view.outcomes.get(visit.id);
      const scored =
        outcome?.scored ?? visit.arrows.reduce((s, a) => s + a.score, 0);
      darts += visit.arrows.length;
      if (!view.cricket) {
        scoringDarts += visit.arrows.length;
        points += scored;
        visits.count += 1;
        if (scored === 180) visits.ton80 += 1;
        else if (scored >= 140) visits.ton40 += 1;
        else if (scored >= 100) visits.ton += 1;
      }

      if (x01) {
        if (index < 3) {
          firstNineDarts += visit.arrows.length;
          firstNinePoints += scored;
        }
        if (outcome?.checkout) {
          legsWon += 1;
          highestCheckout = Math.max(highestCheckout ?? 0, scored);
        }
        const played = replay[allOrdered.indexOf(visit)];
        visit.arrows.forEach((_, i) => {
          const before = played?.remainingBeforeDart[i];
          const open = played?.openBeforeDart[i];
          if (
            before !== undefined &&
            open &&
            session.game?.mode === 'x01' &&
            session.game.doubleOut &&
            isOneDartFinish(before)
          ) {
            dartsAtDouble += 1;
          }
        });
      }

      for (const arrow of visit.arrows) {
        const aim = arrow.dart?.aim;
        if (!aim) continue;
        const hit = sameBed(bedOf(arrow), aim);
        if (aim.multiplier === 2) {
          doubles.aimed += 1;
          if (hit) doubles.hit += 1;
        } else if (aim.multiplier === 3) {
          trebles.aimed += 1;
          if (hit) trebles.hit += 1;
        }
        const label = bedLabel(aim);
        const centre = aimPoint(aim);
        const group = groups.get(label) ?? { offsets: [], hits: 0 };
        group.offsets.push({ x: arrow.x - centre.x, y: arrow.y - centre.y });
        if (hit) group.hits += 1;
        groups.set(label, group);
      }
    });
  }

  const grouping: AimGrouping[] = [...groups.entries()]
    .map(([aim, { offsets, hits }]) => {
      const metrics = calculateGroupingMetrics(
        offsets.map(
          (o, i) =>
            ({
              id: String(i),
              x: o.x,
              y: o.y,
              score: 0,
              isX: false,
              isMiss: false,
              timestamp: i,
            }) as ArrowHit
        )
      );
      return {
        aim,
        darts: offsets.length,
        offsets,
        meanRadius: metrics.meanRadius,
        cep: metrics.cep,
        radialStdDev: metrics.radialStdDev,
        extremeSpread: metrics.extremeSpread,
        bias: { x: metrics.centroid.x, y: metrics.centroid.y },
        hits,
      };
    })
    .sort((a, b) => b.darts - a.darts || a.aim.localeCompare(b.aim));

  return {
    sessions: counted,
    darts,
    scoringDarts,
    points,
    threeDartAverage: scoringDarts > 0 ? (points / scoringDarts) * 3 : null,
    firstNineAverage:
      firstNineDarts > 0 ? (firstNinePoints / firstNineDarts) * 3 : null,
    legsWon,
    dartsAtDouble,
    checkoutPercent: rate(legsWon, dartsAtDouble),
    highestCheckout,
    doubles: { ...doubles, rate: rate(doubles.hit, doubles.aimed) },
    trebles: { ...trebles, rate: rate(trebles.hit, trebles.aimed) },
    visits,
    grouping,
    cricket: {
      ...cricket,
      mpr: mpr({
        darts: cricket.darts,
        marksCounted: cricket.marks,
      }),
    },
  };
}

/**
 * A grouping in words (provisional thresholds, mean radius in cm: a treble
 * bed is 0.8 cm deep and a segment about 3.3 cm wide at the treble ring)
 */
export function assessDartsGrouping(meanRadius: number, darts: number): string {
  if (darts < 3) return 'Not enough darts';
  if (meanRadius <= 1.5) return 'Excellent';
  if (meanRadius <= 2.5) return 'Good';
  if (meanRadius <= 4) return 'Fair';
  return 'Wide';
}

/** "1.2 cm low, 0.4 cm left" (y is down on the board) */
export function describeBias(bias: { x: number; y: number }): string {
  const parts: string[] = [];
  if (Math.abs(bias.y) >= 0.05) {
    parts.push(
      `${Math.abs(bias.y).toFixed(1)} cm ${bias.y > 0 ? 'low' : 'high'}`
    );
  }
  if (Math.abs(bias.x) >= 0.05) {
    parts.push(
      `${Math.abs(bias.x).toFixed(1)} cm ${bias.x > 0 ? 'right' : 'left'}`
    );
  }
  return parts.length > 0 ? parts.join(', ') : 'centred';
}
