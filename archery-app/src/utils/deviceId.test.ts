/**
 * The device id: one key for both sports, and in local mode the shared
 * user's id (adoptDeviceId)
 */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { webcrypto } from 'node:crypto';

// Browsers (and Node 19+) have crypto; Node 18, in CI's matrix, does not
globalThis.crypto ??= webcrypto as Crypto;

const stored = new Map<string, string>();
Object.defineProperty(globalThis, 'localStorage', {
  configurable: true,
  value: {
    getItem: (key: string) => stored.get(key) ?? null,
    setItem: (key: string, value: string) => void stored.set(key, value),
    removeItem: (key: string) => void stored.delete(key),
  },
});

const { adoptDeviceId, getDeviceId } = await import('./deviceId');

const UUID_V4 =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const SHARED_ID = '11111111-1111-4111-8111-111111111111';

describe('the device id', () => {
  it('is created once and kept under the key both sports use', () => {
    const id = getDeviceId();
    assert.match(id, UUID_V4);
    assert.equal(getDeviceId(), id);
    assert.equal(stored.get('aircherlog.deviceId'), id);
  });

  it("becomes the shared user's id (local mode), here and in storage", () => {
    adoptDeviceId(SHARED_ID);
    assert.equal(getDeviceId(), SHARED_ID);
    assert.equal(stored.get('aircherlog.deviceId'), SHARED_ID);
  });

  it('only adopts a UUID v4', () => {
    for (const id of ['', 'id-1', '11111111-1111-1111-8111-111111111111']) {
      adoptDeviceId(id);
    }
    assert.equal(getDeviceId(), SHARED_ID);
    assert.equal(stored.get('aircherlog.deviceId'), SHARED_ID);
  });
});
