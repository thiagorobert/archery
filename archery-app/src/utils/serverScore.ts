import type { ArrowHit, Session } from '../types/archery';

interface ArrowScoreFields {
  score: number;
  isX: boolean;
}

/** True when the backend's score for an arrow differs from the local one */
export function scoreDiffers(
  local: ArrowScoreFields,
  server: ArrowScoreFields
): boolean {
  return local.score !== server.score || local.isX !== server.isX;
}

/**
 * Totals of a stored session record after one arrow's score changed from
 * `before` to `after` (the arrow count is unchanged).
 */
export function adjustTotals<
  T extends {
    totalScore: number;
    arrowCount: number;
    xCount: number;
    tenCount: number;
    average: number;
  },
>(record: T, before: ArrowScoreFields, after: ArrowScoreFields): T {
  const totalScore = record.totalScore - before.score + after.score;
  return {
    ...record,
    totalScore,
    xCount: record.xCount - (before.isX ? 1 : 0) + (after.isX ? 1 : 0),
    tenCount:
      record.tenCount -
      (before.score === 10 ? 1 : 0) +
      (after.score === 10 ? 1 : 0),
    average: record.arrowCount > 0 ? totalScore / record.arrowCount : 0,
  };
}

/**
 * The session with one arrow (by id) given the backend's score, and the end
 * and session totals recomputed. Returns the same object when the arrow is
 * not in the session or already has that score.
 */
export function applyServerScore(
  session: Session,
  arrowId: string,
  server: ArrowScoreFields
): Session {
  let changed = false;
  const ends = session.ends.map((end) => {
    if (!end.arrows.some((a) => a.id === arrowId && scoreDiffers(a, server))) {
      return end;
    }
    changed = true;
    const arrows = end.arrows.map((a) =>
      a.id === arrowId
        ? {
            ...a,
            score: server.score as ArrowHit['score'],
            isX: server.isX,
            isMiss: server.score === 0,
          }
        : a
    );
    return {
      ...end,
      arrows,
      endTotal: arrows.reduce((sum, a) => sum + a.score, 0),
    };
  });
  if (!changed) return session;

  const all = ends.flatMap((end) => end.arrows);
  const totalScore = ends.reduce((sum, end) => sum + end.endTotal, 0);
  return {
    ...session,
    ends,
    totalScore,
    arrowCount: all.length,
    xCount: all.filter((a) => a.isX).length,
    tenCount: all.filter((a) => a.score === 10).length,
    average: all.length > 0 ? totalScore / all.length : 0,
  };
}
