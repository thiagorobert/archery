/**
 * Guards the credentials an offline sync replay may use (audit F7 / M1).
 *
 * A replay must send only the token its item was queued under: never a
 * device ID (which can mint a user), never the token of whoever is signed in
 * now, and never nothing.
 */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { decideReplay, jsonReplayHeaders } from './syncReplayPolicy';

const TOKEN_A = 'token-a';
const TOKEN_B = 'token-b';

describe('decideReplay', () => {
  it('replays a JSON item with the token it was queued under', () => {
    assert.deepEqual(
      decideReplay({ type: 'add-arrow', sessionToken: TOKEN_A }, TOKEN_A),
      { action: 'replay', token: TOKEN_A }
    );
  });

  it('drops an item queued under another session', () => {
    for (const type of ['add-arrow', 'upload-picture'] as const) {
      assert.deepEqual(
        decideReplay({ type, sessionToken: TOKEN_A }, TOKEN_B),
        { action: 'drop', reason: 'token-mismatch' },
        type
      );
    }
  });

  it('drops a JSON item that records no session token', () => {
    for (const type of [
      'create-session',
      'add-arrow',
      'complete-session',
    ] as const) {
      assert.deepEqual(
        decideReplay({ type }, TOKEN_B),
        { action: 'drop', reason: 'no-item-token' },
        type
      );
    }
  });

  it('replays a legacy picture upload without a token as the current user', () => {
    assert.deepEqual(decideReplay({ type: 'upload-picture' }, TOKEN_B), {
      action: 'replay',
      token: TOKEN_B,
    });
  });

  it('defers, rather than drops, any item while there is no current token', () => {
    for (const item of [
      { type: 'add-arrow', sessionToken: TOKEN_A },
      { type: 'add-arrow' },
      { type: 'upload-picture', sessionToken: TOKEN_A },
      { type: 'upload-picture' },
    ] as const) {
      assert.deepEqual(decideReplay(item, null), { action: 'defer' });
    }
  });
});

describe('jsonReplayHeaders', () => {
  it('sends the session token and never a device ID', () => {
    const headers = jsonReplayHeaders(TOKEN_A);
    assert.deepEqual(headers, {
      'Content-Type': 'application/json',
      'X-Session-Token': TOKEN_A,
    });
    assert.ok(
      !Object.keys(headers).some((h) => h.toLowerCase() === 'x-device-id')
    );
  });
});
