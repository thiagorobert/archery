/**
 * Darts data (the darts build only; local mode, no backend).
 *
 * Darts reuse the archery rows: a session is a game, an end is a visit of up
 * to three darts, an arrow is a dart. These optional fields carry what
 * darts needs on top; archery never sets them, and the backend never sees
 * them.
 */

/** A board bed: segment 1-20, 25 (bull) or 0 (miss) and its multiplier */
export interface DartBed {
  segment: number;
  /** 0 miss, 1 single, 2 double (inner bull = D25), 3 treble */
  multiplier: 0 | 1 | 2 | 3;
}

/** Per dart (arrow) */
export interface DartInfo extends DartBed {
  /** Where the player aimed (chosen in practice, inferred in x01) */
  aim?: DartBed | null;
  /** Corrected by hand after the tap ("edit last dart") */
  edited?: boolean;
}

/** Per session: the game played */
export type GameConfig =
  | { mode: 'practice' }
  | {
      mode: 'cricket';
      /**
       * Pass-and-play order, 1-4 names; players[0] is the device owner,
       * whose darts the stats count
       */
      players: string[];
    }
  | {
      mode: 'x01';
      /** Starting score */
      start: 301 | 501;
      /** Points only count from the first double */
      doubleIn: boolean;
      /** Finish exactly on zero with a double (always on for now) */
      doubleOut: boolean;
    };

/** Per visit (end): its outcome, recorded when the visit changes */
export interface VisitInfo {
  /**
   * The player who threw the visit: an index into the game's players.
   * Absent (older sessions, single-player games): 0, the device owner.
   */
  player?: number;
  /** Points the visit counted (0 on a bust) */
  scored: number;
  /** Cricket: marks that counted (closing or scoring) */
  marks?: number;
  /** x01: remaining score before and after the visit */
  remainingBefore?: number;
  remainingAfter?: number;
  bust?: boolean;
  checkout?: boolean;
}
