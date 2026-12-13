/**
 * Solo cricket: the personal best (fewest darts to close everything) from
 * this device's other games, loaded once per game.
 */
import { useEffect, useState } from 'react';
import { localBackend } from '../../localMode/backendInstance';
import { loadSoloBest } from './sessions';

/**
 * The best in darts; null: no other solo game closed out yet; undefined:
 * still loading (or not a solo game), so nothing is said about it yet
 */
export function useSoloBest(
  sessionId: string | null,
  solo: boolean
): number | null | undefined {
  const key = solo ? sessionId : null;
  const [loaded, setLoaded] = useState<{
    key: string;
    best: number | null;
  } | null>(null);

  useEffect(() => {
    if (!key) return;
    let cancelled = false;
    loadSoloBest(localBackend(), key).then(
      (best) => {
        if (!cancelled) setLoaded({ key, best });
      },
      (e) => console.error('[darts] Could not load the best:', e)
    );
    return () => {
      cancelled = true;
    };
  }, [key]);

  return key && loaded?.key === key ? loaded.best : undefined;
}
