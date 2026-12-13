/**
 * Sync Manager
 *
 * Manages synchronization of offline data to the backend.
 * Processes the sync queue and handles retry logic with exponential backoff.
 */

import {
  getSyncQueue,
  removeFromSyncQueue,
  addToSyncQueue,
  type SyncQueueItem,
  getPictureOffline,
  markPictureSynced,
  applyIdMappings,
} from './offlineStorage';
import { networkStatus } from './networkStatus';
import { getSessionToken } from './api';
import { decideReplay, jsonReplayHeaders } from './syncReplayPolicy';

const MAX_RETRY_COUNT = 5;
const BASE_RETRY_DELAY = 1000; // 1 second
const MAX_RETRY_DELAY = 60000; // 60 seconds

type SyncStatusListener = (status: SyncStatus) => void;

/**
 * @public Used by useSyncStatus() hook return type
 */
export interface SyncStatus {
  isSyncing: boolean;
  pendingCount: number;
  lastSyncTime?: number;
  lastError?: string;
}

class SyncManager {
  private listeners: Set<SyncStatusListener> = new Set();
  private isSyncing: boolean = false;
  private pendingCount: number = 0;
  private lastSyncTime?: number;
  private lastError?: string;
  private syncIntervalId?: number;

  constructor() {
    // Listen for network status changes
    networkStatus.addListener(this.handleNetworkChange);

    // Check for pending items on initialization
    this.updatePendingCount();

    // Periodic sync check every 30 seconds when online
    this.syncIntervalId = window.setInterval(() => {
      if (networkStatus.isOnline && !this.isSyncing) {
        this.syncAll();
      }
    }, 30000);
  }

  private handleNetworkChange = (isOnline: boolean) => {
    console.log('[SyncManager] Network status changed:', isOnline);

    if (isOnline && !this.isSyncing) {
      // Network came back online, attempt sync
      setTimeout(() => this.syncAll(), 1000); // Small delay to ensure connection is stable
    }
  };

  /**
   * Update the pending count from the queue
   * @public Exposed for external calls (e.g., after clearOfflineData)
   */
  async updatePendingCount(): Promise<void> {
    try {
      const queue = await getSyncQueue();
      this.pendingCount = queue.length;
      this.notifyListeners();
    } catch (error) {
      console.error('[SyncManager] Error updating pending count:', error);
    }
  }

  /**
   * Get current sync status
   */
  getStatus(): SyncStatus {
    return {
      isSyncing: this.isSyncing,
      pendingCount: this.pendingCount,
      lastSyncTime: this.lastSyncTime,
      lastError: this.lastError,
    };
  }

  /**
   * Add a listener for sync status changes
   */
  addListener(listener: SyncStatusListener): () => void {
    this.listeners.add(listener);

    // Immediately notify with current status
    listener(this.getStatus());

    // Return unsubscribe function
    return () => {
      this.listeners.delete(listener);
    };
  }

  /**
   * Notify all listeners of status change
   */
  private notifyListeners(): void {
    const status = this.getStatus();
    this.listeners.forEach((listener) => {
      try {
        listener(status);
      } catch (error) {
        console.error('[SyncManager] Error in listener:', error);
      }
    });
  }

  /**
   * Sync all pending items
   */
  async syncAll(): Promise<void> {
    if (this.isSyncing) {
      console.log('[SyncManager] Sync already in progress');
      return;
    }

    if (!networkStatus.isOnline) {
      console.log('[SyncManager] Cannot sync: offline');
      return;
    }

    this.isSyncing = true;
    this.lastError = undefined;
    this.notifyListeners();

    try {
      const queue = await getSyncQueue();

      if (queue.length === 0) {
        console.log('[SyncManager] No items to sync');
        return;
      }

      console.log(`[SyncManager] Syncing ${queue.length} items`);

      // Sort by timestamp to maintain order
      const sortedQueue = queue.sort((a, b) => a.timestamp - b.timestamp);

      for (const item of sortedQueue) {
        await this.syncItem(item);
      }

      // Note: Sessions are marked as synced when explicitly uploaded via useSession.ts
      // We don't mark all unsynced sessions here because that would mark sessions
      // that haven't been uploaded yet, breaking session restoration on app restart

      this.lastSyncTime = Date.now();
      console.log('[SyncManager] Sync completed successfully');
    } catch (error) {
      this.lastError = error instanceof Error ? error.message : 'Unknown error';
      console.error('[SyncManager] Sync failed:', error);
    } finally {
      this.isSyncing = false;
      await this.updatePendingCount();
    }
  }

