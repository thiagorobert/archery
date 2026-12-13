/**
 * Offline Storage Utility
 *
 * Manages offline practice session data using IndexedDB.
 * Stores sessions, ends, and arrows locally when offline,
 * then syncs to backend when connectivity is restored.
 */

import { getSessionToken } from './api';
import { STORAGE } from '../sport/sport';
import type { TargetSize } from '../types/archery';

const DB_NAME = STORAGE.offlineDb;
const DB_VERSION = 2; // Incremented for pictures store

// Object store names
const STORES = {
  SESSIONS: 'sessions',
  ENDS: 'ends',
  ARROWS: 'arrows',
  PICTURES: 'pictures',
  SYNC_QUEUE: 'sync-queue',
} as const;

// Types for offline data
export interface OfflineSession {
  id: string;
  startTime: number;
  endTime?: number;
  totalScore: number;
  arrowCount: number;
  xCount: number;
  tenCount: number;
  average: number;
  isComplete: boolean;
  isSynced: boolean;
  lastModified: number;
  // start_time of the backend session, once it exists (the backend requires
  // end_time > start_time, and it may be created after the local end time)
  backendStartTime?: number;
  settings: {
    bowType: string;
    distance: string;
    targetSize: string;
    /** Round preset of the session (absent in records from older versions) */
    roundId?: string | null;
  };
  endIds: string[];
}

interface OfflineEnd {
  id: string;
  sessionId: string;
  endNumber: number;
  arrowIds: string[];
  isSynced: boolean;
  lastModified: number;
}

export interface OfflineArrow {
  id: string;
  endId: string;
  sessionId: string;
  score: number;
  isX: boolean;
  x: number;
  y: number;
  timestamp: number;
  isSynced: boolean;
  // Id of the arrow on the backend, once uploaded (lets undo delete exactly
  // this arrow there)
  backendId?: string;
  // Face the arrow was shot and scored on (sent with the upload, so the
  // backend scores it on the same face). Missing on arrows stored by older
  // releases.
  targetSize?: TargetSize;
}

export interface OfflinePicture {
  id: string;
  endId: string;
  sessionId: string;
  blob: Blob;
  mimeType: string;
  fileSize: number;
  width?: number;
  height?: number;
  createdAt: number;
  isSynced: boolean;
}

export interface SyncQueueItem {
  id: string;
  type: 'create-session' | 'add-arrow' | 'complete-session' | 'upload-picture';
  endpoint: string;
  method: 'POST' | 'PUT' | 'DELETE';
  data: unknown;
  timestamp: number;
  retryCount: number;
  lastError?: string;
  sessionToken?: string; // Track which session token this sync item belongs to
}

/**
 * Initialize the offline database
 */
function initDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;

      // Create sessions store
      if (!db.objectStoreNames.contains(STORES.SESSIONS)) {
        const sessionStore = db.createObjectStore(STORES.SESSIONS, {
          keyPath: 'id',
        });
        sessionStore.createIndex('isSynced', 'isSynced', { unique: false });
        sessionStore.createIndex('lastModified', 'lastModified', {
          unique: false,
        });
      }

      // Create ends store
      if (!db.objectStoreNames.contains(STORES.ENDS)) {
        const endStore = db.createObjectStore(STORES.ENDS, { keyPath: 'id' });
        endStore.createIndex('sessionId', 'sessionId', { unique: false });
        endStore.createIndex('isSynced', 'isSynced', { unique: false });
      }

      // Create arrows store
      if (!db.objectStoreNames.contains(STORES.ARROWS)) {
        const arrowStore = db.createObjectStore(STORES.ARROWS, {
          keyPath: 'id',
        });
        arrowStore.createIndex('endId', 'endId', { unique: false });
        arrowStore.createIndex('sessionId', 'sessionId', { unique: false });
        arrowStore.createIndex('isSynced', 'isSynced', { unique: false });
      }

      // Create pictures store
      if (!db.objectStoreNames.contains(STORES.PICTURES)) {
        const pictureStore = db.createObjectStore(STORES.PICTURES, {
          keyPath: 'id',
        });
        pictureStore.createIndex('endId', 'endId', { unique: false });
        pictureStore.createIndex('sessionId', 'sessionId', { unique: false });
        pictureStore.createIndex('isSynced', 'isSynced', { unique: false });
      }

      // Create sync queue store
      if (!db.objectStoreNames.contains(STORES.SYNC_QUEUE)) {
        const queueStore = db.createObjectStore(STORES.SYNC_QUEUE, {
          keyPath: 'id',
        });
        queueStore.createIndex('timestamp', 'timestamp', { unique: false });
        queueStore.createIndex('type', 'type', { unique: false });
      }
    };
  });
}

