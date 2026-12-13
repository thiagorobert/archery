/**
 * Persistent per-device identifier.
 *
 * A random UUID v4 generated on first launch and kept in localStorage. It is
 * sent with API requests as `X-Device-Id` so the backend can bind first-load
 * requests (which have no session token yet) to a single user for this
 * device, instead of grouping by IP address.
 */

import { SHARED_STORAGE } from '../sport/sport';

// One key for both sports: one device, one id
const DEVICE_ID_KEY = SHARED_STORAGE.deviceIdKey;

const UUID_V4 =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

let cachedDeviceId: string | null = null;

function generateUuidV4(): string {
  if (typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }

  // Fallback for non-secure contexts where randomUUID is unavailable
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 0x0f) | 0x40; // version 4
  bytes[8] = (bytes[8] & 0x3f) | 0x80; // RFC 4122 variant
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0'));
  return [
    hex.slice(0, 4).join(''),
    hex.slice(4, 6).join(''),
    hex.slice(6, 8).join(''),
    hex.slice(8, 10).join(''),
    hex.slice(10, 16).join(''),
  ].join('-');
}

/**
 * Get this device's ID, creating and persisting it on first call.
 */
export function getDeviceId(): string {
  if (cachedDeviceId) return cachedDeviceId;

  try {
    const stored = localStorage.getItem(DEVICE_ID_KEY);
    if (stored && UUID_V4.test(stored)) {
      cachedDeviceId = stored;
      return stored;
    }
  } catch {
    // localStorage unavailable (e.g. some private modes) - fall through
  }

  const deviceId = generateUuidV4();
  cachedDeviceId = deviceId;

  try {
    localStorage.setItem(DEVICE_ID_KEY, deviceId);
  } catch {
    // Not persisted; this tab still uses a stable in-memory ID
  }

  return deviceId;
}

/**
 * Local mode: this device's id is its shared user's id
 * (localMode/sharedUser.ts), so both apps, and any later sync step, name one
 * person. Only a valid UUID v4 is kept.
 */
export function adoptDeviceId(id: string): void {
  if (!UUID_V4.test(id) || id === cachedDeviceId) return;
  cachedDeviceId = id;
  try {
    localStorage.setItem(DEVICE_ID_KEY, id);
  } catch {
    // Not persisted; this tab still uses it
  }
}
