import React, { useMemo, useState } from 'react';
import styled from 'styled-components';
import type { End } from '../types/archery';
import { TargetVisualization } from './TargetVisualization';
import { PhotoStrip } from './photos/PhotoStrip';
import { PhotoViewer } from './photos/PhotoViewer';
import { galleryOf, indexOfPhoto } from './photos/gallery';
import { endsWithPhotos, type EndPictureLike } from './photos/endPhotos';

/**
 * The session summary's ends: one card per end with its target (tap: the
 * end's detail) and that end's pictures right beside it, as tall as the
 * target and uncropped (tap: full screen, PhotoViewer). Ends without
 * pictures are just their target, so the cards flow several to a row.
 * Pictures whose end is gone show last, under "Other photos".
 */

const Panel = styled.div`
  /* Target (and picture) height: smaller on phones */
  --end-size: 150px;
  --photo-h: var(--end-size);
  background: #ffffff;
  border-radius: 12px;
  padding: 12px;
  border: 1px solid #e5e7eb;
  box-sizing: border-box;
  overflow: auto;

  @media (max-width: 768px), (max-height: 500px) {
    --end-size: 120px;
    padding: 8px;
  }

  /* Phones turned sideways: a row of ends fits beside the statistics */
  @media (max-height: 500px) {
    --end-size: 100px;
  }
`;

const Flow = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 10px;

  @media (max-width: 768px), (max-height: 500px) {
    gap: 8px;
  }
`;

// The pictures go beside the target, or under it when there's no room
// (the narrowest phones), never cropped to fit
const EndCard = styled.li`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 8px;
  max-width: 100%;
  min-width: 0;
  padding: 6px;
  box-sizing: border-box;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
`;

const EndButton = styled.button`
  flex: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 0;
  border: none;
  background: none;
  font: inherit;
  color: inherit;
  cursor: pointer;
  border-radius: 6px;

  &:focus-visible {
    outline: 3px solid #3b82f6;
    outline-offset: 2px;
  }
`;

const EndLabel = styled.span`
  font-size: 12px;
  font-weight: 600;
  color: #1f2937;
  white-space: nowrap;
`;

const OtherCard = styled(EndCard)`
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
`;

const TargetBox = styled.span`
  display: block;
  width: var(--end-size);
  height: var(--end-size);
`;

const Empty = styled.div`
  text-align: center;
  color: #9ca3af;
  font-style: italic;
  padding: 40px 20px;
  font-size: 16px;
`;

export const SummaryEnds: React.FC<{
  ends: End[];
  pictures: EndPictureLike[];
  /** Tapping an end's target: its detail */
  onSelectEnd: (end: End) => void;
  className?: string;
}> = ({ ends, pictures, onSelectEnd, className }) => {
  const { ends: groups, others } = useMemo(
    () => endsWithPhotos(ends, pictures),
    [ends, pictures]
  );
  const gallery = useMemo(
    () => galleryOf([...groups, { photos: others }]),
    [groups, others]
  );
  const [open, setOpen] = useState<number | null>(null);
  const openPhoto = (key: string) => setOpen(indexOfPhoto(gallery, key));
  // The pictures went away (reloaded): the viewer closes for good, rather
  // than open again by itself when they come back
  if (open !== null && gallery.length === 0) setOpen(null);

  return (
    <Panel className={className} data-testid="summary-ends">
      {groups.length === 0 ? (
        <Empty>No ends in this session.</Empty>
      ) : (
        <Flow>
          {groups.map(({ end, photos }) => (
            <EndCard
              key={end.id}
              data-testid="summary-end"
              data-end-number={end.endNumber}
            >
              <EndButton
                type="button"
                onClick={() => onSelectEnd(end)}
                title="Show this end"
                aria-label={`End ${end.endNumber} - ${end.endTotal} points: show this end`}
              >
                <EndLabel data-testid="summary-end-label">
                  End {end.endNumber} - {end.endTotal} points
                </EndLabel>
                <TargetBox data-testid="summary-end-target">
                  <TargetVisualization
                    size={end.targetSize || '122cm'}
                    arrows={end.arrows}
                    width={300}
                    height={300}
                    showNumbers={false}
                    showArrowScores={true}
                    expansionFactor={1.3}
                  />
                </TargetBox>
              </EndButton>
              <PhotoStrip
                photos={photos}
                onOpen={(photo) => openPhoto(photo.key)}
                testId="end-photo"
              />
            </EndCard>
          ))}
          {others.length > 0 && (
            <OtherCard data-testid="summary-other-photos">
              <EndLabel>Other photos</EndLabel>
              <PhotoStrip
                photos={others}
                onOpen={(photo) => openPhoto(photo.key)}
                testId="other-photo"
              />
            </OtherCard>
          )}
        </Flow>
      )}
      {open !== null && gallery.length > 0 && (
        <PhotoViewer
          photos={gallery}
          index={Math.min(open, gallery.length - 1)}
          onIndexChange={setOpen}
          onClose={() => setOpen(null)}
        />
      )}
    </Panel>
  );
};