/**
 * Save a session to offline storage
 */
export async function saveSessionOffline(
  session: OfflineSession
): Promise<void> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORES.SESSIONS, 'readwrite');
    const store = transaction.objectStore(STORES.SESSIONS);
    const request = store.put(session);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

/**
 * Get a session from offline storage
 */
export async function getSessionOffline(
  sessionId: string
): Promise<OfflineSession | null> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORES.SESSIONS, 'readonly');
    const store = transaction.objectStore(STORES.SESSIONS);
    const request = store.get(sessionId);

    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error);
  });
}

/**
 * Get all unsynced sessions
 */
export async function getUnsyncedSessions(): Promise<OfflineSession[]> {
  try {
    const db = await initDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORES.SESSIONS, 'readonly');
      const store = transaction.objectStore(STORES.SESSIONS);
      const request = store.getAll();

      request.onsuccess = () => {
        // Filter for unsynced sessions after fetching all
        const allSessions = request.result || [];

        console.log(
          '[OfflineStorage] getUnsyncedSessions - All sessions in DB:',
          allSessions.map((s) => ({
            id: s.id,
            isSynced: s.isSynced,
            isComplete: s.isComplete,
            arrowCount: s.arrowCount,
            lastModified: s.lastModified,
          }))
        );

        const unsyncedSessions = allSessions.filter(
          (session) => session.isSynced === false
        );

        console.log(
          '[OfflineStorage] getUnsyncedSessions - Filtered unsynced:',
          unsyncedSessions.length
        );

        resolve(unsyncedSessions);
      };
      request.onerror = () => reject(request.error);
    });
  } catch (error) {
    // Return empty array on any error (e.g., fresh database with no entries)
    // This is not a critical error - it just means no offline sessions exist
    console.log(
      '[OfflineStorage] No unsynced sessions found (empty database):',
      error
    );
    return [];
  }
}

/**
 * Save an end to offline storage
 */
export async function saveEndOffline(end: OfflineEnd): Promise<void> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORES.ENDS, 'readwrite');
    const store = transaction.objectStore(STORES.ENDS);
    const request = store.put(end);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

/**
 * Get all ends for a session
 */
export async function getEndsForSession(
  sessionId: string
): Promise<OfflineEnd[]> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORES.ENDS, 'readonly');
    const store = transaction.objectStore(STORES.ENDS);
    const index = store.index('sessionId');
    const request = index.getAll(sessionId);

    request.onsuccess = () => resolve(request.result || []);
    request.onerror = () => reject(request.error);
  });
}

/**
 * Save an arrow to offline storage
 */
export async function saveArrowOffline(arrow: OfflineArrow): Promise<void> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORES.ARROWS, 'readwrite');
    const store = transaction.objectStore(STORES.ARROWS);
    const request = store.put(arrow);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

/**
 * Get all arrows for an end
 */
export async function getArrowsForEnd(endId: string): Promise<OfflineArrow[]> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORES.ARROWS, 'readonly');
    const store = transaction.objectStore(STORES.ARROWS);
    const index = store.index('endId');
    const request = index.getAll(endId);

    request.onsuccess = () => resolve(request.result || []);
    request.onerror = () => reject(request.error);
  });
}

/**
 * Get one arrow from offline storage
 */
export async function getArrowOffline(
  arrowId: string
): Promise<OfflineArrow | undefined> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORES.ARROWS, 'readonly');
    const store = transaction.objectStore(STORES.ARROWS);
    const request = store.get(arrowId);

    request.onsuccess = () =>
      resolve(request.result as OfflineArrow | undefined);
    request.onerror = () => reject(request.error);
  });
}

/**
 * Mark an arrow as uploaded to the backend, remembering its backend id
 * when known (no-op if it was deleted). With `serverScore` (the score the
 * backend stored), the stored arrow takes that score; the arrow as it was
 * before is returned when its score changed, so the caller can fix the
 * session totals. Returns null otherwise.
 */
