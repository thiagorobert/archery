/**
 * The player names remembered on this device: whatever localStorage holds
 * (nothing, bad JSON, the wrong shape, a storage that throws) gives four
 * usable names, and saving merges into them.
 */
import { afterEach, beforeEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { STORAGE } from '../sport';
import {
  MAX_PLAYERS,
  cleanNames,
  defaultName,
  loadPlayerNames,
  savePlayerNames,
} from './players';

const KEY = STORAGE.playerNamesKey;
const DEFAULTS = ['You', 'Player 2', 'Player 3', 'Player 4'];

class MemoryStorage {
  items = new Map<string, string>();
  failing = false;
  getItem(key: string) {
    if (this.failing) throw new Error('SecurityError');
    return this.items.get(key) ?? null;
  }
  setItem(key: string, value: string) {
    if (this.failing) throw new Error('QuotaExceededError');
    this.items.set(key, String(value));
  }
}

let storage: MemoryStorage;
const global = globalThis as { localStorage?: unknown };

beforeEach(() => {
  storage = new MemoryStorage();
  global.localStorage = storage;
});

afterEach(() => {
  delete global.localStorage;
});

describe('loadPlayerNames', () => {
  it('gives the defaults when nothing usable is stored', () => {
    assert.deepEqual(loadPlayerNames(), DEFAULTS);
    for (const stored of ['not json', '{"0":"Ann"}', '"Ann"', 'null', '42']) {
      storage.items.set(KEY, stored);
      assert.deepEqual(loadPlayerNames(), DEFAULTS, stored);
    }
  });

  it('keeps the stored names, defaulting the unusable ones', () => {
    storage.items.set(
      KEY,
      JSON.stringify(['  Ann ', 5, null, 'x'.repeat(30), 'Eve', 'Fay'])
    );
    assert.deepEqual(loadPlayerNames(), [
      'Ann',
      'Player 2',
      'Player 3',
      'x'.repeat(20),
    ]);
    storage.items.set(KEY, JSON.stringify(['', '   ']));
    assert.deepEqual(loadPlayerNames(), DEFAULTS);
  });

  it('gives the defaults when the storage throws', () => {
    storage.items.set(KEY, JSON.stringify(['Ann']));
    storage.failing = true;
    assert.deepEqual(loadPlayerNames(), DEFAULTS);
  });
});

describe('savePlayerNames', () => {
  it('merges the names used into the four remembered', () => {
    savePlayerNames(['Ann', 'Bob']);
    assert.deepEqual(loadPlayerNames(), ['Ann', 'Bob', 'Player 3', 'Player 4']);
    savePlayerNames(['Cy']);
    assert.deepEqual(loadPlayerNames(), ['Cy', 'Bob', 'Player 3', 'Player 4']);
    savePlayerNames(['A', 'B', 'C', 'D', 'E']);
    const stored = JSON.parse(storage.items.get(KEY)!) as string[];
    assert.equal(stored.length, MAX_PLAYERS);
    assert.deepEqual(stored, ['A', 'B', 'C', 'D']);
  });

  it('does not throw when the storage does (private mode, full)', () => {
    storage.failing = true;
    assert.doesNotThrow(() => savePlayerNames(['Ann']));
    storage.failing = false;
    assert.deepEqual(loadPlayerNames(), DEFAULTS);
  });
});

describe("player 1: the profile's name (Cricket)", () => {
  it('is the profile name, or "You" without one', () => {
    assert.equal(defaultName(0, 'Robin Hood'), 'Robin Hood');
    assert.equal(defaultName(0, '  Robin  '), 'Robin');
    assert.equal(defaultName(0, ''), 'You');
    assert.equal(defaultName(0, '   '), 'You');
    assert.equal(defaultName(0), 'You');
    // Never longer than a player's name may be
    assert.equal(defaultName(0, 'x'.repeat(50)), 'x'.repeat(20));
    // The other players keep their defaults
    assert.equal(defaultName(1, 'Robin'), 'Player 2');
  });

  it('a new game starts with the profile name for player 1', () => {
    assert.deepEqual(loadPlayerNames('Robin'), [
      'Robin',
      'Player 2',
      'Player 3',
      'Player 4',
    ]);
    // Over the names used last (the "You" stored before, or another name)
    savePlayerNames(['You', 'Bob']);
    assert.deepEqual(loadPlayerNames('Robin'), [
      'Robin',
      'Bob',
      'Player 3',
      'Player 4',
    ]);
    savePlayerNames(['Ann', 'Bob']);
    assert.deepEqual(loadPlayerNames('Robin').slice(0, 2), ['Robin', 'Bob']);
    // No profile name: the name used last
    assert.deepEqual(loadPlayerNames('').slice(0, 2), ['Ann', 'Bob']);
  });

  it('an emptied player 1 field falls back to the profile name', () => {
    assert.deepEqual(cleanNames(['', 'Bob'], 2, 'Robin'), ['Robin', 'Bob']);
    assert.deepEqual(cleanNames(['  ', 'Bob'], 2), ['You', 'Bob']);
  });
});
