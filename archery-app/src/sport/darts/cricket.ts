/**
 * Cricket rules, as a pure replay of the darts thrown.
 *
 * - Targets: 20, 19, 18, 17, 16, 15 and the bull. A single is 1 mark, a
 *   double 2, a treble 3; the outer bull (25) is 1 mark and the bullseye 2.
 *   Any other bed is a miss.
 * - Three marks close a target for that player. Marks past three on a
 *   closed target score its face value (20 a mark, the bull 25) while at
 *   least one opponent has not closed it. A target everyone has closed is
 *   dead: more marks on it do nothing.
 * - The first player to close all seven targets with at least as many
 *   points as every opponent wins, on that dart. A player who has closed
 *   everything but trails plays on (scoring on targets someone still has
 *   open).
 * - Players take turns of three darts (visits), in order: visit i belongs
 *   to player i mod n. A visit ends after its third dart or the winning one.
 * - Solo (one player): nothing scores; the game is won by closing
 *   everything, in as few darts as possible.
 *
 * MPR (marks per round): the marks that counted (closing or scoring) per
 * three darts thrown. Marks on a dead target, or past three when nothing can
 * score (solo), do not count.
 */
import { BULL, type Bed } from './board';

export const CRICKET_TARGETS = [20, 19, 18, 17, 16, 15, BULL] as const;
type CricketTarget = (typeof CRICKET_TARGETS)[number];

const MARKS_TO_CLOSE = 3;
const DARTS_PER_VISIT = 3;

/** One dart's effect */
interface CricketDart {
  /** The target hit (null: a miss or a number that is not in play) */
  target: CricketTarget | null;
  /** Marks the bed is worth on that target (0 when not in play) */
  hit: number;
  /** Marks that counted: closing marks plus scoring ones */
  marks: number;
  points: number;
}

interface CricketVisit {
  player: number;
  darts: CricketDart[];
  /** Marks that counted in the visit */
  marks: number;
  points: number;
  /** No more darts in this visit (three thrown, or the game won) */
  over: boolean;
}

interface CricketPlayer {
  /** Marks per target, 0-3 (3: closed) */
  marks: Record<CricketTarget, number>;
  points: number;
  darts: number;
  /** Marks that counted, for the MPR */
  marksCounted: number;
}

export interface CricketState {
  players: CricketPlayer[];
  visits: CricketVisit[];
  /** The player throwing next (the current visit's, or the next one's) */
  current: number;
  /** The winner's index, once the game is won */
  winner: number | null;
  finished: boolean;
}

/** The cricket target a bed is on, or null */
export function cricketTarget(bed: Bed): CricketTarget | null {
  if (bed.multiplier === 0) return null;
  return (CRICKET_TARGETS as readonly number[]).includes(bed.segment)
    ? (bed.segment as CricketTarget)
    : null;
}

function emptyMarks(): Record<CricketTarget, number> {
  return Object.fromEntries(CRICKET_TARGETS.map((t) => [t, 0])) as Record<
    CricketTarget,
    number
  >;
}

function isClosed(player: CricketPlayer, target: CricketTarget) {
  return player.marks[target] >= MARKS_TO_CLOSE;
}

export function closedAll(player: CricketPlayer): boolean {
  return CRICKET_TARGETS.every((t) => isClosed(player, t));
}

/** Some opponent of `index` still has `target` open (it can score) */
function openForOpponent(
  players: CricketPlayer[],
  index: number,
  target: CricketTarget
): boolean {
  return players.some((p, i) => i !== index && !isClosed(p, target));
}

/** Everyone has closed the target: it is out of play */
export function isDead(players: CricketPlayer[], target: CricketTarget) {
  return players.every((p) => isClosed(p, target));
}

/** Apply one dart for a player; returns what it did */
function applyDart(
  players: CricketPlayer[],
  index: number,
  bed: Bed
): CricketDart {
  const player = players[index]!;
  player.darts += 1;
  const target = cricketTarget(bed);
  if (target === null) return { target, hit: 0, marks: 0, points: 0 };
  const hit = bed.multiplier;
  const closing = Math.min(hit, MARKS_TO_CLOSE - player.marks[target]);
  player.marks[target] += closing;
  const extra = hit - closing;
  const scoring = extra > 0 && openForOpponent(players, index, target);
  const points = scoring ? extra * target : 0;
  const marks = closing + (scoring ? extra : 0);
  player.points += points;
  player.marksCounted += marks;
  return { target, hit, marks, points };
}

/** The player has closed everything and leads or ties every opponent */
function hasWon(players: CricketPlayer[], index: number): boolean {
  const player = players[index]!;
  return (
    closedAll(player) &&
    players.every((p, i) => i === index || player.points >= p.points)
  );
}

/** Replay a game: `players` players, one array of darts per visit, in order */
export function playCricket(players: number, visits: Bed[][]): CricketState {
  const count = Math.max(1, players);
  const state: CricketPlayer[] = Array.from({ length: count }, () => ({
    marks: emptyMarks(),
    points: 0,
    darts: 0,
    marksCounted: 0,
  }));
  let winner: number | null = null;
  const results: CricketVisit[] = visits.map((darts, i) => {
    const player = i % count;
    const visit: CricketVisit = {
      player,
      darts: [],
      marks: 0,
      points: 0,
      over: winner !== null,
    };
    for (const bed of darts) {
      if (visit.over) break;
      const dart = applyDart(state, player, bed);
      visit.darts.push(dart);
      visit.marks += dart.marks;
      visit.points += dart.points;
      if (hasWon(state, player)) {
        winner = player;
        visit.over = true;
      }
      if (visit.darts.length >= DARTS_PER_VISIT) visit.over = true;
    }
    return visit;
  });

  // The current visit is the latest one with darts unless it is over
  let lastThrown = -1;
  results.forEach((v, i) => {
    if (v.darts.length > 0) lastThrown = i;
  });
  const latest = results[lastThrown];
  const current =
    latest && !latest.over ? latest.player : (lastThrown + 1) % count;

  return {
    players: state,
    visits: results,
    current,
    winner,
    finished: winner !== null,
  };
}

/** Marks per round: marks that counted per three darts (null: no darts) */
export function mpr(
  player: Pick<CricketPlayer, 'darts' | 'marksCounted'>
): number | null {
  return player.darts > 0 ? (player.marksCounted / player.darts) * 3 : null;
}

/** Where to aim at a target: its treble, or the bullseye */
function aimAt(target: CricketTarget): Bed {
  return target === BULL
    ? { segment: BULL, multiplier: 2 }
    : { segment: target, multiplier: 3 };
}

/**
 * Where a player aims next (recorded as the dart's aim): the highest target
 * (20 down to 15, then the bull) the player has not closed; with everything
 * closed, the highest one that still scores (an opponent has it open).
 */
export function cricketAim(state: CricketState, index: number): Bed {
  const player = state.players[index];
  if (!player) return aimAt(20);
  const open = CRICKET_TARGETS.find((t) => !isClosed(player, t));
  if (open !== undefined) return aimAt(open);
  const scoring = CRICKET_TARGETS.find((t) =>
    openForOpponent(state.players, index, t)
  );
  return aimAt(scoring ?? 20);
}

/** Scoreboard mark for 0-3 marks: "", "/", "X", "Ⓧ" */
export function markSymbol(marks: number): string {
  return ['', '/', 'X', 'Ⓧ'][Math.min(Math.max(marks, 0), 3)]!;
}

/** "20".."15", "Bull" */
export function targetLabel(target: CricketTarget): string {
  return target === BULL ? 'Bull' : String(target);
}