export async function markArrowSynced(
  arrowId: string,
  backendId?: string,
  serverScore?: { score: number; isX: boolean }
): Promise<OfflineArrow | null> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORES.ARROWS, 'readwrite');
    const store = transaction.objectStore(STORES.ARROWS);
    const getRequest = store.get(arrowId);

    getRequest.onsuccess = () => {
      const arrow = getRequest.result as OfflineArrow | undefined;
      const rescored =
        !!arrow &&
        !!serverScore &&
        (arrow.score !== serverScore.score || arrow.isX !== serverScore.isX);
      if (
        !arrow ||
        (!rescored &&
          arrow.isSynced &&
          (!backendId || arrow.backendId === backendId))
      ) {
        resolve(null);
        return;
      }
      const putRequest = store.put({
        ...arrow,
        isSynced: true,
        backendId: backendId ?? arrow.backendId,
        ...(rescored && serverScore
          ? { score: serverScore.score, isX: serverScore.isX }
          : {}),
      });
      putRequest.onsuccess = () => resolve(rescored ? arrow : null);
      putRequest.onerror = () => reject(putRequest.error);
    };
    getRequest.onerror = () => reject(getRequest.error);
  });
}

/**
 * Delete an arrow from offline storage
 */
export async function deleteArrowOffline(arrowId: string): Promise<void> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORES.ARROWS, 'readwrite');
    const store = transaction.objectStore(STORES.ARROWS);
    const request = store.delete(arrowId);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

/**
 * Add an item to the sync queue
 *
 * Stamps the current session token on items that do not carry one, so the
 * sync manager only ever replays an item as the user who queued it.
 */
export async function addToSyncQueue(item: SyncQueueItem): Promise<void> {
  if (!item.sessionToken) {
    const sessionToken = await getSessionToken();
    if (sessionToken) {
      item = { ...item, sessionToken };
    }
  }
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORES.SYNC_QUEUE, 'readwrite');
    const store = transaction.objectStore(STORES.SYNC_QUEUE);
    const request = store.put(item);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

/**
 * Get all items from the sync queue
 */
export async function getSyncQueue(): Promise<SyncQueueItem[]> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORES.SYNC_QUEUE, 'readonly');
    const store = transaction.objectStore(STORES.SYNC_QUEUE);
    const request = store.getAll();

    request.onsuccess = () => resolve(request.result || []);
    request.onerror = () => reject(request.error);
  });
}

/**
 * Remove an item from the sync queue
 */
export async function removeFromSyncQueue(itemId: string): Promise<void> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORES.SYNC_QUEUE, 'readwrite');
    const store = transaction.objectStore(STORES.SYNC_QUEUE);
    const request = store.delete(itemId);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

// Note: sessions are marked synced by useSession only once every arrow
// recorded locally has been uploaded (see OfflineArrow.isSynced).

/**
 * Update session ID mapping from offline to backend
 * CRITICAL: Also updates the sessionId foreign key in all related ends!
 */
export async function updateOfflineSessionIds(
  offlineId: string,
  backendId: string
): Promise<void> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    // Need to update both sessions AND ends stores
    const transaction = db.transaction(
      [STORES.SESSIONS, STORES.ENDS],
      'readwrite'
    );
    const sessionStore = transaction.objectStore(STORES.SESSIONS);
    const endStore = transaction.objectStore(STORES.ENDS);

    // Get the session with offline ID
    const getRequest = sessionStore.get(offlineId);

    getRequest.onsuccess = () => {
      const session = getRequest.result;
      if (session) {
        console.log(
          '[OfflineStorage] updateOfflineSessionIds - Updating session and ends:',
          {
            offlineId,
            backendId,
            previousIsSynced: session.isSynced,
            arrowCount: session.arrowCount,
          }
        );

        // Step 1: Update all ends that reference this session
        const endIndex = endStore.index('sessionId');
        const endsRequest = endIndex.getAll(offlineId);

        endsRequest.onsuccess = () => {
          const ends = endsRequest.result || [];
          console.log(
            `[OfflineStorage] Found ${ends.length} ends to update for session ${offlineId}`
          );

          // Update sessionId in each end
          let endsUpdated = 0;
          ends.forEach((end) => {
            end.sessionId = backendId;
            const updateEndRequest = endStore.put(end);
            updateEndRequest.onsuccess = () => {
              endsUpdated++;
              if (endsUpdated === ends.length) {
                // All ends updated, now update the session
                updateSession();
              }
            };
            updateEndRequest.onerror = () => reject(updateEndRequest.error);
          });

          // If no ends to update, proceed directly to session update
          if (ends.length === 0) {
            updateSession();
          }
        };

        endsRequest.onerror = () => reject(endsRequest.error);

        // Step 2: Update the session itself
        const updateSession = () => {
          // Delete old offline ID entry
          const deleteRequest = sessionStore.delete(offlineId);

          deleteRequest.onsuccess = () => {
            // Add with backend ID
            // Sync status is left as is: the caller decides whether
            // everything recorded locally has reached the backend
            session.id = backendId;
            const putRequest = sessionStore.put(session);

            putRequest.onsuccess = () => {
              console.log(
                '[OfflineStorage] updateOfflineSessionIds - Session and ends updated successfully'
              );
              resolve();
            };
            putRequest.onerror = () => reject(putRequest.error);
          };

          deleteRequest.onerror = () => reject(deleteRequest.error);
        };
      } else {
        console.log(
          '[OfflineStorage] updateOfflineSessionIds - Session not found:',
          offlineId
        );
        resolve(); // Session not found, nothing to update
      }
    };

    getRequest.onerror = () => reject(getRequest.error);
  });
}

