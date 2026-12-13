// Global cache for blob URLs to prevent redundant fetches
const blobUrlCache = new Map<string, string>();

/**
 * Preload an image into the cache
 * This is used during app initialization to pre-fetch profile pictures
 */
export async function preloadImageToCache(
  url: string,
  sessionToken: string
): Promise<string | null> {
  try {
    // Check if already cached
    const cached = blobUrlCache.get(url);
    if (cached) {
      return cached;
    }

    // Fetch the image
    const response = await fetch(url, {
      headers: {
        'X-Session-Token': sessionToken,
      },
    });

    if (!response.ok) {
      console.error(
        '[preloadImageToCache] HTTP error response:',
        response.status,
        response.statusText
      );
      return null;
    }

    const blob = await response.blob();
    const blobUrl = URL.createObjectURL(blob);

    // Cache it
    blobUrlCache.set(url, blobUrl);

    return blobUrl;
  } catch (error) {
    console.error('[preloadImageToCache] Failed to preload image:', error);
    return null;
  }
}

/**
 * Get a cached blob URL
 */
export function getCachedBlobUrl(url: string): string | undefined {
  return blobUrlCache.get(url);
}

/**
 * Cache a blob URL
 */
export function cacheBlobUrl(url: string, blobUrl: string): void {
  blobUrlCache.set(url, blobUrl);
}

/**
 * Clear the blob URL cache
 * @public Prevents knip from flagging as unused - may be used in future cleanup logic
 */
export function clearBlobUrlCache(): void {
  blobUrlCache.forEach((blobUrl) => URL.revokeObjectURL(blobUrl));
  blobUrlCache.clear();
}
