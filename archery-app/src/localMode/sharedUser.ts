/**
 * The user both apps share on this device (local mode), and its start-up.
 *
 * Database "aircherlog-user" (SHARED_STORAGE.userDb, the same name in the
 * archery and the darts build): object store "profile" holds the identity
 * (SharedProfile: id, name) and "picture" the photo, each under "current".
 * The rules are in sharedProfile.ts.
 *
 * On start, each app (ensureSharedUser):
 * 1. merges its own sport's profile into the shared user, once
 *    (mergeSportProfile), in one transaction: two tabs starting at once
 *    take turns, and a reload part way leaves either nothing or all of it;
 * 2. gives its sport's user row the shared id (LocalBackend.setUserId), and
 *    the device id too (adoptDeviceId). This runs on every start and focus,
 *    so a row whose id changed in the other app follows.
 */
import type { LocalBackend } from '@shared/localBackend/localBackend';
import { SHARED_STORAGE, SPORT } from '../sport/sport';
import { adoptDeviceId } from '../utils/deviceId';
import {
  loadProfilePicture,
  type StoredProfilePicture,
} from './indexedDbStore';
import { localBackend, newId } from './backendInstance';
import {
  mergeSportProfile,
  type SharedProfile,
  type SharedUser,
} from './sharedProfile';

const DB_NAME = SHARED_STORAGE.userDb;
const DB_VERSION = 1;
const PROFILE = 'profile';
const PICTURE = 'picture';
const KEY = 'current';

export interface SharedUserStore {
  read(): Promise<SharedUser>;
  /**
   * Read, change and write in one transaction. `change` returns the new
   * shared user, or null to write nothing. Resolves to what is stored.
   */
  update(
    change: (current: SharedUser) => SharedUser | null
  ): Promise<SharedUser>;
}

/**
 * How long opening the database may take. IndexedDB has had bugs where open
 * never answers (and a future upgrade could wait on another tab): the app
 * then goes on without the shared user (each sport's own row and photo)
 * rather than wait for ever.
 */
const OPEN_TIMEOUT_MS = 5000;

function openDb(timeoutMs: number): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      reject(new Error(`${DB_NAME} did not open in ${timeoutMs} ms`));
    }, timeoutMs);
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(PROFILE)) db.createObjectStore(PROFILE);
      if (!db.objectStoreNames.contains(PICTURE)) db.createObjectStore(PICTURE);
    };
    request.onsuccess = () => {
      clearTimeout(timer);
      const db = request.result;
      if (timedOut) {
        db.close();
        return;
      }
      // Let a newer version of the app (in another tab) upgrade it
      db.onversionchange = () => db.close();
      resolve(db);
    };
    request.onerror = () => {
      clearTimeout(timer);
      reject(request.error);
    };
  });
}

/**
 * The shared user in IndexedDB. Every call opens the database and closes it
 * when done, so it never holds a connection the other app waits on.
 */
export function indexedDbSharedUserStore({
  openTimeoutMs = OPEN_TIMEOUT_MS,
}: { openTimeoutMs?: number } = {}): SharedUserStore {
  function run(
    mode: IDBTransactionMode,
    change?: (current: SharedUser) => SharedUser | null
  ): Promise<SharedUser> {
    return openDb(openTimeoutMs).then(
      (db) =>
        new Promise<SharedUser>((resolve, reject) => {
          let result: SharedUser = { profile: null, picture: null };
          const tx = db.transaction([PROFILE, PICTURE], mode);
          const profiles = tx.objectStore(PROFILE);
          const pictures = tx.objectStore(PICTURE);
          const profileRequest = profiles.get(KEY);
          const pictureRequest = pictures.get(KEY);
          // Requests complete in order: both are read once the second is
          pictureRequest.onsuccess = () => {
            const current: SharedUser = {
              profile: (profileRequest.result as SharedProfile) ?? null,
              picture: (pictureRequest.result as StoredProfilePicture) ?? null,
            };
            result = current;
            const next = change?.(current);
            if (!next) return;
            if (next.profile) profiles.put(next.profile, KEY);
            if (next.picture !== current.picture) {
              if (next.picture) pictures.put(next.picture, KEY);
              else pictures.delete(KEY);
            }
            result = next;
          };
          tx.oncomplete = () => {
            db.close();
            resolve(result);
          };
          tx.onerror = () => {
            db.close();
            reject(tx.error);
          };
          tx.onabort = () => {
            db.close();
            reject(tx.error ?? new Error('Transaction aborted'));
          };
        })
    );
  }
  return {
    read: () => run('readonly'),
    update: (change) => run('readwrite', change),
  };
}

