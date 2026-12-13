import { useState, useEffect, useCallback } from 'react';
import {
  profileApi,
  getSessionToken,
  clearSessionToken,
  API_BASE_URL,
} from '../utils/api';
import type { UserProfile } from '../types/archery';
import { preloadImageToCache } from '../utils/imageCache';
import { networkStatus } from '../utils/networkStatus';
import { IS_LOCAL_MODE } from '../utils/dataMode';
import { ensureSharedUser, readSharedUser } from '../localMode/sharedUser';

/** Where the UI loads the profile picture from */
function profilePictureSrc(metadata: { updatedAt: number; url: string }) {
  // Local mode: an object URL of the stored blob
  if (IS_LOCAL_MODE) return metadata.url;
  return `${API_BASE_URL}/user/profile/picture?t=${metadata.updatedAt}`;
}

interface ProfilePictureMetadata {
  id: string;
  mimeType: string;
  fileSize: number;
  width: number;
  height: number;
  createdAt: number;
  updatedAt: number;
  url: string;
}

interface AppInitializationState {
  isInitialized: boolean;
  isLoading: boolean;
  profile: UserProfile | null;
  profilePictureUrl: string | null;
  profilePictureMetadata: ProfilePictureMetadata | null;
  sessionToken: string | null;
}

interface UseAppInitializationReturn extends AppInitializationState {
  refreshProfile: () => Promise<void>;
  refreshProfilePicture: () => Promise<void>;
}

/** Local mode: the shared name and photo are read again at most this often */
const REFRESH_GAP_MS = 500;

/**
 * Centralized initialization hook that coordinates:
 * - Session token acquisition
 * - User profile loading
 * - Profile picture loading
 *
 * This eliminates multiple polling loops and ensures the app
 * loads data in a single coordinated flow.
 */
