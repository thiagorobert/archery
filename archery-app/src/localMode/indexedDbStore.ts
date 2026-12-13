/**
 * IndexedDB persistence for local mode.
 *
 * Database "aircherlog-local": one object store per backend table
 * (sessions, ends, arrows), "meta" for the single user and the insertion
 * counter, and "profilePicture" for the profile picture blob this sport had
 * before the user (name and photo) was shared by both apps (sharedUser.ts).
 */
import {
  emptyLocalData,
  type LocalChange,
  type LocalData,
  type LocalStore,
} from '@shared/localBackend/localBackend';
import { STORAGE } from '../sport/sport';

const DB_NAME = STORAGE.localDb;
const DB_VERSION = 1;
const TABLES = ['sessions', 'ends', 'arrows'] as const;
const META = 'meta';
const PICTURE = 'profilePicture';

export interface StoredProfilePicture {
  id: string;
  blob: Blob;
  mimeType: string;
  fileSize: number;
  width: number;
  height: number;
  createdAt: number;
  updatedAt: number;
}

let dbPromise: Promise<IDBDatabase> | null = null;

function openDb(): Promise<IDBDatabase> {
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        for (const table of TABLES) {
          if (!db.objectStoreNames.contains(table)) {
            db.createObjectStore(table, { keyPath: 'id' });
          }
        }
        if (!db.objectStoreNames.contains(META)) db.createObjectStore(META);
        if (!db.objectStoreNames.contains(PICTURE)) {
          db.createObjectStore(PICTURE);
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    dbPromise.catch(() => {
      dbPromise = null;
    });
  }
  return dbPromise;
}

function requestResult<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function transactionDone(tx: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error ?? new Error('Transaction aborted'));
  });
}

export const indexedDbStore: LocalStore = {
  async load(): Promise<LocalData> {
    const db = await openDb();
    const tx = db.transaction([...TABLES, META], 'readonly');
    const [sessions, ends, arrows, user, seq] = await Promise.all([
      requestResult(tx.objectStore('sessions').getAll()),
      requestResult(tx.objectStore('ends').getAll()),
      requestResult(tx.objectStore('arrows').getAll()),
      requestResult(tx.objectStore(META).get('user')),
      requestResult(tx.objectStore(META).get('seq')),
    ]);
    const data = emptyLocalData();
    data.sessions = sessions;
    data.ends = ends;
    data.arrows = arrows;
    data.user = user ?? null;
    data.seq = typeof seq === 'number' ? seq : 1;
    return data;
  },

  async commit(changes: LocalChange[]): Promise<void> {
    const db = await openDb();
    const stores: string[] = [...TABLES, META];
    if (changes.some((c) => c.kind === 'attachment')) stores.push(PICTURE);
    const tx = db.transaction(stores, 'readwrite');
    for (const change of changes) {
      if (change.kind === 'attachment') {
        if (change.value) tx.objectStore(PICTURE).put(change.value, 'current');
        else tx.objectStore(PICTURE).delete('current');
      } else if (change.kind === 'user') {
        tx.objectStore(META).put(change.row, 'user');
      } else if (change.kind === 'seq') {
        tx.objectStore(META).put(change.value, 'seq');
      } else if (change.kind === 'delete') {
        tx.objectStore(change.table).delete(change.id);
      } else {
        tx.objectStore(change.table).put(change.row);
      }
    }
    await transactionDone(tx);
  },
};

/**
 * This sport's own profile picture, from before the user was shared by both
 * apps: merged into the shared user once (sharedUser.ts), and kept here as
 * it was. The app shows and saves the shared user's; this one only while
 * the shared user is unavailable (its database failed to open).
 */
export async function loadProfilePicture(): Promise<StoredProfilePicture | null> {
  const db = await openDb();
  const tx = db.transaction(PICTURE, 'readonly');
  const picture = await requestResult(tx.objectStore(PICTURE).get('current'));
  return (picture as StoredProfilePicture | undefined) ?? null;
}
