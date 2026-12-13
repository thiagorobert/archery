/**
 * Fetch with Timeout Utility
 *
 * Wrapper around fetch() that adds timeout functionality.
 * Essential for PWA offline-first architecture - fails fast instead of hanging.
 */

/**
 * Fetch with automatic timeout
 *
 * @param url - The URL to fetch
 * @param options - Standard fetch options
 * @param timeout - Timeout in milliseconds (default: 5000ms / 5s)
 * @returns Promise<Response>
 * @throws AbortError if timeout is reached
 */
export async function fetchWithTimeout(
  url: string,
  options: RequestInit = {},
  timeout: number = 5000
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);

    // Enhance error message for timeout
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error(`Request timeout after ${timeout}ms: ${url}`);
    }

    throw error;
  }
}
