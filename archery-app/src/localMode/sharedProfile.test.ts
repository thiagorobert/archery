/**
 * One user for archery and darts: how each sport's own profile (from before
 * sharing) merges into the shared user, in either order and again, and how
 * a backup's profile meets the device's.
 */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  applyProfileImport,
  mergeSportProfile,
  profileImportKind,
  type SharedUser,
  type SportProfile,
} from './sharedProfile';
import type { StoredProfilePicture } from './indexedDbStore';

let counter = 0;
const newId = () => `new-${++counter}`;
const NOW = 1_800_000_000_000;

function picture(id: string, updatedAt = 1): StoredProfilePicture {
  return {
    id,
    blob: new Blob([id]),
    mimeType: 'image/webp',
    fileSize: id.length,
    width: 1,
    height: 1,
    createdAt: 1,
    updatedAt,
  };
}

const EMPTY: SharedUser = { profile: null, picture: null };

/** Archery's profile: a name and a photo */
const ARCHERY: SportProfile = {
  sport: 'archery',
  user: {
    id: 'archery-user',
    display_name: 'Robin Hood',
    created_at: 100,
    updated_at: 200,
  },
  picture: picture('archery-photo'),
};

/** Darts' user row: no name (darts had no profile screen), no photo */
const DARTS: SportProfile = {
  sport: 'darts',
  user: { id: 'darts-user', display_name: '', created_at: 50, updated_at: 50 },
  picture: null,
};

function merge(current: SharedUser, own: SportProfile): SharedUser {
  return mergeSportProfile(current, own, newId, NOW) ?? current;
}

describe('mergeSportProfile', () => {
  it('archery first: its profile becomes the shared one; darts adopts it', () => {
    const afterArchery = merge(EMPTY, ARCHERY);
    assert.deepEqual(afterArchery.profile, {
      id: 'archery-user',
      displayName: 'Robin Hood',
      createdAt: 100,
      updatedAt: 200,
      idFrom: 'archery',
      merged: ['archery'],
    });
    assert.equal(afterArchery.picture?.id, 'archery-photo');

    const afterDarts = merge(afterArchery, DARTS);
    assert.equal(afterDarts.profile?.id, 'archery-user');
    assert.equal(afterDarts.profile?.displayName, 'Robin Hood');
    assert.equal(afterDarts.picture?.id, 'archery-photo');
    assert.deepEqual(afterDarts.profile?.merged, ['archery', 'darts']);
  });

  it("darts first: archery's id, name and photo still win", () => {
    const afterDarts = merge(EMPTY, DARTS);
    assert.equal(afterDarts.profile?.id, 'darts-user');
    assert.equal(afterDarts.profile?.idFrom, 'darts');
    assert.equal(afterDarts.profile?.displayName, '');

    const both = merge(afterDarts, ARCHERY);
    assert.equal(both.profile?.id, 'archery-user');
    assert.equal(both.profile?.idFrom, 'archery');
    assert.equal(both.profile?.displayName, 'Robin Hood');
    assert.equal(both.profile?.createdAt, 50);
    assert.equal(both.picture?.id, 'archery-photo');
    assert.deepEqual(both.profile?.merged, ['darts', 'archery']);
  });

  it('either order ends with the same user', () => {
    const a = merge(merge(EMPTY, ARCHERY), DARTS);
    const b = merge(merge(EMPTY, DARTS), ARCHERY);
    // The same id, name and photo (only the merge order and the earliest
    // creation time differ)
    for (const field of ['id', 'displayName', 'updatedAt', 'idFrom'] as const) {
      assert.equal(a.profile![field], b.profile![field], field);
    }
    assert.equal(a.picture, b.picture);
  });

  it('archery data without a profile, and darts data: one id, no name', () => {
    const blankArchery: SportProfile = {
      sport: 'archery',
      user: { ...ARCHERY.user!, display_name: '' },
      picture: null,
    };
    for (const order of [
      [blankArchery, DARTS],
      [DARTS, blankArchery],
    ]) {
      const shared = order.reduce(merge, EMPTY);
      assert.equal(shared.profile?.id, 'archery-user');
      assert.equal(shared.profile?.displayName, '');
      assert.equal(shared.profile?.updatedAt, 0);
      assert.equal(shared.picture, null);
    }
  });

  it('an app with no user row yet: a new id, or the other sport keeps its own', () => {
    const noArchery: SportProfile = {
      sport: 'archery',
      user: null,
      picture: null,
    };
    const fresh = merge(EMPTY, noArchery);
    assert.match(fresh.profile!.id, /^new-/);
    assert.equal(fresh.profile?.idFrom, 'new');
    // Darts' row does not replace it (only archery's id wins)
    assert.equal(merge(fresh, DARTS).profile?.id, fresh.profile!.id);
    // Darts first: its id stays
    assert.equal(
      merge(merge(EMPTY, DARTS), noArchery).profile?.id,
      'darts-user'
    );
  });

  it('a name or photo set in darts before archery merges is kept', () => {
    const afterDarts = merge(EMPTY, DARTS);
    const named: SharedUser = {
      profile: { ...afterDarts.profile!, displayName: 'Rob', updatedAt: 999 },
      picture: null,
    };
    const both = merge(named, ARCHERY);
    assert.equal(both.profile?.displayName, 'Rob');
    assert.equal(both.profile?.updatedAt, 999);
    // The photo was not set: archery's fills it in
    assert.equal(both.picture?.id, 'archery-photo');

    const withPhoto = merge(
      { ...named, picture: picture('darts-photo') },
      ARCHERY
    );
    assert.equal(withPhoto.picture?.id, 'darts-photo');
  });

  it('a sport is merged once: running again changes nothing', () => {
    const once = merge(EMPTY, ARCHERY);
    assert.equal(mergeSportProfile(once, ARCHERY, newId, NOW), null);
    // Even with other data in that sport's row since (the shared user wins)
    const renamed: SharedUser = {
      ...once,
      profile: { ...once.profile!, displayName: 'Marian' },
    };
    assert.equal(
      mergeSportProfile(
        renamed,
        { ...ARCHERY, user: { ...ARCHERY.user!, display_name: 'Old' } },
        newId,
        NOW
      ),
      null
    );
  });
});

