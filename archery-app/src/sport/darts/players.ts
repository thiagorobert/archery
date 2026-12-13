/**
 * Pass-and-play players: 1-4 per game. Player 1 is the device owner (the
 * stats count only their darts): the profile's name, which archery and
 * darts share, or "You" without one. The names used last are remembered on
 * this device for the next game.
 */
import {
  MAX_PLAYERS,
  PLAYER_NAME_MAX_LENGTH as NAME_MAX_LENGTH,
} from '@shared/constants/darts';
import { STORAGE } from '../sport';

export { MAX_PLAYERS, NAME_MAX_LENGTH };

const NAMES_KEY = STORAGE.playerNamesKey;

/** One colour per player, in turn order */
const PLAYER_COLORS = ['#14532d', '#1d4ed8', '#b45309', '#7e22ce'];

export function playerColor(index: number): string {
  return PLAYER_COLORS[index % PLAYER_COLORS.length]!;
}

/**
 * Player 1: the owner's (profile) name, or "You" without one; then
 * "Player 2", "Player 3", "Player 4"
 */
export function defaultName(index: number, owner = ''): string {
  if (index > 0) return `Player ${index + 1}`;
  return owner.trim().slice(0, NAME_MAX_LENGTH).trim() || 'You';
}

/** The first `count` names, trimmed, an empty one replaced by its default */
export function cleanNames(
  names: string[],
  count: number,
  owner = ''
): string[] {
  return Array.from({ length: count }, (_, i) => {
    const name = (names[i] ?? '').trim().slice(0, NAME_MAX_LENGTH);
    return name || defaultName(i, owner);
  });
}

/**
 * The names for a new game (all four slots): player 1 is the owner's name
 * when the profile has one, else the one used last; the others the names
 * used last; defaults where none was stored
 */
export function loadPlayerNames(owner = ''): string[] {
  const names = storedNames();
  if (owner.trim()) names[0] = defaultName(0, owner);
  return names;
}

/** The names used last (all four slots), defaults where none was stored */
function storedNames(): string[] {
  let stored: unknown = null;
  try {
    stored = JSON.parse(localStorage.getItem(NAMES_KEY) ?? 'null');
  } catch {
    stored = null;
  }
  const names = Array.isArray(stored)
    ? stored.map((n) => (typeof n === 'string' ? n : ''))
    : [];
  return cleanNames(names, MAX_PLAYERS);
}

/** Remember the names just used (merged into the stored four) */
export function savePlayerNames(names: string[]): void {
  const all = storedNames();
  names.forEach((name, i) => {
    if (i < MAX_PLAYERS) all[i] = name;
  });
  try {
    localStorage.setItem(NAMES_KEY, JSON.stringify(all));
  } catch {
    // Private mode or full storage: the defaults come back next time
  }
}
