/**
 * Sync replay policy
 *
 * Decides whether a queued sync item may be replayed, and with which
 * credentials. Kept free of browser APIs so it can be unit tested.
 *
 * Rules:
 * - A replay must never mint or adopt an identity. It only ever sends the
 *   session token the item was queued under: no device-ID fallback, and no
 *   token is stored from the response.
 * - No current token (e.g. a transient storage read failure) defers the
 *   item: it stays queued, untouched, and is retried on a later pass.
 * - An item queued under a different token belongs to another user and is
 *   dropped.
 * - A JSON item with no recorded token cannot be attributed to a user and is
 *   dropped. Legacy picture uploads without a token use the current one.
 */
import type { SyncQueueItem } from './offlineStorage';

type ReplayDecision =
  | { action: 'defer' }
  | { action: 'drop'; reason: 'token-mismatch' | 'no-item-token' }
  | { action: 'replay'; token: string };

export function decideReplay(
  item: Pick<SyncQueueItem, 'type' | 'sessionToken'>,
  currentToken: string | null
): ReplayDecision {
  if (!currentToken) {
    return { action: 'defer' };
  }
  if (item.sessionToken && item.sessionToken !== currentToken) {
    return { action: 'drop', reason: 'token-mismatch' };
  }
  if (!item.sessionToken && item.type !== 'upload-picture') {
    return { action: 'drop', reason: 'no-item-token' };
  }
  return { action: 'replay', token: item.sessionToken ?? currentToken };
}

/** Headers for a JSON replay: the session token only, never a device ID. */
export function jsonReplayHeaders(token: string): Record<string, string> {
  return {
    'Content-Type': 'application/json',
    'X-Session-Token': token,
  };
}
