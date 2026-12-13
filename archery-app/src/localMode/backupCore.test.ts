/**
 * Backups and the shared user: export → JSON file → parseBackup → import,
 * on this device or another. The sessions import into this sport; the
 * shared name and photo travel with them, an older backup never wipes them,
 * and another profile only replaces this device's when the user chooses.
 */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  LocalBackend,
  createMemoryStore,
} from '@shared/localBackend/localBackend';
import {
  backupProfileKind,
  buildBackup,
  importBackup,
  type BackupStorage,
} from './backupCore';
import { BACKUP_FORMAT, parseBackup, type LocalBackup } from './backupFormat';
import {
  memorySharedUserStore,
  syncSharedUser,
  type SharedUserStore,
} from './sharedUser';
import type { StoredProfilePicture } from './indexedDbStore';
import type { OfflinePicture } from '../utils/offlineStorage';
import { storageNamesFor } from '../sport/sport';

let counter = 0;
const newId = () => `id-${++counter}`;
let clock = 1_700_000_000_000;
const now = () => (clock += 1000);

async function toDataUrl(blob: Blob): Promise<string> {
  const base64 = Buffer.from(await blob.arrayBuffer()).toString('base64');
  return `data:${blob.type};base64,${base64}`;
}

async function toBlob(dataUrl: string): Promise<Blob> {
  const [head, base64] = dataUrl.split(',');
  const type = /^data:([^;]*)/.exec(head!)![1];
  return new Blob([Buffer.from(base64!, 'base64')], { type });
}

function photo(id: string, bytes: string): StoredProfilePicture {
  return {
    id,
    blob: new Blob([bytes], { type: 'image/webp' }),
    mimeType: 'image/webp',
    fileSize: bytes.length,
    width: 400,
    height: 300,
    createdAt: 1,
    updatedAt: 2,
  };
}

interface Device {
  backend: LocalBackend;
  shared: SharedUserStore;
  /** This sport's own photo from before sharing */
  sportPicture: StoredProfilePicture | null;
  endPictures: OfflinePicture[];
  storage: BackupStorage;
}

/** A device with this sport's app started (its shared user set up) */
async function newDevice(): Promise<Device> {
  const backend = new LocalBackend({ store: createMemoryStore(), newId, now });
  const shared = memorySharedUserStore();
  const device: Device = {
    backend,
    shared,
    sportPicture: null,
    endPictures: [],
    storage: {
      backend,
      readSharedUser: () => shared.read(),
      updateSharedUser: (change) => shared.update(change),
      loadSportPicture: async () => device.sportPicture,
      getEndPictures: async () => device.endPictures,
      replaceEndPictures: async (pictures) => {
        device.endPictures = pictures;
      },
      toDataUrl,
      toBlob,
      newId,
      now,
    },
  };
  await syncSharedUser({
    sport: 'archery',
    store: shared,
    backend,
    loadSportPicture: async () => null,
    newId,
    now,
  });
  return device;
}

/** Set the profile the way the app does: shared name and photo */
async function setProfile(
  d: Device,
  name: string,
  picture: StoredProfilePicture | null
) {
  await d.shared.update((current) => ({
    profile: { ...current.profile!, displayName: name, updatedAt: now() },
    picture,
  }));
  await d.backend.createOrUpdateProfile({
    displayName: name,
    defaultBowType: 'compound',
    defaultDistance: { value: 50, label: '50m' },
    defaultTargetSize: '80cm',
  });
}

/** Two complete sessions with an end picture */
async function practise(d: Device) {
  for (let i = 0; i < 2; i++) {
    const { session, initialEnd } = await d.backend.createInitialSession();
    await d.backend.addArrow(initialEnd.id, {
      x: 0,
      y: 0,
      score: 10,
      isX: true,
      isMiss: false,
      timestamp: 1,
    });
    await d.backend.updateSession(session.id, { isComplete: true });
    d.endPictures.push({
      id: `pic-${session.id}`,
      endId: initialEnd.id,
      sessionId: session.id,
      blob: new Blob(['end photo'], { type: 'image/jpeg' }),
      mimeType: 'image/jpeg',
      fileSize: 9,
      createdAt: 1,
      isSynced: true,
    });
  }
}

/** A backup as made before the user was shared: no sharedUser field */
function withoutSharedUser(backup: LocalBackup): Partial<LocalBackup> {
  const old: Partial<LocalBackup> = { ...backup };
  delete old.sharedUser;
  return old;
}

/** Export, and read the file back the way Import does */
async function exportFile(d: Device): Promise<LocalBackup> {
  return parseBackup(JSON.stringify(await buildBackup(d.storage)));
}

