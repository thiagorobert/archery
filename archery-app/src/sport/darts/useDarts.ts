/**
 * The darts practice state for React: the current session, kept in the
 * in-browser backend by the darts store (dartsStore.ts, where the rules for
 * sessions, visits and failed saves live).
 */
import { useEffect, useMemo, useState } from 'react';
import { localBackend } from '../../localMode/backendInstance';
import { createDartsStore, type DartsStore } from './dartsStore';
import type { DartsSession } from './types';

type UseDarts = Omit<DartsStore, 'resume' | 'settled'> & {
  session: DartsSession | null;
  isLoading: boolean;
  error: string | null;
};

export function useDarts(): UseDarts {
  const [session, setSession] = useState<DartsSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const store = useMemo(
    () =>
      createDartsStore(localBackend(), {
        onSession: setSession,
        onError: setError,
      }),
    []
  );

  // Resume the latest unfinished session
  useEffect(() => {
    let cancelled = false;
    store.resume().finally(() => {
      if (!cancelled) setIsLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [store]);

  return {
    session,
    isLoading,
    error,
    startGame: store.startGame,
    throwDart: store.throwDart,
    undo: store.undo,
    editLastDart: store.editLastDart,
    finishSession: store.finishSession,
    newSession: store.newSession,
  };
}
