/**
 * Pictures of a darts session's visits (end pictures), from this device's
 * picture store, as object URLs by visit (end) id.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { getPicturesForSession } from '../../utils/offlineStorage';

export function useVisitPictures(sessionId: string | null) {
  const [pictures, setPictures] = useState<Map<string, string[]>>(new Map());
  const urls = useRef<string[]>([]);

  const refresh = useCallback(async () => {
    if (!sessionId) {
      setPictures(new Map());
      return;
    }
    const stored = await getPicturesForSession(sessionId);
    urls.current.forEach((url) => URL.revokeObjectURL(url));
    urls.current = [];
    const byVisit = new Map<string, string[]>();
    for (const picture of stored.sort((a, b) => a.createdAt - b.createdAt)) {
      const url = URL.createObjectURL(picture.blob);
      urls.current.push(url);
      byVisit.set(picture.endId, [...(byVisit.get(picture.endId) ?? []), url]);
    }
    setPictures(byVisit);
  }, [sessionId]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  useEffect(
    () => () => {
      urls.current.forEach((url) => URL.revokeObjectURL(url));
    },
    []
  );

  return { pictures, refresh };
}