describe('profileImportKind', () => {
  const robin = { displayName: 'Robin', picture: picture('p1') };

  it('nothing to do: no profile in the backup, or the same one', () => {
    assert.equal(
      profileImportKind(robin, { displayName: '', picture: null }),
      'none'
    );
    assert.equal(profileImportKind(robin, robin), 'none');
    assert.equal(
      profileImportKind(robin, { displayName: ' Robin ', picture: null }),
      'none'
    );
  });

  it('fills what the device has not set (a new device)', () => {
    assert.equal(
      profileImportKind({ displayName: '', picture: null }, robin),
      'fill'
    );
    assert.equal(
      profileImportKind({ displayName: 'Robin', picture: null }, robin),
      'fill'
    );
  });

  it('another name or another photo is a conflict', () => {
    assert.equal(
      profileImportKind(robin, { displayName: 'Marian', picture: null }),
      'conflict'
    );
    assert.equal(
      profileImportKind(robin, { displayName: '', picture: picture('p2') }),
      'conflict'
    );
    assert.equal(
      profileImportKind(robin, {
        displayName: 'Robin',
        picture: picture('p1', 2),
      }),
      'conflict'
    );
  });
});

describe('applyProfileImport', () => {
  const device: SharedUser = {
    profile: {
      id: 'device-user',
      displayName: 'Robin',
      createdAt: 1,
      updatedAt: 5,
      idFrom: 'archery',
      merged: ['archery', 'darts'],
    },
    picture: picture('mine'),
  };
  const backup = { displayName: 'Marian', picture: picture('theirs') };

  it("'keep' keeps this device's name and photo", () => {
    const next = applyProfileImport(device, backup, 'keep', newId, NOW);
    assert.deepEqual(next.profile, device.profile);
    assert.equal(next.picture?.id, 'mine');
  });

  it("'backup' takes the backup's, and keeps this device's id", () => {
    const next = applyProfileImport(device, backup, 'backup', newId, NOW);
    assert.equal(next.profile?.id, 'device-user');
    assert.equal(next.profile?.displayName, 'Marian');
    assert.equal(next.profile?.updatedAt, NOW);
    assert.equal(next.picture?.id, 'theirs');
  });

  it('an older backup (no name, no photo) never wipes the device profile', () => {
    for (const choice of ['keep', 'backup'] as const) {
      const next = applyProfileImport(
        device,
        { displayName: '', picture: null },
        choice,
        newId,
        NOW
      );
      assert.deepEqual(next.profile, device.profile);
      assert.equal(next.picture?.id, 'mine');
    }
  });

  it('fills a new device from the backup', () => {
    const fresh: SharedUser = {
      profile: { ...device.profile!, displayName: '', updatedAt: 0 },
      picture: null,
    };
    const next = applyProfileImport(fresh, backup, 'keep', newId, NOW);
    assert.equal(next.profile?.displayName, 'Marian');
    assert.equal(next.picture?.id, 'theirs');
    assert.equal(next.profile?.id, 'device-user');
  });
});