/** The shared user in memory (no IndexedDB: tests, unusual browsers) */
export function memorySharedUserStore(): SharedUserStore {
  let stored: SharedUser = { profile: null, picture: null };
  return {
    async read() {
      return stored;
    },
    async update(change) {
      const next = change(stored);
      if (next) stored = next;
      return stored;
    },
  };
}

export interface SyncOptions {
  sport: 'archery' | 'darts';
  store: SharedUserStore;
  backend: Pick<LocalBackend, 'userRow' | 'setUserId'>;
  /** This sport's own profile photo (from before sharing) */
  loadSportPicture: () => Promise<StoredProfilePicture | null>;
  newId: () => string;
  now: () => number;
}

/**
 * Merge this sport's own profile into the shared user (once), then give this
 * sport's user row the shared id. Safe to run again at any time.
 */
export async function syncSharedUser(
  options: SyncOptions
): Promise<SharedProfile> {
  const { sport, store, backend } = options;
  let shared = await store.read();
  if (!shared.profile?.merged.includes(sport)) {
    const [user, picture] = await Promise.all([
      backend.userRow(),
      options.loadSportPicture(),
    ]);
    shared = await store.update((current) =>
      mergeSportProfile(
        current,
        { sport, user, picture },
        options.newId,
        options.now()
      )
    );
  }
  const profile = shared.profile!;
  await backend.setUserId(profile.id);
  return profile;
}

// ---------------------------------------------------------------------------
// This app's shared user
// ---------------------------------------------------------------------------

let store: SharedUserStore | null = null;

function sharedStore(): SharedUserStore {
  if (!store) {
    store =
      typeof indexedDB !== 'undefined'
        ? indexedDbSharedUserStore()
        : memorySharedUserStore();
  }
  return store;
}

async function sync(): Promise<SharedProfile> {
  const profile = await syncSharedUser({
    sport: SPORT,
    store: sharedStore(),
    backend: localBackend(),
    loadSportPicture: () =>
      typeof indexedDB !== 'undefined'
        ? loadProfilePicture()
        : Promise.resolve(null),
    newId,
    now: () => Date.now(),
  });
  adoptDeviceId(profile.id);
  return profile;
}

let ready: Promise<SharedProfile> | null = null;

/**
 * Once per start, before any screen stores data: merge and adopt the shared
 * user. A failure is retried by the next call.
 */
export function ensureSharedUser(): Promise<SharedProfile> {
  if (!ready) {
    ready = sync();
    ready.catch(() => {
      ready = null;
    });
  }
  return ready;
}

/**
 * The shared user, as stored now (the other app may have changed it); this
 * sport's user row follows its id
 */
export async function readSharedUser(): Promise<SharedUser> {
  await ensureSharedUser();
  const shared = await sharedStore().read();
  if (shared.profile) {
    await localBackend().setUserId(shared.profile.id);
    adoptDeviceId(shared.profile.id);
  }
  return shared;
}

/** Change the shared user in one transaction */
export async function updateSharedUser(
  change: (current: SharedUser) => SharedUser | null
): Promise<SharedUser> {
  await ensureSharedUser();
  return sharedStore().update(change);
}
