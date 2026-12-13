/**
 * Storage isolation between sports: /archery/ and /darts/ share an origin,
 * so every name either app stores data under must differ. Archery's names
 * are pinned: changing one would hide existing users' data.
 */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { SHARED_STORAGE, SPORT, STORAGE, storageNamesFor } from './sport';

describe('sport', () => {
  it('is archery outside a Vite build', () => {
    assert.equal(SPORT, 'archery');
    assert.deepEqual(STORAGE, storageNamesFor('archery'));
  });

  it('keeps archery storage names unchanged', () => {
    assert.deepEqual(storageNamesFor('archery'), {
      localDb: 'aircherlog-local',
      offlineDb: 'aIrcherlog-offline-data',
      pwaDb: 'aIrcherlog-pwa-storage',
      localNoteDismissedKey: 'aircherlog.localNoteDismissed',
      offlineIdMappingsKey: 'aircherlog-offline-id-mappings',
      playerNamesKey: 'aircherlog.playerNames',
      backupFormat: 'aircherlog-local-backup',
      backupFilePrefix: 'aircherlog-backup',
    });
  });

  it('gives darts its own name for everything', () => {
    const archery = storageNamesFor('archery');
    const darts = storageNamesFor('darts');
    assert.deepEqual(Object.keys(darts).sort(), Object.keys(archery).sort());
    const archeryNames = new Set(
      Object.values(archery).map((n) => n.toLowerCase())
    );
    for (const [key, name] of Object.entries(darts)) {
      // IndexedDB names are case-sensitive, but compare case-insensitively
      // anyway: a near-collision is a bug waiting to happen
      assert.ok(
        !archeryNames.has(name.toLowerCase()),
        `${key} (${name}) is also an archery name`
      );
      assert.match(name, /darts/, `${key} (${name}) has no darts prefix`);
    }
  });

  it('shares one user database and one device id between the sports', () => {
    // Pinned: renaming either would lose the user on every device
    assert.deepEqual(SHARED_STORAGE, {
      userDb: 'aircherlog-user',
      // Archery's historical key: the server-mode app keeps its device id
      deviceIdKey: 'aircherlog.deviceId',
    });
    // Neither sport stores anything else under these names
    for (const sport of ['archery', 'darts'] as const) {
      const names = new Set(
        Object.values(storageNamesFor(sport)).map((n) => n.toLowerCase())
      );
      for (const name of Object.values(SHARED_STORAGE)) {
        assert.ok(!names.has(name.toLowerCase()), `${sport} uses ${name}`);
      }
    }
    // Sport-neutral: no darts prefix (the archery build must not contain
    // darts names, nor the darts build archery's database names)
    assert.doesNotMatch(SHARED_STORAGE.userDb, /darts|aircherlog-local/i);
  });
});
