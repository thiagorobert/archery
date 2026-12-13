/**
 * The shared user in IndexedDB (fake-indexeddb), with an archery and a darts
 * backend on one device: each app's start merges its sport's own profile
 * and moves its user row to the shared id, in either order, at the same
 * time (two tabs), after a reload part way, and again. Every session stays.
 */
import 'fake-indexeddb/auto';
import { beforeEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  LocalBackend,
  createMemoryStore,
} from '@shared/localBackend/localBackend';
import {
  indexedDbSharedUserStore,
  syncSharedUser,
  type SharedUserStore,
  type SyncOptions,
} from './sharedUser';
import type { StoredProfilePicture } from './indexedDbStore';
import { SHARED_STORAGE } from '../sport/sport';

let counter = 0;
const newId = () => `id-${++counter}`;
let clock = 1_700_000_000_000;
const now = () => (clock += 1000);

const PHOTO: StoredProfilePicture = {
  id: 'archery-photo',
  blob: new Blob(['jpeg bytes']),
  mimeType: 'image/webp',
  fileSize: 10,
  width: 400,
  height: 300,
  createdAt: 1,
  updatedAt: 2,
};

/** A sport's data from before sharing: its user row and two sessions */
async function legacyBackend(name: string): Promise<LocalBackend> {
  const backend = new LocalBackend({
    store: createMemoryStore(),
    newId,
    now,
  });
  if (name) {
    await backend.createOrUpdateProfile({
      displayName: name,
      defaultBowType: 'barebow',
      defaultDistance: { value: 30, label: '30m' },
      defaultTargetSize: '80cm',
    });
  } else {
    await backend.getProfile();
  }
  for (let i = 0; i < 2; i++) {
    const session = await backend.createSession();
    await backend.updateSession(session.id, { isComplete: true });
  }
  return backend;
}

interface Device {
  store: SharedUserStore;
  archery: LocalBackend;
  darts: LocalBackend;
  archeryPhoto: StoredProfilePicture | null;
}

/** Archery with a named profile and a photo, darts with sessions */
async function device(archeryName = 'Robin Hood'): Promise<Device> {
  return {
    store: indexedDbSharedUserStore(),
    archery: await legacyBackend(archeryName),
    darts: await legacyBackend(''),
    archeryPhoto: archeryName ? PHOTO : null,
  };
}

/** One app starting on the device */
function start(
  d: Device,
  sport: 'archery' | 'darts',
  overrides: Partial<SyncOptions> = {}
) {
  return syncSharedUser({
    sport,
    store: d.store,
    backend: sport === 'archery' ? d.archery : d.darts,
    loadSportPicture: async () => (sport === 'archery' ? d.archeryPhoto : null),
    newId,
    now,
    ...overrides,
  });
}

async function userIds(d: Device) {
  return [(await d.archery.userRow())?.id, (await d.darts.userRow())?.id];
}

async function sessionCounts(d: Device) {
  return [
    (await d.archery.getSessions()).total,
    (await d.darts.getSessions()).total,
  ];
}

/** Every write the store is asked for */
function counting(store: SharedUserStore) {
  const counted = {
    updates: 0,
    read: () => store.read(),
    update: (change: Parameters<SharedUserStore['update']>[0]) => {
      counted.updates += 1;
      return store.update(change);
    },
  };
  return counted;
}

