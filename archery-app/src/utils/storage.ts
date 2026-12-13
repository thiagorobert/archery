/**
 * IndexedDB-based persistent storage for PWA
 * Replaces sessionStorage to maintain auth across app restarts
 */

import { SESSION_EXPIRY_DAYS } from '@shared/constants';
import { STORAGE } from '../sport/sport';

const DB_NAME = STORAGE.pwaDb;
const DB_VERSION = 1;
const STORE_NAME = 'auth-store';

/**
 * Singleton database connection pool
 */
let dbInstance: IDBDatabase | null = null;
let dbPromise: Promise<IDBDatabase> | null = null;

/**
 * Initialize IndexedDB database with connection pooling
 * Reuses the same connection across multiple operations
 */
function openDatabase(): Promise<IDBDatabase> {
  // Return cached instance if available
  if (dbInstance) {
    return Promise.resolve(dbInstance);
  }

  // Return in-progress promise if database is opening
  if (dbPromise) {
    return dbPromise;
  }

  // Create new connection
  dbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => {
      console.error('IndexedDB: Failed to open database', request.error);
      dbPromise = null; // Reset so we can retry
      reject(request.error);
    };

    request.onsuccess = () => {
      dbInstance = request.result;
      dbPromise = null; // Clear promise, we have the instance now

      // Handle unexpected database closure
      dbInstance.onclose = () => {
        console.warn('IndexedDB: Database connection closed unexpectedly');
        dbInstance = null;
      };

      resolve(dbInstance);
    };

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;

      // Create object store if it doesn't exist
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const objectStore = db.createObjectStore(STORE_NAME, {
          keyPath: 'key',
        });
        objectStore.createIndex('timestamp', 'timestamp', { unique: false });
        console.log('IndexedDB: Created object store', STORE_NAME);
      }
    };
  });

  return dbPromise;
}

/**
 * Get all keys from persistent storage
 */
export async function getAllStorageKeys(): Promise<string[]> {
  try {
    const db = await openDatabase();
    const transaction = db.transaction([STORE_NAME], 'readonly');
    const store = transaction.objectStore(STORE_NAME);

    const keys = await new Promise<string[]>((resolve, reject) => {
      const request = store.getAllKeys();
      request.onsuccess = () => resolve(request.result as string[]);
      request.onerror = () => reject(request.error);
    });

    // Don't close - reuse connection
    return keys;
  } catch (error) {
    console.error('IndexedDB: Failed to get all keys', error);
    return [];
  }
}

/**
 * Session token specific helpers
 * These provide a cleaner API for session token management
 */
const SESSION_TOKEN_KEY = 'sessionToken';
const ADMIN_TOKEN_KEY = 'adminToken';

// Session tokens expire after configured days of inactivity (from shared/constants.ts)
const SESSION_EXPIRY = SESSION_EXPIRY_DAYS * 24 * 60 * 60 * 1000; // Convert days to ms

interface StorageItem {
  key: string;
  value: string;
  timestamp: number;
  expiresAt?: number;
}

export const sessionTokenStorage = {
  async get(): Promise<string | null> {
    try {
      const db = await openDatabase();
      const transaction = db.transaction([STORE_NAME], 'readonly');
      const store = transaction.objectStore(STORE_NAME);

      const item = await new Promise<StorageItem | undefined>(
        (resolve, reject) => {
          const request = store.get(SESSION_TOKEN_KEY);
          request.onsuccess = () => resolve(request.result);
          request.onerror = () => reject(request.error);
        }
      );

      // Don't close - reuse connection

      if (!item) {
        return null;
      }

      // Check if item has expired
      if (item.expiresAt && Date.now() > item.expiresAt) {
        await this.remove();
        return null;
      }

      return item.value;
    } catch (error) {
      console.error('IndexedDB: Failed to get session token', error);
      // Fallback to sessionStorage
      return sessionStorage.getItem(SESSION_TOKEN_KEY);
    }
  },

  async set(token: string): Promise<void> {
    try {
      const db = await openDatabase();
      const transaction = db.transaction([STORE_NAME], 'readwrite');
      const store = transaction.objectStore(STORE_NAME);

      const item: StorageItem = {
        key: SESSION_TOKEN_KEY,
        value: token,
        timestamp: Date.now(),
        expiresAt: Date.now() + SESSION_EXPIRY,
      };

      await new Promise<void>((resolve, reject) => {
        const request = store.put(item);
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
      });

      // Don't close - reuse connection
    } catch (error) {
      console.error('IndexedDB: Failed to set session token', error);
      // Fallback to sessionStorage
      sessionStorage.setItem(SESSION_TOKEN_KEY, token);
    }
  },

  async remove(): Promise<void> {
    try {
      const db = await openDatabase();
      const transaction = db.transaction([STORE_NAME], 'readwrite');
      const store = transaction.objectStore(STORE_NAME);

      await new Promise<void>((resolve, reject) => {
        const request = store.delete(SESSION_TOKEN_KEY);
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
      });

      // Don't close - reuse connection
    } catch (error) {
      console.error('IndexedDB: Failed to remove session token', error);
      // Fallback to sessionStorage
      sessionStorage.removeItem(SESSION_TOKEN_KEY);
    }
  },

  async exists(): Promise<boolean> {
    const token = await this.get();
    return token !== null;
  },
};

export const adminTokenStorage = {
  async get(): Promise<string | null> {
    try {
      const db = await openDatabase();
      const transaction = db.transaction([STORE_NAME], 'readonly');
      const store = transaction.objectStore(STORE_NAME);

      const item = await new Promise<StorageItem | undefined>(
        (resolve, reject) => {
          const request = store.get(ADMIN_TOKEN_KEY);
          request.onsuccess = () => resolve(request.result);
          request.onerror = () => reject(request.error);
        }
      );

      // Don't close - reuse connection

      if (!item) {
        return null;
      }

      // Check if item has expired
      if (item.expiresAt && Date.now() > item.expiresAt) {
        await this.remove();
        return null;
      }

      return item.value;
    } catch (error) {
      console.error('IndexedDB: Failed to get admin token', error);
      // Fallback to sessionStorage
      return sessionStorage.getItem(ADMIN_TOKEN_KEY);
    }
  },

  async set(token: string): Promise<void> {
    try {
      const db = await openDatabase();
      const transaction = db.transaction([STORE_NAME], 'readwrite');
      const store = transaction.objectStore(STORE_NAME);

      const item: StorageItem = {
        key: ADMIN_TOKEN_KEY,
        value: token,
        timestamp: Date.now(),
        expiresAt: Date.now() + SESSION_EXPIRY,
      };

      await new Promise<void>((resolve, reject) => {
        const request = store.put(item);
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
      });

      // Don't close - reuse connection
    } catch (error) {
      console.error('IndexedDB: Failed to set admin token', error);
      // Fallback to sessionStorage
      sessionStorage.setItem(ADMIN_TOKEN_KEY, token);
    }
  },

  async remove(): Promise<void> {
    try {
      const db = await openDatabase();
      const transaction = db.transaction([STORE_NAME], 'readwrite');
      const store = transaction.objectStore(STORE_NAME);

      await new Promise<void>((resolve, reject) => {
        const request = store.delete(ADMIN_TOKEN_KEY);
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
      });

      // Don't close - reuse connection
    } catch (error) {
      console.error('IndexedDB: Failed to remove admin token', error);
      // Fallback to sessionStorage
      sessionStorage.removeItem(ADMIN_TOKEN_KEY);
    }
  },

  async exists(): Promise<boolean> {
    const token = await this.get();
    return token !== null;
  },
};
