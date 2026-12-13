/**
 * A finished or unfinished game in a line, for the recent games list, and
 * the solo cricket personal best (pure).
 */
import { mpr } from './cricket';
import { gameView } from './game';
import { dartsStats, soloCloseOutDarts } from './stats';
import type { DartsSession } from './types';

const dartsIn = (session: DartsSession) =>
  session.ends.reduce((n, e) => n + e.arrows.length, 0);

/** "1 dart", "2 darts" */
export const plural = (count: number, word: string) =>
  `${count} ${word}${count === 1 ? '' : 's'}`;

/** MPR to two decimals, "–" without darts */
export function fmtMpr(value: number | null): string {
  return value === null ? '–' : value.toFixed(2);
}

/**
 * "You won · MPR 2.10", "Bob won", "Closed out in 21 darts", "Leg won in
 * 18 darts", "Not finished · 141 left", "30 darts · average 45.00"
 */
export function gameResult(session: DartsSession): string {
  const view = gameView(session);
  const darts = dartsIn(session);
  if (view.cricket) {
    const { state, players } = view.cricket;
    if (players.length === 1) {
      return state.finished
        ? `Closed out in ${plural(darts, 'dart')}`
        : `Not finished · ${plural(darts, 'dart')}`;
    }
    const owner = `MPR ${fmtMpr(mpr(state.players[0]!))}`;
    if (state.winner === null) return `Not finished · ${owner}`;
    return `${players[state.winner]} won · ${owner}`;
  }
  if (view.x01) {
    return view.finished
      ? `Leg won in ${plural(darts, 'dart')}`
      : `Not finished · ${view.x01.remaining} left`;
  }
  const average = dartsStats([session]).threeDartAverage;
  return `${plural(darts, 'dart')} · average ${average === null ? '–' : average.toFixed(2)}`;
}

/**
 * The solo summary's personal best line for a game closed out in `darts`;
 * null while the best is loading (undefined), so it never shows the wrong
 * line first
 */
export function soloBestText(
  darts: number,
  best: number | null | undefined
): string | null {
  if (best === undefined) return null;
  if (best === null) {
    return `First game: your personal best is ${plural(darts, 'dart')}`;
  }
  return darts < best
    ? `New personal best! (was ${plural(best, 'dart')})`
    : `Personal best: ${plural(best, 'dart')}`;
}

/** The fewest darts a solo cricket game was closed out in (null: none yet) */
export function soloCricketBest(
  sessions: DartsSession[],
  exceptId: string | null = null
): number | null {
  let best: number | null = null;
  for (const session of sessions) {
    if (session.id === exceptId) continue;
    const darts = soloCloseOutDarts(session);
    if (darts !== null && (best === null || darts < best)) best = darts;
  }
  return best;
}
