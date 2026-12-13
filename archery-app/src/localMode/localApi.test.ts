/**
 * The profile API in local mode (this file is the archery build), on
 * fake-indexeddb: the name is the shared user's, and the profile still
 * works from the sport's own row while the shared user's database fails to
 * open (a full disk, a browser bug), then picks the shared user up again.
 */
import 'fake-indexeddb/auto';
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { SHARED_STORAGE } from '../sport/sport';
import { webcrypto } from 'node:crypto';

// Browsers (and Node 19+) have crypto; Node 18, in CI's matrix, does not
globalThis.crypto ??= webcrypto as Crypto;

// The shared user's database fails to open while `sharedFails` is set; the
// sport's own database works
const real = globalThis.indexedDB;
let sharedFails = true;
globalThis.indexedDB = new Proxy(real, {
  get(target, prop) {
    if (prop === 'open') {
      return (name: string, version?: number) => {
        if (name !== SHARED_STORAGE.userDb || !sharedFails) {
          return target.open(name, version);
        }
        const request = {
          error: new DOMException('Disk full', 'QuotaExceededError'),
        } as { error: DOMException; onerror?: () => void };
        setTimeout(() => request.onerror?.(), 0);
        return request;
      };
    }
    const value: unknown = Reflect.get(target, prop);
    return typeof value === 'function' ? value.bind(target) : value;
  },
});

const { profileApi } = await import('./localApi');
const { indexedDbSharedUserStore } = await import('./sharedUser');

const DEFAULTS = {
  defaultBowType: 'recurve',
  defaultDistance: { value: 18, label: '18m' },
  defaultTargetSize: '40cm',
} as const;

describe('local profile API and the shared user', () => {
  it("without the shared user: saves and shows the sport row's name", async () => {
    const saved = await profileApi.createOrUpdateProfile({
      displayName: 'Robin Hood',
      ...DEFAULTS,
    });
    assert.equal(saved.displayName, 'Robin Hood');
    assert.equal((await profileApi.getProfile())?.displayName, 'Robin Hood');
    assert.equal(await profileApi.getProfilePictureMetadata(), null);
  });

  it('once it opens: the row merges into it, and the shared name wins', async () => {
    sharedFails = false;
    assert.equal((await profileApi.getProfile())?.displayName, 'Robin Hood');
    const shared = indexedDbSharedUserStore();
    assert.equal((await shared.read()).profile?.displayName, 'Robin Hood');

    // Renamed in the other app
    await shared.update((current) => ({
      ...current,
      profile: { ...current.profile!, displayName: 'Maid Marian' },
    }));
    assert.equal((await profileApi.getProfile())?.displayName, 'Maid Marian');

    // Saved here: the shared user and the row
    await profileApi.createOrUpdateProfile({
      displayName: 'Robin',
      ...DEFAULTS,
    });
    assert.equal((await shared.read()).profile?.displayName, 'Robin');
    assert.equal((await profileApi.getProfile())?.displayName, 'Robin');
  });
});
