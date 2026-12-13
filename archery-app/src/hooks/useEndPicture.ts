import { useState, useEffect, useCallback, useRef } from 'react';
import { API_BASE_URL, getSessionToken } from '../utils/api';
import type { ApiResponse } from '@shared/types/api';
import {
  savePictureOffline,
  getPicturesForEnd,
  getPicturesForSession,
  addToSyncQueue,
  markPictureSynced,
  type OfflinePicture,
} from '../utils/offlineStorage';
import { isOnline } from '../utils/networkStatus';
import { IS_LOCAL_MODE } from '../utils/dataMode';

/**
 * Whether to talk to the backend about pictures. In local mode pictures only
 * live in this browser's IndexedDB (where they are always saved first).
 */
function shouldSyncPicturesWithBackend(): boolean {
  return !IS_LOCAL_MODE && isOnline();
}

interface EndPicture {
  id: string;
  endId: string;
  mimeType: string;
  fileSize: number;
  width: number;
  height: number;
  url: string;
  createdAt: number;
  updatedAt: number;
}

interface SessionPicture extends EndPicture {
  endNumber: number;
}

export const useEndPicture = (sessionId: string, endId: string) => {
  const [pictures, setPictures] = useState<EndPicture[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Track created blob URLs for cleanup to prevent memory leaks
  const blobUrlsRef = useRef<Set<string>>(new Set());

  // Fetch pictures for a specific end
  const fetchEndPictures = useCallback(async () => {
    if (!sessionId || !endId) return;

    setIsLoading(true);
    setError(null);

    try {
      // ✅ Load from IndexedDB first (offline-first)
      const offlinePictures = await getPicturesForEnd(endId);

      // Convert offline pictures to EndPicture format with blob URLs
      const localPictures: EndPicture[] = offlinePictures.map((pic) => {
        const blobUrl = URL.createObjectURL(pic.blob);
        blobUrlsRef.current.add(blobUrl); // Track for cleanup
        return {
          id: pic.id,
          endId: pic.endId,
          mimeType: pic.mimeType,
          fileSize: pic.fileSize,
          width: pic.width || 0,
          height: pic.height || 0,
          url: blobUrl,
          createdAt: pic.createdAt,
          updatedAt: pic.createdAt,
        };
      });

      setPictures(localPictures);

      // ✅ Try to fetch from backend in background (don't block UI)
      const online = shouldSyncPicturesWithBackend();
      if (online) {
        const sessionToken = await getSessionToken();
        if (sessionToken) {
          fetch(
            `${API_BASE_URL}/sessions/${sessionId}/ends/${endId}/pictures`,
            {
              headers: {
                'X-Session-Token': sessionToken,
              },
            }
          )
            .then(async (response) => {
              const result: ApiResponse<EndPicture[]> = await response.json();

              if (result.success && result.data) {
                // Revoke old blob URLs before replacing with backend URLs
                blobUrlsRef.current.forEach((url) => {
                  if (url.startsWith('blob:')) {
                    URL.revokeObjectURL(url);
                  }
                });
                blobUrlsRef.current.clear();

                // Merge backend pictures with local ones (prefer backend URLs)
                setPictures(result.data);
              }
            })
            .catch((err) => {
              console.warn(
                '[fetchEndPictures] Backend fetch failed (using offline data):',
                err
              );
            });
        }
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Failed to fetch end pictures';
      setError(errorMessage);
      console.error('Error fetching end pictures:', err);
    } finally {
      setIsLoading(false);
    }
  }, [sessionId, endId]);

  // Upload a new picture for the end
  const uploadEndPicture = useCallback(
    async (file: File) => {
      if (!sessionId || !endId) {
        const error = 'Missing session/end information';
        console.error('[uploadEndPicture] Early return:', {
          missingSessionId: !sessionId,
          missingEndId: !endId,
        });
        setError(error);
        return false;
      }

      // ✅ Validate file type before saving (client-side validation)
      const validImageTypes = [
        'image/jpeg',
        'image/jpg',
        'image/png',
        'image/webp',
        'image/heic',
        'image/heif',
      ];
      if (!validImageTypes.includes(file.type.toLowerCase())) {
        const error = `Invalid file type: ${file.type}. Please upload an image file (JPEG, PNG, WebP, or HEIC).`;
        console.error('[uploadEndPicture] Invalid file type:', file.type);
        setError(error);
        return false;
      }

      try {
        // ✅ ALWAYS save offline first (instant)
        const pictureId = `offline_picture_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

        // Get image dimensions
        let width: number | undefined;
        let height: number | undefined;
        try {
          const img = await createImageBitmap(file);
          width = img.width;
          height = img.height;
          img.close();
        } catch (err) {
          console.warn(
            '[uploadEndPicture] Could not get image dimensions:',
            err
          );
        }

        const offlinePicture: OfflinePicture = {
          id: pictureId,
          endId,
          sessionId,
          blob: file,
          mimeType: file.type,
          fileSize: file.size,
          width,
          height,
          createdAt: Date.now(),
          isSynced: false,
        };

        await savePictureOffline(offlinePicture);

        console.log('[uploadEndPicture] Picture saved offline:', {
          pictureId,
          endId,
          fileSize: file.size,
        });

        // ✅ Update local state immediately - UI updates instantly
        const blobUrl = URL.createObjectURL(file);
        blobUrlsRef.current.add(blobUrl); // Track for cleanup

        const localPicture: EndPicture = {
          id: pictureId,
          endId,
          mimeType: file.type,
          fileSize: file.size,
          width: width || 0,
          height: height || 0,
          url: blobUrl, // Create blob URL for display
          createdAt: offlinePicture.createdAt,
          updatedAt: offlinePicture.createdAt,
        };

        setPictures((prev) => [...prev, localPicture]);

        // ✅ Try backend upload in BACKGROUND (non-blocking)
        const online = shouldSyncPicturesWithBackend();
        if (online) {
          const sessionToken = await getSessionToken();
          if (sessionToken) {
            const formData = new FormData();
            formData.append('endPicture', file);

            fetch(
              `${API_BASE_URL}/sessions/${sessionId}/ends/${endId}/pictures`,
              {
                method: 'POST',
                headers: {
                  'X-Session-Token': sessionToken,
                },
                body: formData,
              }
            )
              .then(async (response) => {
                if (!response.ok) {
                  throw new Error(
                    `HTTP ${response.status}: ${response.statusText}`
                  );
                }
                const result: ApiResponse<EndPicture> = await response.json();
                if (!result.success) {
                  throw new Error(result.error || 'Failed to upload picture');
                }

                console.log('[uploadEndPicture] Picture synced to backend:', {
                  offlineId: pictureId,
                  backendId: result.data?.id,
                });

                // Mark picture as synced in IndexedDB
                await markPictureSynced(pictureId);

                // Update with backend ID and URL
                if (result.data) {
                  setPictures((prev) =>
                    prev.map((p) => {
                      if (p.id === pictureId) {
                        // Revoke the old blob URL before replacing with backend URL
                        if (p.url.startsWith('blob:')) {
                          URL.revokeObjectURL(p.url);
                          blobUrlsRef.current.delete(p.url);
                        }
                        return {
                          ...p,
                          id: result.data!.id,
                          url: result.data!.url,
                        };
                      }
                      return p;
                    })
                  );
                }
              })
              .catch((error) => {
                console.warn(
                  '[uploadEndPicture] Backend upload failed, will queue for sync:',
                  error
                );
                // Queue for later sync with all necessary metadata
                addToSyncQueue({
                  id: `picture_sync_${pictureId}`,
                  type: 'upload-picture',
                  endpoint: `/api/sessions/${sessionId}/ends/${endId}/pictures`,
                  method: 'POST',
                  data: {
                    pictureId,
                    sessionId,
                    endId,
                  }, // Store ID and metadata, actual blob is in IndexedDB
                  timestamp: Date.now(),
                  retryCount: 0,
                }).catch((queueError) => {
                  console.error(
                    '[uploadEndPicture] Failed to queue picture upload:',
                    queueError
                  );
                });
              });
          }
        } else if (!IS_LOCAL_MODE) {
          // ✅ Offline: Queue picture for sync when network returns
          console.log(
            '[uploadEndPicture] Offline - queuing picture for sync:',
            {
              pictureId,
              sessionId,
              endId,
            }
          );

          addToSyncQueue({
            id: `picture_sync_${pictureId}`,
            type: 'upload-picture',
            endpoint: `/api/sessions/${sessionId}/ends/${endId}/pictures`,
            method: 'POST',
            data: {
              pictureId,
              sessionId,
              endId,
            }, // Store ID and metadata, actual blob is in IndexedDB
            timestamp: Date.now(),
            retryCount: 0,
          }).catch((queueError) => {
            console.error(
              '[uploadEndPicture] Failed to queue picture upload:',
              queueError
            );
          });
        }

        return true;
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : 'Upload failed';
        setError(errorMessage);
        console.error('Error uploading end picture:', err);
        return false;
      }
    },
    [sessionId, endId]
  );

  // Delete a picture
  const deleteEndPicture = useCallback(
    async (pictureId: string): Promise<boolean> => {
      // Get fresh session token
      const sessionToken = await getSessionToken();

      if (!sessionToken || !sessionId || !endId) {
        setError('Missing authentication or session/end information');
        return false;
      }

      try {
        const response = await fetch(
          `${API_BASE_URL}/sessions/${sessionId}/ends/${endId}/pictures/${pictureId}`,
          {
            method: 'DELETE',
            headers: {
              'X-Session-Token': sessionToken,
            },
          }
        );

        const result: ApiResponse = await response.json();

        if (!result.success) {
          throw new Error(result.error || 'Failed to delete picture');
        }

        // Remove the picture from the list and clean up blob URL
        setPictures((prev) => {
          const pictureToDelete = prev.find((p) => p.id === pictureId);
          if (pictureToDelete && pictureToDelete.url.startsWith('blob:')) {
            URL.revokeObjectURL(pictureToDelete.url);
            blobUrlsRef.current.delete(pictureToDelete.url);
          }
          return prev.filter((p) => p.id !== pictureId);
        });

        return true;
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : 'Delete failed';
        setError(errorMessage);
        console.error('Error deleting end picture:', err);
        return false;
      }
    },
    [sessionId, endId]
  );

  // Load pictures when dependencies change
  useEffect(() => {
    fetchEndPictures();
  }, [fetchEndPictures]);

  // Cleanup: Revoke all blob URLs when component unmounts
  useEffect(() => {
    const blobUrls = blobUrlsRef.current;
    return () => {
      blobUrls.forEach((url) => {
        if (url.startsWith('blob:')) {
          URL.revokeObjectURL(url);
        }
      });
      blobUrls.clear();
    };
  }, []);

  return {
    pictures,
    isLoading,
    error,
    uploadEndPicture,
    deleteEndPicture,
    refetch: fetchEndPictures,
  };
};

// Hook for fetching all pictures for a session (for session complete page)
export const useSessionPictures = (sessionId: string) => {
  const [pictures, setPictures] = useState<SessionPicture[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Track created blob URLs for cleanup to prevent memory leaks
  const blobUrlsRef = useRef<Set<string>>(new Set());

  // Fetch pictures for an entire session
  const fetchSessionPictures = useCallback(async () => {
    if (!sessionId) {
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      // ✅ Load from IndexedDB first (offline-first)
      const offlinePictures = await getPicturesForSession(sessionId);

      // Get ends from IndexedDB to map end IDs to end numbers
      const { getEndsForSession } = await import('../utils/offlineStorage');
      const ends = await getEndsForSession(sessionId);
      const endNumberMap = new Map(ends.map((end) => [end.id, end.endNumber]));

      // Convert offline pictures to SessionPicture format with blob URLs
      const localPictures: SessionPicture[] = offlinePictures.map((pic) => {
        const blobUrl = URL.createObjectURL(pic.blob);
        blobUrlsRef.current.add(blobUrl); // Track for cleanup
        return {
          id: pic.id,
          endId: pic.endId,
          endNumber: endNumberMap.get(pic.endId) || 0,
          mimeType: pic.mimeType,
          fileSize: pic.fileSize,
          width: pic.width || 0,
          height: pic.height || 0,
          url: blobUrl,
          createdAt: pic.createdAt,
          updatedAt: pic.createdAt,
        };
      });

      setPictures(localPictures);

      // ✅ Try to fetch from backend in background (don't block UI)
      const online = shouldSyncPicturesWithBackend();
      if (online) {
        const sessionToken = await getSessionToken();
        if (sessionToken) {
          fetch(`${API_BASE_URL}/sessions/${sessionId}/pictures`, {
            headers: {
              'X-Session-Token': sessionToken,
            },
          })
            .then(async (response) => {
              const result: ApiResponse<SessionPicture[]> =
                await response.json();

              if (result.success && result.data) {
                // Revoke old blob URLs before replacing with backend URLs
                blobUrlsRef.current.forEach((url) => {
                  if (url.startsWith('blob:')) {
                    URL.revokeObjectURL(url);
                  }
                });
                blobUrlsRef.current.clear();

                // Use backend pictures (they have correct URLs)
                setPictures(result.data);
              }
            })
            .catch((err) => {
              console.warn(
                '[SessionPictures] Backend fetch failed (using offline data):',
                err
              );
            });
        }
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Failed to fetch session pictures';
      console.error('[SessionPictures] Error fetching session pictures:', err);
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [sessionId]);

  // Load pictures when dependencies change
  useEffect(() => {
    fetchSessionPictures();
  }, [fetchSessionPictures]);

  // Cleanup: Revoke all blob URLs when component unmounts
  useEffect(() => {
    const blobUrls = blobUrlsRef.current;
    return () => {
      blobUrls.forEach((url) => {
        if (url.startsWith('blob:')) {
          URL.revokeObjectURL(url);
        }
      });
      blobUrls.clear();
    };
  }, []);

  return {
    pictures,
    isLoading,
    error,
    refetch: fetchSessionPictures,
  };
};
