/**
 * The darts store against the real in-browser backend (in memory), with
 * failed saves: a failure never leaves later changes working on a stale
 * session (turns shifted, a game with darts deleted), and a chosen aim
 * stays with the visit it was chosen for.
 */
import { beforeEach, describe, it, mock } from 'node:test';
import assert from 'node:assert/strict';
import { createDartsStore } from './dartsStore';
import { testBackend, throwDarts } from './dartsTestBackend';
import { gameView } from './game';
import { dartsStats } from './stats';
import { bedLabel } from './board';
import type { DartsSession, GameConfig } from './types';

const DUEL: GameConfig = { mode: 'cricket', players: ['You', 'Bob'] };

function harness() {
  const test = testBackend();
  const shown: (DartsSession | null)[] = [];
  const errors: (string | null)[] = [];
  const store = createDartsStore(test.backend, {
    onSession: (s) => shown.push(s),
    onError: (e) => errors.push(e),
  });
  return {
    ...test,
    store,
    errors,
    /** The session on screen */
    shown: () => shown[shown.length - 1] ?? null,
    stored: async (id: string) =>
      (await test.backend.getSession(id)) as DartsSession,
  };
}

const visitsOf = (session: DartsSession) =>
  [...session.ends].sort((a, b) => a.endNumber - b.endNumber);

beforeEach(() => {
  // The store logs each failure
  mock.method(console, 'error', () => {});
});

describe('dartsStore', () => {
  it('a failed save mid-turn does not shift the turns', async () => {
    const h = harness();
    h.store.startGame(DUEL);
    throwDarts(h.store, ['T20', 'T20', 'T20']);
    await h.store.settled();
    // Bob's first dart: its visit is created, storing the dart fails
    h.fail('addArrow');
    throwDarts(h.store, ['T19']);
    await h.store.settled();
    assert.equal(h.errors.at(-1), 'Could not save the last change.');
    // The screen shows what is stored: the new (empty) visit is Bob's
    assert.equal(h.shown()!.ends.length, 2);
    assert.equal(gameView(h.shown()).cricket!.current, 1);

    // Bob taps again: the dart goes into that visit, not a third one
    throwDarts(h.store, ['T19']);
    await h.store.settled();
    assert.equal(h.errors.at(-1), null);
    const stored = await h.stored(h.shown()!.id);
    const visits = visitsOf(stored);
    assert.deepEqual(
      visits.map((v) => v.arrows.length),
      [3, 1]
    );
    assert.deepEqual(
      visits.map((v) => v.visit?.player),
      [0, 1]
    );
    assert.equal(gameView(stored).cricket!.current, 1);
    // The owner's darts are the owner's only
    assert.equal(dartsStats([stored]).darts, 3);
  });

  it('switching games keeps a game whose darts were stored but not shown', async () => {
    const h = harness();
    h.store.startGame(DUEL);
    await h.store.settled();
    const id = h.shown()!.id;
    // The first dart is stored; recording its visit fails, and so does
    // reading the session back: the screen still shows no darts
    h.fail('updateEnd');
    h.fail('getSession', { skip: 1 });
    throwDarts(h.store, ['T20']);
    await h.store.settled();
    assert.equal(h.shown()!.arrowCount, 0);
    assert.equal((await h.stored(id)).arrowCount, 1);

    // Another game: the stored dart decides, so the game is kept (finished),
    // not deleted as an empty one
    h.store.startGame({ mode: 'practice' });
    await h.store.settled();
    const kept = await h.stored(id);
    assert.equal(kept.isComplete, true);
    assert.equal(kept.arrowCount, 1);
    assert.equal(h.shown(), null);
  });

  it('switching games drops a game with no darts', async () => {
    const h = harness();
    h.store.startGame(DUEL);
    await h.store.settled();
    const id = h.shown()!.id;
    h.store.startGame({ mode: 'practice' });
    await h.store.settled();
    const { sessions } = await h.backend.getSessions({});
    assert.equal(
      sessions.some((s) => s.id === id),
      false
    );
  });

  it("an aim chosen for a visit does not carry over to the next player's first dart", async () => {
    const h = harness();
    h.store.startGame(DUEL);
    throwDarts(h.store, ['T20', 'T20']);
    await h.store.settled();
    const view = gameView(h.shown());
    assert.equal(bedLabel(view.cricket!.aim), 'T19');
    // You choose the bull for your third dart. Your third dart and Bob's
    // first are tapped before the screen catches up: both carry the choice.
    const bull = {
      bed: { segment: 25, multiplier: 2 as const },
      key: view.cricket!.aimKey,
    };
    throwDarts(h.store, ['Miss', 'T19'], bull);
    await h.store.settled();
    const darts = visitsOf(await h.stored(h.shown()!.id)).flatMap(
      (v) => v.arrows
    );
    const aims = darts.map((d) => bedLabel(d.dart!.aim!));
    // Yours: the bull; Bob's: his own suggestion (T20)
    assert.deepEqual(aims, ['T20', 'T19', 'Bull', 'T20']);
  });

  it('resumes the latest unfinished game', async () => {
    const h = harness();
    h.store.startGame(DUEL);
    throwDarts(h.store, ['T20']);
    await h.store.settled();
    const id = h.shown()!.id;
    // The app opened again
    const resumed: (DartsSession | null)[] = [];
    const reopened = createDartsStore(h.backend, {
      onSession: (s) => resumed.push(s),
      onError: () => {},
    });
    await reopened.resume();
    assert.equal(resumed.at(-1)?.id, id);
    assert.equal(resumed.at(-1)?.arrowCount, 1);
  });
});