  /**
   * Sync a single item from the queue
   */
  private async syncItem(queuedItem: SyncQueueItem): Promise<void> {
    // Items queued against a lazily-created session may still carry its
    // offline IDs; use the backend IDs once they are known
    const item = applyIdMappings(queuedItem);
    try {
      console.log(
        `[SyncManager] Syncing item: ${item.type} (attempt ${item.retryCount + 1})`
      );

      const currentToken = await getSessionToken();
      const decision = decideReplay(item, currentToken);
      if (decision.action === 'defer') {
        // No token right now (possibly a transient storage failure): leave
        // the item queued, untouched, and try again on a later pass
        console.warn(
          `[SyncManager] No session token - deferring sync item ${item.id}`
        );
        return;
      }
      if (decision.action === 'drop') {
        // The item belongs to another user's session (or to no known
        // session); replaying it would attach its data to the current user
        console.warn(
          `[SyncManager] Removing sync item ${item.id} (${decision.reason})`
        );
        await removeFromSyncQueue(item.id);
        return;
      }

      // Handle picture uploads differently - they need FormData, not JSON
      if (item.type === 'upload-picture') {
        await this.syncPictureUpload(item, decision.token);
      } else {
        // Standard JSON sync for other types: sends only the token the item
        // was queued under, and stores no token from the response
        const response = await fetch(item.endpoint, {
          method: item.method,
          headers: jsonReplayHeaders(decision.token),
          body: JSON.stringify(item.data),
        });

        if (!response.ok) {
          // Check if it's an auth error (session expired/invalid)
          if (response.status === 401 || response.status === 403) {
            const errorData = await response.json().catch(() => ({}));

            // If session is invalid/expired, remove this sync item permanently.
            // An origin rejection (backend CORS config) is not a dead session:
            // keep the item so it syncs once the origin is allowed.
            if (
              errorData.code !== 'ORIGIN_NOT_ALLOWED' &&
              (errorData.code === 'SESSION_NOT_FOUND' ||
                errorData.error?.includes('expired') ||
                errorData.error?.includes('invalid'))
            ) {
              console.warn(
                `[SyncManager] Session expired for sync item ${item.id}, removing from queue`
              );
              await removeFromSyncQueue(item.id);
              return; // Don't retry - session is dead
            }
          }

          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        // Success - remove from queue
        await removeFromSyncQueue(item.id);
        console.log(`[SyncManager] Successfully synced: ${item.type}`);
      }
    } catch (error) {
      console.error(`[SyncManager] Error syncing item:`, error);

      // Update retry count
      item.retryCount += 1;
      item.lastError = error instanceof Error ? error.message : 'Unknown error';

      if (item.retryCount >= MAX_RETRY_COUNT) {
        console.error(
          `[SyncManager] Max retries reached for item ${item.id}, keeping in queue`
        );
        // Keep in queue but stop retrying for now
        await addToSyncQueue(item);
      } else {
        // Calculate exponential backoff delay
        const delay = Math.min(
          BASE_RETRY_DELAY * Math.pow(2, item.retryCount),
          MAX_RETRY_DELAY
        );

        console.log(
          `[SyncManager] Will retry after ${delay}ms (attempt ${item.retryCount})`
        );

        // Update item in queue
        await addToSyncQueue(item);

        // Wait before next retry
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  /**
   * Sync a picture upload from the queue
   * Pictures require special handling with FormData instead of JSON
   */
  private async syncPictureUpload(
    item: SyncQueueItem,
    sessionToken: string
  ): Promise<void> {
    try {
      // Extract picture metadata from sync queue item
      const data = item.data as {
        pictureId: string;
        sessionId: string;
        endId: string;
      };
      const { pictureId, sessionId, endId } = data;

      console.log(`[SyncManager] Syncing picture upload:`, {
        pictureId,
        sessionId,
        endId,
      });

      // Retrieve the picture blob from IndexedDB
      const picture = await getPictureOffline(pictureId);

      if (!picture) {
        throw new Error(`Picture ${pictureId} not found in offline storage`);
      }

      if (!picture.blob) {
        throw new Error(`Picture ${pictureId} has no blob data`);
      }

      // Create FormData with the picture blob
      const formData = new FormData();
      // Create a File object from the blob for proper upload
      const file = new File([picture.blob], `picture_${pictureId}.jpg`, {
        type: picture.mimeType,
      });
      formData.append('endPicture', file);

      // Upload to backend
      const response = await fetch(item.endpoint, {
        method: 'POST',
        headers: {
          'X-Session-Token': sessionToken,
          // Don't set Content-Type - browser will set it with boundary for multipart/form-data
        },
        body: formData,
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
          `HTTP ${response.status}: ${response.statusText} - ${errorText}`
        );
      }

      const result = await response.json();

      console.log(`[SyncManager] Picture uploaded successfully:`, {
        offlineId: pictureId,
        backendId: result.data?.id,
      });

      // Mark picture as synced in IndexedDB
      await markPictureSynced(pictureId);

      // Remove from sync queue
      await removeFromSyncQueue(item.id);

      console.log(`[SyncManager] Successfully synced picture: ${pictureId}`);
    } catch (error) {
      console.error(`[SyncManager] Picture upload failed:`, error);
      throw error; // Re-throw to trigger retry logic in syncItem
    }
  }

  /**
   * Manually trigger a sync
   */
  async triggerSync(): Promise<void> {
    return this.syncAll();
  }

  /**
   * Clear all failed sync items (use with caution)
   */
  async clearFailedSyncs(): Promise<void> {
    const queue = await getSyncQueue();
    for (const item of queue) {
      if (item.retryCount >= MAX_RETRY_COUNT) {
        await removeFromSyncQueue(item.id);
      }
    }
    await this.updatePendingCount();
  }

  /**
   * Cleanup
   */
  destroy(): void {
    if (this.syncIntervalId) {
      clearInterval(this.syncIntervalId);
    }
    this.listeners.clear();
  }
}

// Singleton instance
export const syncManager = new SyncManager();

/**
 * React hook for sync status
 */
export function useSyncStatus(): SyncStatus {
  const [status, setStatus] = React.useState<SyncStatus>(
    syncManager.getStatus()
  );

  React.useEffect(() => {
    const unsubscribe = syncManager.addListener(setStatus);
    return unsubscribe;
  }, []);

  return status;
}

// For non-React usage
export function triggerSync(): Promise<void> {
  return syncManager.triggerSync();
}

/**
 * Refresh sync status from IndexedDB
 * Useful after manual database operations (e.g., clearOfflineData)
 */
export function refreshSyncStatus(): Promise<void> {
  return syncManager.updatePendingCount();
}

// Import React for the hook
import React from 'react';