/**
 * Update end ID mapping from offline to backend
 */
export async function updateOfflineEndIds(
  offlineId: string,
  backendId: string
): Promise<void> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORES.ENDS, 'readwrite');
    const store = transaction.objectStore(STORES.ENDS);

    // Get the end with offline ID
    const getRequest = store.get(offlineId);

    getRequest.onsuccess = () => {
      const end = getRequest.result;
      if (end) {
        // Delete old offline ID entry
        const deleteRequest = store.delete(offlineId);

        deleteRequest.onsuccess = () => {
          // Add with backend ID
          end.id = backendId;
          const putRequest = store.put(end);

          putRequest.onsuccess = () => resolve();
          putRequest.onerror = () => reject(putRequest.error);
        };

        deleteRequest.onerror = () => reject(deleteRequest.error);
      } else {
        resolve(); // End not found, nothing to update
      }
    };

    getRequest.onerror = () => reject(getRequest.error);
  });
}

/**
 * Clear all offline data (use with caution)
 */
export function clearOfflineData(): Promise<void> {
  return replaceOfflineData([]);
}

/**
 * Clear all offline data and store these pictures, in one transaction: if it
 * fails, the old data stays (local mode import)
 */
export async function replaceOfflineData(
  pictures: OfflinePicture[]
): Promise<void> {
  const db = await initDB();
  const storeNames = [
    STORES.SESSIONS,
    STORES.ENDS,
    STORES.ARROWS,
    STORES.PICTURES,
    STORES.SYNC_QUEUE,
  ];

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(storeNames, 'readwrite');

    for (const storeName of storeNames) {
      transaction.objectStore(storeName).clear();
    }
    for (const picture of pictures) {
      transaction.objectStore(STORES.PICTURES).put(picture);
    }

    transaction.oncomplete = () => {
      idMappings.clear();
      saveIdMappings();
      resolve();
    };
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () =>
      reject(transaction.error ?? new Error('Transaction aborted'));
  });
}

/**
 * Save a picture to offline storage
 */
export async function savePictureOffline(
  picture: OfflinePicture
): Promise<void> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORES.PICTURES, 'readwrite');
    const store = transaction.objectStore(STORES.PICTURES);
    const request = store.put(picture);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

/**
 * Get all pictures for a specific end
 */
export async function getPicturesForEnd(
  endId: string
): Promise<OfflinePicture[]> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORES.PICTURES, 'readonly');
    const store = transaction.objectStore(STORES.PICTURES);
    const index = store.index('endId');
    const request = index.getAll(endId);

    request.onsuccess = () => resolve(request.result || []);
    request.onerror = () => reject(request.error);
  });
}

/**
 * Get all pictures for a session (across all ends)
 */
export async function getPicturesForSession(
  sessionId: string
): Promise<OfflinePicture[]> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORES.PICTURES, 'readonly');
    const store = transaction.objectStore(STORES.PICTURES);
    const index = store.index('sessionId');
    const request = index.getAll(sessionId);

    request.onsuccess = () => resolve(request.result || []);
    request.onerror = () => reject(request.error);
  });
}

/**
 * Get every stored picture (local mode export)
 */
export async function getAllPicturesOffline(): Promise<OfflinePicture[]> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORES.PICTURES, 'readonly');
    const request = transaction.objectStore(STORES.PICTURES).getAll();

    request.onsuccess = () => resolve(request.result || []);
    request.onerror = () => reject(request.error);
  });
}

/**
 * Get a single picture by ID from offline storage
 */
