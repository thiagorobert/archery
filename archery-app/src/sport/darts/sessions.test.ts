/**
 * Loading this device's sessions: every one (no cap, page by page), and the
 * solo cricket best loading only the solo cricket games in full.
 */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createDartsStore } from './dartsStore';
import { testBackend, throwDarts } from './dartsTestBackend';
import { listSessions, loadSessions, loadSoloBest } from './sessions';
import type { GameConfig } from './types';

const SOLO: GameConfig = { mode: 'cricket', players: ['You'] };
const CLOSE_OUT = ['T20', 'T19', 'T18', 'T17', 'T16', 'T15', 'Bull', '25'];

describe('listSessions', () => {
  it('lists every session, past one page', async () => {
    const { backend } = testBackend();
    for (let i = 0; i < 450; i++) {
      await backend.createSession({ game: { mode: 'practice' } });
    }
    const rows = await listSessions(backend);
    assert.equal(rows.length, 450);
    assert.equal(new Set(rows.map((s) => s.id)).size, 450);
    assert.equal((await loadSessions(backend)).length, 450);
  });
});

describe('loadSoloBest', () => {
  it('loads only the other finished solo cricket games', async () => {
    const test = testBackend();
    const store = createDartsStore(test.backend, {
      onSession: () => {},
      onError: () => {},
    });
    const play = async (game: GameConfig, darts: string[]) => {
      store.startGame(game);
      throwDarts(store, darts);
      await store.settled();
    };
    // Practice, 501 and a duel, finished; solo games: 9 and 8 darts, and
    // the one being played
    await play({ mode: 'practice' }, ['T20', 'T20', 'T20']);
    await play({ mode: 'x01', start: 501, doubleIn: false, doubleOut: true }, [
      'T20',
    ]);
    await play({ mode: 'cricket', players: ['You', 'Bob'] }, ['T20']);
    await play(SOLO, ['Miss', ...CLOSE_OUT]);
    await play(SOLO, CLOSE_OUT);
    await play(SOLO, ['T20']);
    store.finishSession();
    await store.settled();
    await play(SOLO, ['T20']);
    const { sessions } = await test.backend.getSessions({});
    const current = sessions[0]!.id;

    test.calls.clear();
    assert.equal(await loadSoloBest(test.backend, current), 8);
    // The two closed-out solo games, and the one ended by hand (complete,
    // not closed out): nothing else
    assert.equal(test.calls.get('getSession'), 3);
  });

  it('is null without another solo game closed out', async () => {
    const { backend } = testBackend();
    assert.equal(await loadSoloBest(backend, null), null);
  });
});