describe('backups and the shared user', () => {
  it('include the shared profile: id, name and photo', async () => {
    const d = await newDevice();
    await setProfile(d, 'Robin Hood', photo('p1', 'robin'));
    await practise(d);
    const backup = await exportFile(d);
    const shared = await d.shared.read();
    assert.equal(backup.format, BACKUP_FORMAT);
    assert.deepEqual(backup.sharedUser, {
      id: shared.profile!.id,
      displayName: 'Robin Hood',
      createdAt: shared.profile!.createdAt,
      updatedAt: shared.profile!.updatedAt,
    });
    // Older versions read the name from the user row, the photo from here
    assert.equal(backup.data.user?.display_name, 'Robin Hood');
    assert.equal(backup.data.user?.id, shared.profile!.id);
    assert.equal(backup.profilePicture?.id, 'p1');
    assert.equal(backup.data.sessions.length, 2);
    assert.equal(backup.endPictures.length, 2);
  });

  it('the user row in the file has the shared name, also one set in the other app', async () => {
    const d = await newDevice();
    await setProfile(d, 'Robin Hood', null);
    // Renamed in the other app: the shared name changes, this row doesn't
    await d.shared.update((current) => ({
      ...current,
      profile: { ...current.profile!, displayName: 'Maid Marian' },
    }));
    assert.equal((await d.backend.userRow())?.display_name, 'Robin Hood');
    const backup = await exportFile(d);
    assert.equal(backup.sharedUser?.displayName, 'Maid Marian');
    // What older versions (and a rolled back app) read
    assert.equal(backup.data.user?.display_name, 'Maid Marian');
  });

  it('round trip to a new device: sessions, name and photo; its own id', async () => {
    const a = await newDevice();
    await setProfile(a, 'Robin Hood', photo('p1', 'robin'));
    await practise(a);
    const backup = await exportFile(a);

    const b = await newDevice();
    const bId = (await b.shared.read()).profile!.id;
    assert.equal((await backupProfileKind(b.storage, backup)).kind, 'fill');
    await importBackup(b.storage, backup);

    const shared = await b.shared.read();
    assert.equal(shared.profile?.id, bId);
    assert.equal(shared.profile?.displayName, 'Robin Hood');
    assert.equal(await shared.picture?.blob.text(), 'robin');
    const data = await b.backend.exportData();
    assert.deepEqual(
      data.sessions.map((s) => s.id),
      backup.data.sessions.map((s) => s.id)
    );
    assert.equal(data.arrows.length, 2);
    // This device's user row: its id, the imported defaults, the name
    assert.equal(data.user?.id, bId);
    assert.equal(data.user?.default_bow_type, 'compound');
    assert.equal(data.user?.display_name, 'Robin Hood');
    assert.equal(b.endPictures.length, 2);
    assert.equal(await b.endPictures[0]!.blob.text(), 'end photo');

    // And back again: the same file
    const again = await exportFile(b);
    assert.deepEqual(again.data.sessions, backup.data.sessions);
    assert.equal(again.sharedUser?.displayName, 'Robin Hood');
  });

  it('restoring on the same device changes nothing about the profile', async () => {
    const d = await newDevice();
    await setProfile(d, 'Robin Hood', photo('p1', 'robin'));
    await practise(d);
    const backup = await exportFile(d);
    const before = await d.shared.read();
    assert.equal((await backupProfileKind(d.storage, backup)).kind, 'none');
    await importBackup(d.storage, backup);
    assert.deepEqual((await d.shared.read()).profile, before.profile);
  });

  it('an older backup (no shared profile) never wipes the current one', async () => {
    // A darts backup or an archery one without a profile: no name, no photo
    const old = await newDevice();
    await practise(old);
    const backup = parseBackup(
      JSON.stringify(withoutSharedUser(await buildBackup(old.storage)))
    );
    assert.equal(backup.sharedUser, null);

    const d = await newDevice();
    await setProfile(d, 'Robin Hood', photo('p1', 'robin'));
    const before = await d.shared.read();
    assert.equal((await backupProfileKind(d.storage, backup)).kind, 'none');
    for (const profile of ['keep', 'backup'] as const) {
      await importBackup(d.storage, backup, { profile });
      const after = await d.shared.read();
      assert.deepEqual(after.profile, before.profile);
      assert.equal(after.picture?.id, 'p1');
      assert.equal((await d.backend.getSessions()).total, 2);
      assert.equal(
        (await d.backend.userRow())?.display_name,
        'Robin Hood',
        'the row keeps the shared name'
      );
    }
  });

  it('an older archery backup with its own name fills a new device', async () => {
    const old = await newDevice();
    await setProfile(old, 'Marian', null);
    await practise(old);
    const backup = parseBackup(
      JSON.stringify(withoutSharedUser(await buildBackup(old.storage)))
    );

    const d = await newDevice();
    await importBackup(d.storage, backup);
    assert.equal((await d.shared.read()).profile?.displayName, 'Marian');
  });

  it("another profile: kept unless the user takes the backup's", async () => {
    const other = await newDevice();
    await setProfile(other, 'Marian', photo('p2', 'marian'));
    await practise(other);
    const backup = await exportFile(other);

    for (const choice of ['keep', 'backup'] as const) {
      const d = await newDevice();
      await setProfile(d, 'Robin Hood', photo('p1', 'robin'));
      const id = (await d.shared.read()).profile!.id;
      const { kind, current, incoming } = await backupProfileKind(
        d.storage,
        backup
      );
      assert.equal(kind, 'conflict');
      assert.equal(current.displayName, 'Robin Hood');
      assert.equal(incoming.displayName, 'Marian');

      await importBackup(d.storage, backup, { profile: choice });
      const shared = await d.shared.read();
      const name = choice === 'keep' ? 'Robin Hood' : 'Marian';
      assert.equal(shared.profile?.displayName, name);
      assert.equal(
        await shared.picture?.blob.text(),
        choice === 'keep' ? 'robin' : 'marian'
      );
      assert.equal(shared.profile?.id, id);
      // The sessions are the backup's either way
      assert.equal((await d.backend.getSessions()).total, 2);
      assert.equal((await d.backend.userRow())?.display_name, name);
      assert.equal((await d.backend.userRow())?.id, id);
    }
  });

  it('a backup only imports into its own sport', async () => {
    const d = await newDevice();
    await practise(d);
    const file = await buildBackup(d.storage);
    assert.equal(file.format, storageNamesFor('archery').backupFormat);
    assert.throws(
      () =>
        parseBackup(
          JSON.stringify({
            ...file,
            format: storageNamesFor('darts').backupFormat,
          })
        ),
      /not an AIrcherlog backup/
    );
  });

  it('a storage error leaves the sessions and the profile as they were', async () => {
    const other = await newDevice();
    await setProfile(other, 'Marian', photo('p2', 'marian'));
    await practise(other);
    const backup = await exportFile(other);

    const d = await newDevice();
    await setProfile(d, 'Robin Hood', photo('p1', 'robin'));
    const before = await d.backend.exportData();
    const shared = await d.shared.read();
    const failing: BackupStorage = {
      ...d.storage,
      backend: {
        exportData: () => d.backend.exportData(),
        replaceData: () => Promise.reject(new Error('QuotaExceededError')),
      },
    };
    await assert.rejects(
      importBackup(failing, backup, { profile: 'backup' }),
      /The data on this device is unchanged/
    );
    assert.deepEqual(await d.backend.exportData(), before);
    assert.deepEqual(await d.shared.read(), shared);
    assert.deepEqual(d.endPictures, []);
  });

  it('the shared user unavailable: export, the question and import still work', async () => {
    // Its database failed to open, so nothing was merged into it: the
    // sport's row and its own photo from before are the profile
    const d = await newDevice();
    await setProfile(d, 'Robin Hood', null);
    await practise(d);
    d.sportPicture = photo('legacy', 'old robin');
    const broken: BackupStorage = {
      ...d.storage,
      readSharedUser: () => Promise.reject(new Error('open failed')),
      updateSharedUser: () => Promise.reject(new Error('open failed')),
    };

    const backup = parseBackup(JSON.stringify(await buildBackup(broken)));
    assert.equal(backup.sharedUser, null);
    assert.equal(backup.data.user?.display_name, 'Robin Hood');
    assert.equal(backup.profilePicture?.id, 'legacy');
    assert.equal(backup.data.sessions.length, 2);
    assert.equal(backup.endPictures.length, 2);

    const other = await newDevice();
    await setProfile(other, 'Marian', photo('p2', 'marian'));
    await practise(other);
    const otherBackup = await exportFile(other);
    // Nothing to compare with: no question
    assert.equal((await backupProfileKind(broken, otherBackup)).kind, 'none');
    d.endPictures = [];
    await importBackup(broken, otherBackup);
    const data = await d.backend.exportData();
    assert.deepEqual(
      data.sessions.map((s) => s.id),
      otherBackup.data.sessions.map((s) => s.id)
    );
    assert.equal(data.user?.display_name, 'Marian', "the backup's name");
    assert.equal(d.endPictures.length, 2);
  });

  it('a damaged photo changes nothing', async () => {
    const d = await newDevice();
    await setProfile(d, 'Robin Hood', photo('p1', 'robin'));
    await practise(d);
    const backup = await exportFile(d);
    const before = await d.backend.exportData();
    await assert.rejects(
      importBackup(
        { ...d.storage, toBlob: () => Promise.reject(new Error('bad')) },
        backup
      ),
      /pictures in this backup are damaged/
    );
    assert.deepEqual(await d.backend.exportData(), before);
  });
});
