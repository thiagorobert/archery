/**
 * The darts build's backups carry the shared user too (VITE_SPORT=darts;
 * each test file runs in its own process, so this one is the darts build):
 * a darts backup round-trips its games and the shared name and photo, and
 * still only imports into darts.
 */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  LocalBackend,
  createMemoryStore,
} from '@shared/localBackend/localBackend';

(globalThis as { __SPORT__?: string }).__SPORT__ = 'darts';
const { buildBackup, importBackup, backupProfileKind } = await import(
  './backupCore'
);
const { parseBackup } = await import('./backupFormat');
const { memorySharedUserStore, syncSharedUser } = await import('./sharedUser');
const { SPORT, storageNamesFor } = await import('../sport/sport');

let counter = 0;
const newId = () => `id-${++counter}`;
const now = () => 1_700_000_000_000 + counter;

async function device() {
  const backend = new LocalBackend({ store: createMemoryStore(), newId, now });
  const shared = memorySharedUserStore();
  await syncSharedUser({
    sport: 'darts',
    store: shared,
    backend,
    loadSportPicture: async () => null,
    newId,
    now,
  });
  return {
    backend,
    shared,
    storage: {
      backend,
      readSharedUser: () => shared.read(),
      updateSharedUser: shared.update,
      loadSportPicture: async () => null,
      getEndPictures: async () => [],
      replaceEndPictures: async () => {},
      toDataUrl: async (blob: Blob) =>
        `data:${blob.type};base64,${Buffer.from(await blob.arrayBuffer()).toString('base64')}`,
      toBlob: async (url: string) =>
        new Blob([Buffer.from(url.split(',')[1]!, 'base64')], {
          type: 'image/webp',
        }),
      newId,
      now,
    },
  };
}

describe('darts backups and the shared user', () => {
  it('round-trip the games and the shared name and photo', async () => {
    assert.equal(SPORT, 'darts');
    const a = await device();
    await a.shared.update((current) => ({
      profile: { ...current.profile!, displayName: 'Robin', updatedAt: 5 },
      picture: {
        id: 'p1',
        blob: new Blob(['robin'], { type: 'image/webp' }),
        mimeType: 'image/webp',
        fileSize: 5,
        width: 1,
        height: 1,
        createdAt: 1,
        updatedAt: 1,
      },
    }));
    const game = await a.backend.createSession({
      game: { mode: 'cricket', players: ['Robin', 'Bob'] },
    });
    await a.backend.updateSession(game.id, { isComplete: true });

    const backup = parseBackup(JSON.stringify(await buildBackup(a.storage)));
    assert.equal(backup.format, storageNamesFor('darts').backupFormat);
    assert.equal(backup.sharedUser?.displayName, 'Robin');
    assert.equal(backup.profilePicture?.id, 'p1');

    const b = await device();
    assert.equal((await backupProfileKind(b.storage, backup)).kind, 'fill');
    await importBackup(b.storage, backup);
    const shared = await b.shared.read();
    assert.equal(shared.profile?.displayName, 'Robin');
    assert.equal(await shared.picture?.blob.text(), 'robin');
    const sessions = (await b.backend.exportData()).sessions;
    assert.deepEqual(sessions[0]?.game, {
      mode: 'cricket',
      players: ['Robin', 'Bob'],
    });

    // An archery backup is refused
    assert.throws(
      () =>
        parseBackup(
          JSON.stringify({
            ...backup,
            format: storageNamesFor('archery').backupFormat,
          })
        ),
      /not a Darts backup/
    );
  });
});
