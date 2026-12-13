import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { getCachedBlobUrl, cacheBlobUrl } from '../utils/imageCache';
import { getSessionToken } from '../utils/api';

interface AuthenticatedImageProps {
  src: string;
  alt: string;
  className?: string;
  onError?: () => void;
  sessionToken?: string | null;
  style?: React.CSSProperties;
  onLoad?: (event: React.SyntheticEvent<HTMLImageElement>) => void;
  draggable?: boolean;
  'data-testid'?: string;
}

const Image = styled.img`
  /* Inherit all styling from parent */
`;

const PlaceholderContainer = styled.div`
  width: 100%;
  aspect-ratio: 4/3;
  background: #f3f4f6;
  border: 2px dashed #d1d5db;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6b7280;
  font-size: 14px;
  font-weight: 500;
  min-height: 150px; /* Ensure visibility */
  position: relative;
  z-index: 1;
`;

const LoadingPlaceholder = styled(PlaceholderContainer)`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
`;

const ErrorPlaceholder = styled(PlaceholderContainer)`
  background: #fef2f2;
  border: 2px dashed #fca5a5;
  color: #dc2626;
`;

export const AuthenticatedImage: React.FC<AuthenticatedImageProps> = ({
  src,
  alt,
  className,
  onError,
  sessionToken: propSessionToken,
  style,
  onLoad,
  draggable,
  'data-testid': testId,
}) => {
  const [objectUrl, setObjectUrl] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  const abortControllerRef = useRef<AbortController | null>(null);
  const currentSrcRef = useRef<string>('');

  useEffect(() => {
    if (!src) {
      setLoading(false);
      return;
    }

    // Check cache first - avoid redundant fetches
    const cached = getCachedBlobUrl(src);
    if (cached) {
      setObjectUrl(cached);
      setError(false);
      setLoading(false);
      currentSrcRef.current = src;
      return;
    }

    // Set loading state and update current src ref
    setLoading(true);
    setError(false);
    currentSrcRef.current = src;

    // Abort any in-flight requests
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    abortControllerRef.current = new AbortController();

    const fetchImage = async () => {
      try {
        const token = propSessionToken || (await getSessionToken());

        if (!token) {
          console.error('[AuthenticatedImage] No session token available');
          throw new Error('No session token available');
        }

        const response = await fetch(src, {
          headers: {
            'X-Session-Token': token,
          },
          signal: abortControllerRef.current?.signal,
        });

        if (!response.ok) {
          console.error(
            '[AuthenticatedImage] HTTP error response:',
            response.status,
            response.statusText
          );
          throw new Error(`HTTP ${response.status}`);
        }

        const blob = await response.blob();
        const url = URL.createObjectURL(blob);

        // Cache the blob URL
        cacheBlobUrl(src, url);

        setObjectUrl(url);
        setError(false);
        setLoading(false);
      } catch (err) {
        // Ignore abort errors
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }

        console.warn(
          '[AuthenticatedImage] Authenticated fetch failed, trying non-authenticated fetch for cached image:',
          err
        );

        // Try non-authenticated fetch to allow service worker to serve cached image
        try {
          const fallbackResponse = await fetch(src, {
            signal: abortControllerRef.current?.signal,
          });

          if (!fallbackResponse.ok) {
            throw new Error(`HTTP ${fallbackResponse.status}`);
          }

          const blob = await fallbackResponse.blob();
          const url = URL.createObjectURL(blob);

          // Cache the blob URL
          cacheBlobUrl(src, url);

          setObjectUrl(url);
          setError(false);
          setLoading(false);
          console.log(
            '[AuthenticatedImage] Successfully loaded image from cache'
          );
        } catch (fallbackErr) {
          // Both attempts failed
          if (
            fallbackErr instanceof Error &&
            fallbackErr.name === 'AbortError'
          ) {
            return;
          }

          console.error(
            '[AuthenticatedImage] Both authenticated and cached fetch failed:',
            fallbackErr
          );
          // Log token availability async
          getSessionToken().then((token) => {
            console.error('[AuthenticatedImage] Error details:', {
              message: err instanceof Error ? err.message : String(err),
              src,
              tokenAvailable: !!(propSessionToken || token),
            });
          });
          setError(true);
          setLoading(false);
          onError?.();
        }
      }
    };

    fetchImage();

    return () => {
      // Abort in-flight requests when component unmounts or src changes
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [src, propSessionToken, onError]);

  // Show loading state
  if (loading) {
    return (
      <LoadingPlaceholder className={className} style={style}>
        Loading image...
      </LoadingPlaceholder>
    );
  }

  // Show error state
  if (error) {
    return (
      <ErrorPlaceholder className={className} style={style}>
        Failed to load image
      </ErrorPlaceholder>
    );
  }

  // Show image if successfully loaded
  if (objectUrl) {
    return (
      <Image
        src={objectUrl}
        alt={alt}
        className={className}
        style={style}
        onLoad={onLoad}
        draggable={draggable}
        data-testid={testId}
      />
    );
  }

  // Fallback (shouldn't reach here)
  return (
    <PlaceholderContainer className={className}>
      No image available
    </PlaceholderContainer>
  );
};
