import React from 'react';
import styled from 'styled-components';
import { PhotoImage } from './PhotoImage';
import { aspectRatioOf, type GalleryPhoto } from './gallery';

/**
 * The photos of one end (archery) or visit (darts) in the session summary,
 * beside that end's target or that visit's darts. Each is uncropped at the
 * strip's height (--photo-h, set by the summary) and opens the full-screen
 * viewer (PhotoViewer) when tapped. Very wide photos are cut at twice the
 * height so one panorama can't push the rest of the row away.
 */

const Strip = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: flex-start;
  min-width: 0;
`;

const ThumbButton = styled.button`
  display: block;
  flex: none;
  height: var(--photo-h, 140px);
  max-width: 100%;
  padding: 0;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  overflow: hidden;
  background: #f3f4f6;
  cursor: zoom-in;

  &:hover {
    border-color: #9ca3af;
  }

  &:focus-visible {
    outline: 3px solid #3b82f6;
    outline-offset: 2px;
  }
`;

const ThumbImage = styled(PhotoImage)`
  display: block;
  height: 100%;
  width: auto;
  min-width: calc(var(--photo-h, 140px) / 2);
  max-width: min(100%, calc(var(--photo-h, 140px) * 2));
  object-fit: cover;
`;

export const PhotoStrip: React.FC<{
  photos: GalleryPhoto[];
  onOpen: (photo: GalleryPhoto) => void;
  /** Test id of each photo's button */
  testId?: string;
  className?: string;
}> = ({ photos, onOpen, testId, className }) => {
  if (photos.length === 0) return null;
  return (
    <Strip className={className} data-testid="photo-strip">
      {photos.map((photo) => {
        const ratio = aspectRatioOf(photo);
        return (
          <ThumbButton
            key={photo.key}
            type="button"
            onClick={(event) => {
              // Safari doesn't focus a clicked button: focus it, so the
              // viewer gives focus back to it on close
              event.currentTarget.focus();
              onOpen(photo);
            }}
            aria-label={`View ${photo.alt}`}
            title="View full size"
            data-testid={testId}
          >
            <ThumbImage
              src={photo.url}
              alt={photo.alt}
              // The stored size holds the place until the photo loads; then
              // its own shape wins (stored sizes can be wrong: EXIF rotation)
              style={ratio ? { aspectRatio: `auto ${ratio}` } : undefined}
            />
          </ThumbButton>
        );
      })}
    </Strip>
  );
};
