/**
 * Darts: each visit of a session with its pictures, for the summary's visit
 * rows and the photo viewer (components/photos).
 */
import type { GalleryPhoto } from '../../components/photos/gallery';

/** What the caption says about a visit */
interface VisitCaptionParts {
  number: number;
  /** Multi-player games: who threw it */
  player?: string;
  /** The darts as labels: "T20", "20", "Bull", "Miss" */
  darts: string[];
  /** What the visit counted: "85", "4 marks +20" */
  result: string;
  /** "bust", "checkout" */
  notes?: string[];
}

/** "Visit 3 · T20 · 20 · 5 = 85", "Visit 7 · Bob · T20 · D16 = 92 · checkout" */
export function visitCaption({
  number,
  player,
  darts,
  result,
  notes = [],
}: VisitCaptionParts): string {
  const head = [`Visit ${number}`, ...(player ? [player] : []), ...darts];
  return [`${head.join(' · ')} = ${result}`, ...notes].join(' · ');
}

/**
 * Each visit with its pictures (object URLs by visit id, oldest first), in
 * the visits' order
 */
export function visitsWithPhotos<V extends { id: string; endNumber: number }>(
  visits: readonly V[],
  pictures: ReadonlyMap<string, readonly string[]>,
  caption: (visit: V) => string
): { visit: V; photos: GalleryPhoto[] }[] {
  return visits.map((visit) => {
    const urls = pictures.get(visit.id) ?? [];
    const text = urls.length > 0 ? caption(visit) : '';
    return {
      visit,
      photos: urls.map((url) => ({
        key: url,
        url,
        alt: `Visit ${visit.endNumber} picture`,
        caption: text,
      })),
    };
  });
}
