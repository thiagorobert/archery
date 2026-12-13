/**
 * The IndexedDB store persists exactly what the local backend commits:
 * load() after commit(changes) equals applyLocalChanges(changes), including
 * deletes and the profile picture attachment (fake-indexeddb in Node).
 */
import 'fake-indexeddb/auto';
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  LocalBackend,
  applyLocalChanges,
  emptyLocalData,
  type LocalChange,
  type LocalData,
} from '@shared/localBackend/localBackend';
import { indexedDbStore, loadProfilePicture } from './indexedDbStore';

let counter = 0;
const newId = () => `id-${++counter}`;
let clock = 1_700_000_000_000;
const now = () => (clock += 1000);

function sorted<T extends { id: string }>(rows: T[]): T[] {
  return [...rows].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
}

async function assertStored(expected: LocalData): Promise<void> {
  const stored = await indexedDbStore.load();
  assert.deepEqual(stored.user, expected.user);
  assert.equal(stored.seq, expected.seq);
  for (const table of ['sessions', 'ends', 'arrows'] as const) {
    assert.deepEqual(
      sorted(stored[table] as Array<{ id: string }>),
      sorted(expected[table] as Array<{ id: string }>),
      table
    );
  }
}

describe('indexedDbStore', () => {
  it('stores what the backend commits, deletes included', async () => {
    const expected = emptyLocalData();
    const commits: LocalChange[][] = [];
    const backend = new LocalBackend({
      newId,
      now,
      store: {
        load: () => indexedDbStore.load(),
        async commit(changes) {
          commits.push(changes);
          await indexedDbStore.commit(changes);
          applyLocalChanges(expected, structuredClone(changes));
        },
      },
    });

    const { session, initialEnd } = await backend.createInitialSession();
    const a = await backend.addArrow(initialEnd.id, {
      x: 0.1,
      y: 0.2,
      score: 10,
      isX: true,
      isMiss: false,
      timestamp: 1,
    });
    await backend.addArrow(initialEnd.id, {
      x: 0.3,
      y: 0.1,
      score: 7,
      isX: false,
      isMiss: false,
      timestamp: 2,
    });
    await backend.removeArrow(a.id);
    await backend.finishEnd(session.id, initialEnd.id);
    // An empty end, dropped when the session completes (delete changes)
    await backend.createEnd(session.id, {});
    await backend.updateSession(session.id, { isComplete: true });
    assert.ok(
      commits.flat().some((c) => c.kind === 'delete' && c.table === 'ends')
    );
    await assertStored(expected);

    // A fresh backend over the same database sees the same data
    const reloaded = new LocalBackend({ newId, now, store: indexedDbStore });
    assert.deepEqual(
      await reloaded.getSession(session.id),
      await backend.getSession(session.id)
    );
  });

  it('replaceData writes rows and the profile picture together', async () => {
    const backend = new LocalBackend({ newId, now, store: indexedDbStore });
    const picture = {
      id: 'pic',
      blob: new Blob(['x'], { type: 'image/png' }),
      mimeType: 'image/png',
      fileSize: 1,
      width: 1,
      height: 1,
      createdAt: 1,
      updatedAt: 1,
    };
    await backend.replaceData(emptyLocalData(), [
      { kind: 'attachment', key: 'profilePicture', value: picture },
    ]);
    // An import without a user keeps the current one
    const stored = await indexedDbStore.load();
    assert.deepEqual(
      [stored.sessions, stored.ends, stored.arrows],
      [[], [], []]
    );
    assert.equal((await loadProfilePicture())?.id, 'pic');

    await backend.replaceData(emptyLocalData(), [
      { kind: 'attachment', key: 'profilePicture', value: null },
    ]);
    assert.equal(await loadProfilePicture(), null);
  });
});
