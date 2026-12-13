/**
 * Archery: each end of a session with its pictures, for the summary's end
 * cards and the photo viewer.
 */
import type { GalleryPhoto } from './gallery';

/** What the summary needs of an end picture (useSessionPictures) */
export interface EndPictureLike {
  id: string;
  endId: string;
  /** 0 when not known */
  endNumber: number;
  url: string;
  width?: number;
  height?: number;
  createdAt?: number;
}

/** What the summary needs of an end */
interface EndLike {
  id: string;
  endNumber: number;
  endTotal: number;
}

/** "End 1 · 30 points" */
export function endCaption(end: EndLike): string {
  return `End ${end.endNumber} · ${end.endTotal} point${end.endTotal === 1 ? '' : 's'}`;
}

/** "Other photo": a picture whose end isn't in the session any more */
const OTHER_PHOTO_CAPTION = 'Other photo';

/**
 * The ends in order, each with its pictures (oldest first). A picture
 * belongs to the end with its end id, else (ids from another device or the
 * backend) to the end with its end number. Pictures of no end (their end
 * was lost) are kept apart, in `others`, so they still show.
 */
export function endsWithPhotos<E extends EndLike>(
  ends: readonly E[],
  pictures: readonly EndPictureLike[]
): { ends: { end: E; photos: GalleryPhoto[] }[]; others: GalleryPhoto[] } {
  const sorted = [...ends].sort((a, b) => a.endNumber - b.endNumber);
  const byId = new Map(sorted.map((end) => [end.id, end]));
  const byNumber = new Map(sorted.map((end) => [end.endNumber, end]));
  const photos = new Map<E, GalleryPhoto[]>();
  const others: GalleryPhoto[] = [];
  const ordered = [...pictures].sort(
    (a, b) => (a.createdAt ?? 0) - (b.createdAt ?? 0)
  );
  for (const picture of ordered) {
    const end =
      byId.get(picture.endId) ??
      (picture.endNumber > 0 ? byNumber.get(picture.endNumber) : undefined);
    if (!end) {
      others.push({
        key: picture.id,
        url: picture.url,
        alt: 'Session picture',
        caption: OTHER_PHOTO_CAPTION,
        width: picture.width || undefined,
        height: picture.height || undefined,
      });
      continue;
    }
    photos.set(end, [
      ...(photos.get(end) ?? []),
      {
        key: picture.id,
        url: picture.url,
        alt: `End ${end.endNumber} picture`,
        caption: endCaption(end),
        width: picture.width || undefined,
        height: picture.height || undefined,
      },
    ]);
  }
  return {
    ends: sorted.map((end) => ({ end, photos: photos.get(end) ?? [] })),
    others,
  };
}