export function useAppInitialization(): UseAppInitializationReturn {
  const [state, setState] = useState<AppInitializationState>({
    isInitialized: false,
    isLoading: true,
    profile: null,
    profilePictureUrl: null,
    profilePictureMetadata: null,
    sessionToken: null,
  });

  // Initialize the app: get session token, then load profile and picture
  useEffect(() => {
    let isMounted = true;
    const pollInterval: NodeJS.Timeout | null = null;
    const pollTimeout: NodeJS.Timeout | null = null;

    const initialize = async (token: string) => {
      // Check network status first - skip API calls if offline
      if (!networkStatus.isOnline) {
        console.log('[Init] Offline - skipping profile/picture fetch');
        return;
      }

      try {
        performance.mark('init-data-fetch-start');

        // Load profile and picture metadata in parallel
        const [profileResult, pictureMetadata] = await Promise.allSettled([
          profileApi.getProfile(),
          profileApi.getProfilePictureMetadata(),
        ]);

        performance.mark('init-data-fetch-end');
        performance.measure(
          'init-data-fetch',
          'init-data-fetch-start',
          'init-data-fetch-end'
        );

        if (!isMounted) return;

        // Check if profile fetch failed due to invalid token
        if (profileResult.status === 'rejected') {
          const error = profileResult.reason;
          const isTokenError =
            error instanceof Error &&
            (error.message.includes('401') ||
              error.message.includes('Unauthorized') ||
              error.message.includes('Invalid session token') ||
              error.message.toLowerCase().includes('invalid token'));

          if (isTokenError) {
            console.warn('Token appears invalid, clearing sessionStorage');
            // Clear the corrupted token (both cache and storage)
            clearSessionToken();

            // Mark as initialized without token - app will bootstrap new session on next API call
            if (isMounted) {
              setState({
                isInitialized: true,
                isLoading: false,
                profile: null,
                profilePictureUrl: null,
                profilePictureMetadata: null,
                sessionToken: null,
              });
            }
            return;
          }
        }

        // Extract profile
        const profile =
          profileResult.status === 'fulfilled' && profileResult.value
            ? {
                ...profileResult.value,
                createdAt: profileResult.value.createdAt || Date.now(),
                updatedAt: profileResult.value.updatedAt || Date.now(),
              }
            : null;

        // Extract picture metadata and URL
        const pictureData =
          pictureMetadata.status === 'fulfilled' && pictureMetadata.value
            ? pictureMetadata.value
            : null;

        const pictureUrl = pictureData ? profilePictureSrc(pictureData) : null;

        // Mark app as initialized immediately - don't wait for image
        if (!isMounted) return;

        setState({
          isInitialized: true,
          isLoading: false,
          profile,
          profilePictureUrl: pictureUrl,
          profilePictureMetadata: pictureData,
          sessionToken: token,
        });

        // Log performance metrics
        performance.mark('app-init-complete');
        performance.measure(
          'app-init-total',
          'app-init-start',
          'app-init-complete'
        );

        // Log timing metrics in development
        if (import.meta.env.DEV) {
          const metrics = performance.getEntriesByType('measure');
          const initMetrics = metrics.filter(
            (m) =>
              m.name.startsWith('init-') ||
              m.name.startsWith('app-') ||
              m.name.startsWith('token-')
          );
          console.log('[Performance] Initialization metrics:');
          initMetrics.forEach((metric) => {
            console.log(`  ${metric.name}: ${Math.round(metric.duration)}ms`);
          });
        }

        // Pre-load the profile picture blob into cache in background
        // The image will load asynchronously without blocking app initialization
        if (pictureUrl && token) {
          preloadImageToCache(pictureUrl, token).catch((error) => {
            console.warn('Failed to preload profile picture:', error);
          });
        }
      } catch (error) {
        console.error('Failed to initialize app:', error);
        if (!isMounted) return;

        // Still mark as initialized even on error - user might be anonymous
        setState({
          isInitialized: true,
          isLoading: false,
          profile: null,
          profilePictureUrl: null,
          profilePictureMetadata: null,
          sessionToken: token,
        });
      }
    };

    // Check for existing token (async)
    const initializeApp = async () => {
      performance.mark('app-init-start');

      if (IS_LOCAL_MODE) {
        // One user for archery and darts: merged and adopted before any
        // screen stores data (on failure each app keeps its own)
        await ensureSharedUser().catch((error) => {
          console.warn('[Init] Shared user unavailable:', error);
        });
      }

      performance.mark('token-fetch-start');
      const token = await getSessionToken();
      performance.mark('token-fetch-end');
      performance.measure(
        'token-fetch',
        'token-fetch-start',
        'token-fetch-end'
      );

      // ✅ CRITICAL: Mark as initialized IMMEDIATELY - don't wait for API calls
      // This allows the app to start instantly regardless of network status
      if (!isMounted) return;

      setState({
        isInitialized: true,
        isLoading: false,
        profile: null,
        profilePictureUrl: null,
        profilePictureMetadata: null,
        sessionToken: token,
      });

      // ✅ Load profile/picture in BACKGROUND (non-blocking)
      // Only attempt if online, and don't await - let it complete asynchronously
      if (networkStatus.isOnline) {
        if (token) {
          // Have token - try to load profile and picture
          initialize(token).catch((error) => {
            console.warn('[Init] Background profile load failed:', error);
          });
        } else {
          // No token - try to bootstrap session from backend
          profileApi
            .getProfile()
            .then(async () => {
              // Check if we got a token from the bootstrap call
              const newToken = await getSessionToken();
              if (newToken && isMounted) {
                await initialize(newToken);
              }
            })
            .catch((error) => {
              console.warn('[Init] Failed to bootstrap session:', error);
            });
        }
      } else {
        console.log('[Init] Offline - app initialized without profile/picture');
      }
    };

    initializeApp();

    return () => {
      isMounted = false;
      if (pollInterval) clearInterval(pollInterval);
      if (pollTimeout) clearTimeout(pollTimeout);
    };
  }, []);

  const refreshProfile = useCallback(async () => {
    try {
      const backendProfile = await profileApi.getProfile();
      if (backendProfile) {
        const profile: UserProfile = {
          ...backendProfile,
          createdAt: backendProfile.createdAt || Date.now(),
          updatedAt: backendProfile.updatedAt || Date.now(),
        };
        setState((prev) => ({ ...prev, profile }));
      } else {
        setState((prev) => ({ ...prev, profile: null }));
      }
    } catch (error) {
      console.warn('Failed to refresh profile:', error);
      setState((prev) => ({ ...prev, profile: null }));
    }
  }, []);

  const refreshProfilePicture = useCallback(async () => {
    try {
      const metadata = await profileApi.getProfilePictureMetadata();
      if (metadata) {
        const url = profilePictureSrc(metadata);

        // Update state immediately
        setState((prev) => ({
          ...prev,
          profilePictureUrl: url,
          profilePictureMetadata: metadata,
        }));

        // Pre-load the image into cache in background
        const token = await getSessionToken();
        if (token) {
          preloadImageToCache(url, token).catch((error) => {
            console.warn('Failed to preload profile picture:', error);
          });
        }
      } else {
        setState((prev) => ({
          ...prev,
          profilePictureUrl: null,
          profilePictureMetadata: null,
        }));
      }
    } catch (error) {
      console.warn('Failed to refresh profile picture:', error);
      setState((prev) => ({
        ...prev,
        profilePictureUrl: null,
        profilePictureMetadata: null,
      }));
    }
  }, []);

  // Local mode: the name and photo are shared with the other app (same
  // origin), which may have changed them. Read them again when this app
  // comes back to the front; only a change updates the screen, so an open
  // profile form keeps what is being typed.
  useEffect(() => {
    if (!IS_LOCAL_MODE) return;
    let running = false;
    let lastRun = 0;
    const refresh = async () => {
      if (document.visibilityState !== 'visible' || running) return;
      // Coming back to the tab fires both visibilitychange and focus: one
      // read is enough
      if (Date.now() - lastRun < REFRESH_GAP_MS) return;
      running = true;
      lastRun = Date.now();
      try {
        const [shared, metadata] = await Promise.all([
          readSharedUser(),
          profileApi.getProfilePictureMetadata(),
        ]);
        // Only the name and the photo are shared: this sport's defaults
        // (and the selections made from them) stay as they are
        setState((prev) => {
          const name = shared.profile?.displayName;
          const sameName =
            name === undefined || prev.profile?.displayName === name;
          const url = metadata?.url ?? null;
          if (sameName && prev.profilePictureUrl === url) return prev;
          return {
            ...prev,
            profile:
              sameName || !prev.profile
                ? prev.profile
                : { ...prev.profile, displayName: name },
            profilePictureUrl: url,
            profilePictureMetadata: metadata,
          };
        });
      } catch (error) {
        console.warn('[Init] Could not refresh the shared profile:', error);
      } finally {
        running = false;
      }
    };
    window.addEventListener('focus', refresh);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.removeEventListener('focus', refresh);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);

  return {
    ...state,
    refreshProfile,
    refreshProfilePicture,
  };
}