export async function getPictureOffline(
  pictureId: string
): Promise<OfflinePicture | null> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORES.PICTURES, 'readonly');
    const store = transaction.objectStore(STORES.PICTURES);
    const request = store.get(pictureId);

    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error);
  });
}

/**
 * Mark a picture as synced in offline storage
 */
export async function markPictureSynced(pictureId: string): Promise<void> {
  const picture = await getPictureOffline(pictureId);
  if (picture) {
    picture.isSynced = true;
    await savePictureOffline(picture);
  }
}

// ============================================================================
// Offline -> backend ID mapping for queued work
// ============================================================================
//
// Sessions created lazily can be used offline (or before their backend
// creation finishes), so queued items such as picture uploads may reference
// local `offline_` IDs. Once the session exists on the backend, those IDs are
// remapped: persistently in IndexedDB (remapQueuedIds) and in memory for
// items that are mid-sync (applyIdMappings, used by the sync manager).

// Persisted (localStorage), so items still carrying an offline id are also
// remapped after a reload
const ID_MAPPINGS_KEY = STORAGE.offlineIdMappingsKey;
const MAX_ID_MAPPINGS = 500;

function loadIdMappings(): Map<string, string> {
  try {
    const stored = localStorage.getItem(ID_MAPPINGS_KEY);
    return new Map(stored ? (JSON.parse(stored) as [string, string][]) : []);
  } catch {
    return new Map();
  }
}

const idMappings = loadIdMappings();

function saveIdMappings(): void {
  try {
    // Keep the most recent mappings only
    const entries = [...idMappings].slice(-MAX_ID_MAPPINGS);
    localStorage.setItem(ID_MAPPINGS_KEY, JSON.stringify(entries));
  } catch (error) {
    console.warn('[OfflineStorage] Failed to persist ID mappings:', error);
  }
}

function replaceMappedIds(value: string): string {
  return value.replace(/offline_[A-Za-z]+_\d+_[a-z0-9]+/g, (id) => {
    return idMappings.get(id) ?? id;
  });
}

/**
 * Return a copy of a sync queue item with any known offline IDs replaced
 * by their backend IDs (endpoint and string fields of `data`).
 */
export function applyIdMappings(item: SyncQueueItem): SyncQueueItem {
  if (idMappings.size === 0) return item;

  let data = item.data;
  if (data && typeof data === 'object' && !Array.isArray(data)) {
    data = Object.fromEntries(
      Object.entries(data as Record<string, unknown>).map(([key, value]) => [
        key,
        typeof value === 'string' ? replaceMappedIds(value) : value,
      ])
    );
  }

  return { ...item, endpoint: replaceMappedIds(item.endpoint), data };
}

/**
 * Register offline -> backend ID mappings and rewrite queued sync items and
 * offline pictures that still reference the offline IDs.
 */
export async function remapQueuedIds(
  mapping: Map<string, string>
): Promise<void> {
  mapping.forEach((backendId, offlineId) =>
    idMappings.set(offlineId, backendId)
  );
  saveIdMappings();

  // One readwrite transaction over the live queue: an item the sync
  // manager removes meanwhile is either removed before (not visited) or
  // after (rewrite then removal), never written back after its removal
  const db = await initDB();
  await new Promise<void>((resolve, reject) => {
    const transaction = db.transaction(STORES.SYNC_QUEUE, 'readwrite');
    const request = transaction.objectStore(STORES.SYNC_QUEUE).openCursor();
    request.onsuccess = () => {
      const cursor = request.result;
      if (!cursor) return;
      const item = cursor.value as SyncQueueItem;
      const remapped = applyIdMappings(item);
      if (JSON.stringify(remapped) !== JSON.stringify(item)) {
        cursor.update(remapped);
      }
      cursor.continue();
    };
    request.onerror = () => reject(request.error);
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
  });

  for (const [offlineId, backendId] of mapping) {
    if (offlineId.startsWith('offline_session_')) {
      const pictures = await getPicturesForSession(offlineId);
      for (const picture of pictures) {
        await savePictureOffline({
          ...picture,
          sessionId: backendId,
          endId: mapping.get(picture.endId) ?? picture.endId,
        });
      }
    } else if (offlineId.startsWith('offline_end_')) {
      // End re-keyed on its own (session already on the backend)
      const pictures = await getPicturesForEnd(offlineId);
      for (const picture of pictures) {
        await savePictureOffline({
          ...picture,
          endId: backendId,
          sessionId: mapping.get(picture.sessionId) ?? picture.sessionId,
        });
      }
    }
  }
}