beforeEach(async () => {
  await new Promise<void>((resolve, reject) => {
    const request = indexedDB.deleteDatabase(SHARED_STORAGE.userDb);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
});

describe('syncSharedUser', () => {
  it('archery first: its profile is shared, darts adopts it', async () => {
    const d = await device();
    const archeryId = (await d.archery.userRow())!.id;
    const archeryRow = await d.archery.userRow();

    const profile = await start(d, 'archery');
    assert.equal(profile.id, archeryId);
    assert.equal(profile.displayName, 'Robin Hood');
    // Archery's own row is untouched (its id is the shared one)
    assert.deepEqual(await d.archery.userRow(), archeryRow);

    await start(d, 'darts');
    assert.deepEqual(await userIds(d), [archeryId, archeryId]);
    const shared = await d.store.read();
    assert.equal(shared.profile?.displayName, 'Robin Hood');
    assert.equal(shared.picture?.id, 'archery-photo');
    assert.deepEqual(shared.profile?.merged, ['archery', 'darts']);
    assert.deepEqual(await sessionCounts(d), [2, 2]);
    // Archery's defaults stay archery's
    assert.equal((await d.archery.userRow())?.default_bow_type, 'barebow');
    assert.equal((await d.darts.userRow())?.default_bow_type, 'recurve');
  });

  it("darts first: archery's id still wins, and darts follows on its next start", async () => {
    const d = await device();
    const archeryId = (await d.archery.userRow())!.id;
    const dartsId = (await d.darts.userRow())!.id;

    assert.equal((await start(d, 'darts')).id, dartsId);
    assert.equal((await start(d, 'archery')).id, archeryId);
    // Darts' row still has its id until darts starts (or is focused) again
    assert.equal((await d.darts.userRow())?.id, dartsId);
    await start(d, 'darts');
    assert.deepEqual(await userIds(d), [archeryId, archeryId]);
    assert.equal((await d.store.read()).profile?.displayName, 'Robin Hood');
    assert.deepEqual(await sessionCounts(d), [2, 2]);
  });

  it('archery data without a profile, and darts data: nothing lost, one id', async () => {
    const d = await device('');
    const archeryId = (await d.archery.userRow())!.id;
    await start(d, 'darts');
    await start(d, 'archery');
    await start(d, 'darts');
    assert.deepEqual(await userIds(d), [archeryId, archeryId]);
    const shared = await d.store.read();
    assert.equal(shared.profile?.displayName, '');
    assert.equal(shared.picture, null);
    assert.deepEqual(await sessionCounts(d), [2, 2]);
  });

  it('a fresh device: a new id, used by both apps', async () => {
    const d: Device = {
      store: indexedDbSharedUserStore(),
      archery: new LocalBackend({ store: createMemoryStore(), newId, now }),
      darts: new LocalBackend({ store: createMemoryStore(), newId, now }),
      archeryPhoto: null,
    };
    const profile = await start(d, 'archery');
    await start(d, 'darts');
    // The rows are created later, with the shared id
    await d.archery.createInitialSession();
    await d.darts.createSession();
    assert.deepEqual(await userIds(d), [profile.id, profile.id]);
  });

  it('two tabs (archery and darts) upgrading at the same time', async () => {
    for (let round = 0; round < 5; round++) {
      const d = await device();
      const archeryId = (await d.archery.userRow())!.id;
      // Each order of the two transactions
      const tabs =
        round % 2
          ? [start(d, 'archery'), start(d, 'darts')]
          : [start(d, 'darts'), start(d, 'archery')];
      await Promise.all(tabs);
      const shared = await d.store.read();
      assert.equal(shared.profile?.id, archeryId);
      assert.equal(shared.profile?.displayName, 'Robin Hood');
      assert.equal(shared.picture?.id, 'archery-photo');
      assert.deepEqual([...shared.profile!.merged].sort(), [
        'archery',
        'darts',
      ]);
      // A tab that adopted darts' id first follows on its next start
      await Promise.all([start(d, 'archery'), start(d, 'darts')]);
      assert.deepEqual(await userIds(d), [archeryId, archeryId]);
      assert.deepEqual(await sessionCounts(d), [2, 2]);
      await new Promise<void>((resolve) => {
        const r = indexedDB.deleteDatabase(SHARED_STORAGE.userDb);
        r.onsuccess = () => resolve();
      });
    }
  });

  it('a reload after the merge, before the row moved: the next start finishes', async () => {
    const d = await device();
    const archeryId = (await d.archery.userRow())!.id;
    const dartsId = (await d.darts.userRow())!.id;
    await start(d, 'archery');
    // Darts merges, then "reloads" before its row has moved
    await assert.rejects(
      start(d, 'darts', {
        backend: {
          userRow: () => d.darts.userRow(),
          setUserId: async () => {
            throw new Error('reload');
          },
        },
      })
    );
    assert.equal((await d.darts.userRow())?.id, dartsId);
    assert.ok((await d.store.read()).profile?.merged.includes('darts'));

    const store = counting(d.store);
    await start(d, 'darts', { store });
    assert.equal(store.updates, 0, 'merged once only');
    assert.deepEqual(await userIds(d), [archeryId, archeryId]);
  });

  it('a reload during the merge leaves nothing half written', async () => {
    const d = await device();
    // The transaction aborts part way (the change throws after reading)
    await assert.rejects(
      start(d, 'archery', {
        store: {
          read: () => d.store.read(),
          update: (change) =>
            d.store.update((current) => {
              change(current);
              throw new Error('reload');
            }),
        },
      })
    );
    assert.deepEqual(await d.store.read(), { profile: null, picture: null });

    await start(d, 'archery');
    const shared = await d.store.read();
    assert.equal(shared.profile?.displayName, 'Robin Hood');
    assert.equal(shared.picture?.id, 'archery-photo');
  });

  it('runs again with no change: no write, the same user', async () => {
    const d = await device();
    const first = await start(d, 'archery');
    await start(d, 'darts');
    const store = counting(d.store);
    const again = await start(d, 'archery', { store });
    await start(d, 'darts', { store });
    assert.equal(store.updates, 0);
    assert.equal(again.id, first.id);
  });

  it('a name changed in darts later is not overwritten by archery', async () => {
    const d = await device();
    await start(d, 'darts');
    await d.store.update((current) => ({
      ...current,
      profile: { ...current.profile!, displayName: 'Rob', updatedAt: now() },
    }));
    await start(d, 'archery');
    const shared = await d.store.read();
    assert.equal(shared.profile?.displayName, 'Rob');
    // Archery's photo fills the one darts did not have
    assert.equal(shared.picture?.id, 'archery-photo');
  });

  it('stores the photo as a blob, and can remove it', async () => {
    const d = await device();
    await start(d, 'archery');
    const stored = (await d.store.read()).picture!;
    assert.equal(await stored.blob.text(), 'jpeg bytes');
    await d.store.update((current) => ({ ...current, picture: null }));
    assert.equal((await d.store.read()).picture, null);
    assert.equal((await d.store.read()).profile?.displayName, 'Robin Hood');
  });

  it('gives up on a database that never opens, instead of waiting for ever', async () => {
    const real = globalThis.indexedDB;
    // An open request that never answers (a WebKit bug, a blocked upgrade)
    globalThis.indexedDB = {
      open: () => ({}) as IDBOpenDBRequest,
    } as unknown as IDBFactory;
    try {
      const store = indexedDbSharedUserStore({ openTimeoutMs: 50 });
      await assert.rejects(store.read(), /did not open in 50 ms/);
    } finally {
      globalThis.indexedDB = real;
    }
  });
});
