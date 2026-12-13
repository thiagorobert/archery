/**
 * The game being played in a darts session, derived from its darts: which
 * visits are over, each visit's outcome (and player), (x01) the score left,
 * the checkout hint and where the next dart is aimed, (cricket) the marks,
 * points and whose turn it is. Pure: a replay of the stored darts, so undo
 * and edits need no special handling.
 */
import { bedLabel, type Bed } from './board';
import { checkoutRoute, suggestedAim } from './checkout';
import { cricketAim, playCricket, type CricketState } from './cricket';
import { playX01, type X01State } from './x01';
import { DARTS_PER_VISIT, bedOf, nextVisit } from './visits';
import type { DartsSession, GameConfig, Visit, VisitInfo } from './types';

interface GameView {
  config: GameConfig;
  /** Each visit's outcome, by end id */
  outcomes: Map<string, VisitInfo>;
  isOver: (visit: Visit) => boolean;
  /** The visit the next dart goes into (null: a new one) */
  next: Visit | null;
  /** Darts left in the current visit */
  dartsLeft: number;
  /** x01 */
  x01: {
    state: X01State;
    remaining: number;
    /** The finish from here with the darts left in this visit */
    checkout: Bed[] | null;
    /** Where the next dart is aimed */
    aim: Bed;
  } | null;
  /** Cricket */
  cricket: {
    state: CricketState;
    /** Player names, in turn order */
    players: string[];
    /** Whose turn it is */
    current: number;
    /** The current visit's place in the game (0-based, visits with darts) */
    turn: number;
    /** The current player's suggested aim */
    aim: Bed;
    /**
     * Identifies the visit and the suggestion an aim was chosen for: a
     * chosen aim only applies while the key stays the same
     */
    aimKey: string;
  } | null;
  /** x01: the leg is won; cricket: someone won */
  finished: boolean;
}

const PRACTICE: GameConfig = { mode: 'practice' };

/** The session's visits in order */
function visitsOf(session: DartsSession): Visit[] {
  return [...session.ends].sort((a, b) => a.endNumber - b.endNumber);
}

export function gameView(session: DartsSession | null): GameView {
  const config = session?.game ?? PRACTICE;
  const visits = session ? visitsOf(session) : [];

  if (config.mode === 'cricket') {
    const players = config.players.length > 0 ? config.players : ['You'];
    // Turns follow the visits with darts: an empty end (a failed save, an
    // undo) never takes a player's turn. The empty end after the last
    // thrown visit is the next visit.
    const played = visits.filter((v) => v.arrows.length > 0);
    const state = playCricket(
      players.length,
      played.map((v) => v.arrows.map(bedOf))
    );
    const byId = new Map(played.map((v, i) => [v.id, state.visits[i]!]));
    const isOver = (visit: Visit) => byId.get(visit.id)?.over ?? false;
    const next = nextVisit(session, isOver);
    const outcomes = new Map<string, VisitInfo>();
    for (const visit of played) {
      const v = byId.get(visit.id)!;
      outcomes.set(visit.id, {
        player: v.player,
        scored: v.points,
        marks: v.marks,
      });
    }
    if (next && next.arrows.length === 0) {
      outcomes.set(next.id, { player: state.current, scored: 0, marks: 0 });
    }
    const latest = state.visits[state.visits.length - 1];
    const turn = latest && !latest.over ? played.length - 1 : played.length;
    const aim = cricketAim(state, state.current);
    return {
      config,
      outcomes,
      isOver,
      next,
      dartsLeft: DARTS_PER_VISIT - (next?.arrows.length ?? 0),
      x01: null,
      cricket: {
        state,
        players,
        current: state.current,
        turn,
        aim,
        aimKey: `${session?.id ?? ''}:${turn}:${state.current}:${bedLabel(aim)}`,
      },
      finished: state.finished,
    };
  }

  if (config.mode !== 'x01') {
    const isOver = (visit: Visit) => visit.arrows.length >= DARTS_PER_VISIT;
    const next = nextVisit(session, isOver);
    return {
      config,
      outcomes: new Map(
        visits.map((v) => [
          v.id,
          { scored: v.arrows.reduce((sum, a) => sum + a.score, 0) },
        ])
      ),
      isOver,
      next,
      dartsLeft: DARTS_PER_VISIT - (next?.arrows.length ?? 0),
      x01: null,
      cricket: null,
      finished: false,
    };
  }

  const state = playX01(
    config,
    visits.map((v) => v.arrows.map(bedOf))
  );
  const byId = new Map(visits.map((v, i) => [v.id, state.visits[i]!]));
  const isOver = (visit: Visit) => byId.get(visit.id)?.over ?? false;
  const next = nextVisit(session, isOver);
  const dartsLeft = DARTS_PER_VISIT - (next?.arrows.length ?? 0);
  const outcomes = new Map<string, VisitInfo>();
  for (const visit of visits) {
    const v = byId.get(visit.id)!;
    outcomes.set(visit.id, {
      scored: v.scored,
      remainingBefore: v.remainingBefore,
      remainingAfter: v.remainingAfter,
      bust: v.bust,
      checkout: v.checkout,
    });
  }
  return {
    config,
    outcomes,
    isOver,
    next,
    dartsLeft,
    x01: {
      state,
      remaining: state.remaining,
      checkout: state.opened ? checkoutRoute(state.remaining, dartsLeft) : null,
      aim: suggestedAim(state.remaining, dartsLeft, state.opened),
    },
    cricket: null,
    finished: state.finished,
  };
}

/** "Free practice", "501", "301 double-in", "Cricket" */
export function gameName(config: GameConfig): string {
  if (config.mode === 'cricket') return 'Cricket';
  if (config.mode !== 'x01') return 'Free practice';
  return `${config.start}${config.doubleIn ? ' double-in' : ''}`;
}
