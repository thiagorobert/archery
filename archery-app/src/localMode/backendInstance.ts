/**
 * This app's in-browser backend (local mode), persisted in IndexedDB, and
 * the id generator it uses. Created on first use, so importing this module
 * has no side effects and remote builds drop it entirely.
 */
import {
  LocalBackend,
  createMemoryStore,
} from '@shared/localBackend/localBackend';
import { indexedDbStore } from './indexedDbStore';

/** A UUID v4 */
export function newId(): string {
  if (typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  // RFC 4122 v4 from getRandomValues (non-secure contexts)
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6]! & 0x0f) | 0x40;
  bytes[8] = (bytes[8]! & 0x3f) | 0x80;
  const hex = [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

let backend: LocalBackend | null = null;

/** The local backend, persisted in IndexedDB (memory only if unavailable) */
export function localBackend(): LocalBackend {
  if (!backend) {
    backend = new LocalBackend({
      store:
        typeof indexedDB !== 'undefined' ? indexedDbStore : createMemoryStore(),
      newId,
    });
  }
  return backend;
}
