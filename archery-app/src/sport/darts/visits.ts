/**
 * Visits: a session's ends hold up to three darts each (pure helpers).
 */
import { scoreDart, type Bed } from './board';
import type { DartArrow, DartsSession, Visit } from './types';

export const DARTS_PER_VISIT = 3;

/**
 * The visit the next dart goes into: the latest visit with darts if it is
 * not over, else an empty visit after it (undo can leave one), else none (a
 * new visit is created).
 */
export function nextVisit(
  session: DartsSession | null,
  isOver: (end: Visit) => boolean = (end) =>
    end.arrows.length >= DARTS_PER_VISIT
): Visit | null {
  if (!session) return null;
  const ends = session.ends;
  const latest = lastDart(session)?.end;
  if (latest && !isOver(latest)) return latest;
  const index = latest ? ends.indexOf(latest) : -1;
  return ends.slice(index + 1).find((end) => end.arrows.length === 0) ?? null;
}

/** The latest dart of the session, with the visit (end) holding it */
export function lastDart(
  session: DartsSession | null
): { end: Visit; arrow: DartArrow } | null {
  if (!session) return null;
  for (let i = session.ends.length - 1; i >= 0; i--) {
    const end = session.ends[i]!;
    const arrow = end.arrows[end.arrows.length - 1];
    if (arrow) return { end, arrow };
  }
  return null;
}

/** The bed a dart hit: its stored bed, or (older darts) from where it landed */
export function bedOf(arrow: DartArrow): Bed {
  if (arrow.dart) {
    return { segment: arrow.dart.segment, multiplier: arrow.dart.multiplier };
  }
  const { segment, multiplier } = scoreDart(arrow.x, arrow.y);
  return { segment, multiplier };
}
