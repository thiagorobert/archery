/**
 * Loading this device's darts sessions from the in-browser backend: every
 * session (page by page, no cap), and the solo cricket personal best.
 */
import type { LocalBackend } from '@shared/localBackend/localBackend';
import { soloCricketBest } from './history';
import type { DartsSession } from './types';

type Backend = Pick<LocalBackend, 'getSessions' | 'getSession'>;

const PAGE_SIZE = 200;

/** Every session's list row (no ends), newest first */
export async function listSessions(backend: Backend): Promise<DartsSession[]> {
  const rows: DartsSession[] = [];
  for (let page = 1; ; page++) {
    const { sessions, pagination } = await backend.getSessions({
      page,
      limit: PAGE_SIZE,
    });
    rows.push(...(sessions as DartsSession[]));
    if (sessions.length === 0 || page >= pagination.totalPages) return rows;
  }
}

/** Every session with its visits and darts, newest first */
export async function loadSessions(backend: Backend): Promise<DartsSession[]> {
  const rows = await listSessions(backend);
  return Promise.all(
    rows.map(async (s) => (await backend.getSession(s.id)) as DartsSession)
  );
}

/**
 * The solo cricket personal best (fewest darts to close everything) from
 * the other finished solo games. Only those games are loaded in full: the
 * list rows carry the game.
 */
export async function loadSoloBest(
  backend: Backend,
  exceptId: string | null
): Promise<number | null> {
  const solo = (await listSessions(backend)).filter(
    (s) =>
      s.id !== exceptId &&
      s.isComplete &&
      s.game?.mode === 'cricket' &&
      s.game.players.length === 1
  );
  const games = await Promise.all(
    solo.map(async (s) => (await backend.getSession(s.id)) as DartsSession)
  );
  return soloCricketBest(games, exceptId);
}
