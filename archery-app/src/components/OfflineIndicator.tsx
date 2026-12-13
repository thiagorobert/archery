/**
 * Offline Indicator Component
 *
 * Displays network status and sync status to the user.
 * Shows a banner when offline and indicates pending syncs.
 */

import React from 'react';
import { useNetworkStatus } from '../utils/networkStatus';
import { useSyncStatus, triggerSync } from '../utils/syncManager';
import './OfflineIndicator.css';

export function OfflineIndicator() {
  const isOnline = useNetworkStatus();
  const syncStatus = useSyncStatus();
  const [showSyncStatus, setShowSyncStatus] = React.useState(false);

  // Show sync status when there are pending items or actively syncing
  React.useEffect(() => {
    if (syncStatus.pendingCount > 0 || syncStatus.isSyncing) {
      setShowSyncStatus(true);
    } else {
      // Hide after a delay when sync completes
      const timer = setTimeout(() => setShowSyncStatus(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [syncStatus.pendingCount, syncStatus.isSyncing]);

  const handleRetrySync = () => {
    triggerSync();
  };

  // Don't show anything if online and no pending syncs
  if (isOnline && !showSyncStatus) {
    return null;
  }

  return (
    <div className="offline-indicator">
      {/* Network Status Banner */}
      {!isOnline && (
        <div className="network-status offline">
          <span className="status-icon">⚠️</span>
          <span className="status-text">
            You are offline. Your practice data will be saved locally and synced
            when you're back online.
          </span>
        </div>
      )}

      {/* Sync Status */}
      {showSyncStatus && (
        <div
          className={`sync-status ${syncStatus.isSyncing ? 'syncing' : syncStatus.lastError ? 'error' : 'pending'}`}
        >
          {syncStatus.isSyncing && (
            <>
              <span className="sync-icon spinning">🔄</span>
              <span className="sync-text">Syncing...</span>
            </>
          )}

          {!syncStatus.isSyncing && syncStatus.pendingCount > 0 && (
            <>
              <span className="sync-icon">📤</span>
              <span className="sync-text">
                {syncStatus.pendingCount} item
                {syncStatus.pendingCount !== 1 ? 's' : ''} pending sync
              </span>
              {isOnline && (
                <button
                  className="retry-button"
                  onClick={handleRetrySync}
                  aria-label="Retry sync"
                >
                  Retry
                </button>
              )}
            </>
          )}

          {!syncStatus.isSyncing &&
            syncStatus.pendingCount === 0 &&
            syncStatus.lastSyncTime && (
              <>
                <span className="sync-icon">✅</span>
                <span className="sync-text">All data synced</span>
              </>
            )}

          {syncStatus.lastError && (
            <span className="sync-error" title={syncStatus.lastError}>
              Error: {syncStatus.lastError}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
