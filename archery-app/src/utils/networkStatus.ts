/**
 * Network Status Utility
 *
 * Detects and monitors network connectivity status.
 * Provides hooks and utilities for responding to online/offline events.
 */

import { IS_LOCAL_MODE } from './dataMode';

type NetworkStatusListener = (isOnline: boolean) => void;

class NetworkStatusManager {
  private listeners: Set<NetworkStatusListener> = new Set();
  private _isOnline: boolean = IS_LOCAL_MODE || navigator.onLine;

  constructor() {
    // Local mode: the in-browser backend is always reachable, so the app
    // always behaves as online (no offline queue, no offline banner)
    if (IS_LOCAL_MODE) return;

    // Listen for online/offline events
    window.addEventListener('online', this.handleOnline);
    window.addEventListener('offline', this.handleOffline);

    // Additional check using fetch with a small timeout
    this.verifyConnectivity();
  }

  private handleOnline = () => {
    console.log('[NetworkStatus] Online event detected');
    this._isOnline = true;
    this.notifyListeners(true);
  };

  private handleOffline = () => {
    console.log('[NetworkStatus] Offline event detected');
    this._isOnline = false;
    this.notifyListeners(false);
  };

  /**
   * Verify actual connectivity by attempting a network request
   */
  private async verifyConnectivity(): Promise<void> {
    if (IS_LOCAL_MODE) return;

    if (!navigator.onLine) {
      this._isOnline = false;
      return;
    }

    try {
      // Try to fetch a small resource with a timeout
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2000);

      await fetch('/api/', {
        method: 'HEAD',
        signal: controller.signal,
      });

      clearTimeout(timeoutId);
      this._isOnline = true;
    } catch {
      this._isOnline = false;
    }
  }

  /**
   * Get current online status
   */
  get isOnline(): boolean {
    return this._isOnline;
  }

  /**
   * Add a listener for network status changes
   */
  addListener(listener: NetworkStatusListener): () => void {
    this.listeners.add(listener);

    // Return unsubscribe function
    return () => {
      this.listeners.delete(listener);
    };
  }

  /**
   * Notify all listeners of status change
   */
  private notifyListeners(isOnline: boolean): void {
    this.listeners.forEach((listener) => {
      try {
        listener(isOnline);
      } catch (error) {
        console.error('[NetworkStatus] Error in listener:', error);
      }
    });
  }

  /**
   * Manually check connectivity status
   */
  async checkConnectivity(): Promise<boolean> {
    await this.verifyConnectivity();
    return this._isOnline;
  }

  /**
   * Cleanup event listeners
   */
  destroy(): void {
    window.removeEventListener('online', this.handleOnline);
    window.removeEventListener('offline', this.handleOffline);
    this.listeners.clear();
  }
}

// Singleton instance
export const networkStatus = new NetworkStatusManager();

/**
 * React hook for network status
 */
export function useNetworkStatus(): boolean {
  const [isOnline, setIsOnline] = React.useState(networkStatus.isOnline);

  React.useEffect(() => {
    const unsubscribe = networkStatus.addListener(setIsOnline);
    return unsubscribe;
  }, []);

  return isOnline;
}

// For non-React usage
export function isOnline(): boolean {
  return networkStatus.isOnline;
}

// Import React for the hook
import React from 'react';
