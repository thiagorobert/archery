import React, { useEffect, useMemo, useState } from 'react';
import styled from 'styled-components';
import { localBackend } from '../../localMode/backendInstance';
import {
  assessDartsGrouping,
  dartsStats,
  describeBias,
  type AimGrouping,
} from './stats';
import { gameName } from './game';
import { fmtMpr, gameResult, plural } from './history';
import { loadSessions } from './sessions';
import type { DartsSession } from './types';
import { GREEN } from './ui';
import { useUserProfile } from '../../hooks/useUserProfile';

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 8px;
`;

const Panel = styled.div`
  background: #f9fafb;
  border-radius: 12px;
  padding: 14px;
  width: min(640px, 100%);
  max-height: 94vh;
  overflow: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Title = styled.h2`
  margin: 0;
  font-size: 18px;
  color: ${GREEN};
`;

const Close = styled.button`
  border: none;
  background: none;
  font-size: 26px;
  line-height: 1;
  cursor: pointer;
  color: #6b7280;
`;

const Filters = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;

  select {
    padding: 6px 8px;
    border-radius: 6px;
    border: 1px solid #d1d5db;
    font-size: 14px;
    background: #ffffff;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 8px;
`;

const Tile = styled.div`
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 8px 10px;

  .value {
    font-size: 22px;
    font-weight: 800;
    color: #111827;
  }

  .label {
    font-size: 12px;
    color: #6b7280;
  }
`;

const Section = styled.div`
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 10px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
`;

const Note = styled.p`
  margin: 0;
  font-size: 12px;
  color: #6b7280;
`;

const Games = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 10px;

  li {
    display: flex;
    gap: 8px;
    align-items: baseline;
    flex-wrap: wrap;
    padding: 6px 10px;
    font-size: 14px;
  }

  li + li {
    border-top: 1px solid #f3f4f6;
  }

  .date {
    color: #6b7280;
    font-size: 12px;
    min-width: 84px;
  }

  .game {
    font-weight: 700;
    color: #1f2937;
  }

  .result {
    color: #374151;
  }
`;

const SectionTitle = styled.h3`
  margin: 0;
  font-size: 15px;
  color: ${GREEN};
`;

type GameFilter = 'all' | 'practice' | '501' | '301' | 'cricket';

/** Games in the recent games list */
const RECENT_GAMES = 10;

const fmt = (value: number | null, digits = 1) =>
  value === null ? '–' : value.toFixed(digits);
const pct = (value: number | null) =>
  value === null ? '–' : `${(value * 100).toFixed(1)}%`;

const Stat: React.FC<{ label: string; value: string; testId: string }> = ({
  label,
  value,
  testId,
}) => (
  <Tile data-testid={testId}>
    <div className="value">{value}</div>
    <div className="label">{label}</div>
  </Tile>
);

/** Offsets from the aim point, ±6 cm, with the bias marked */
const Scatter: React.FC<{ group: AimGrouping }> = ({ group }) => {
  const R = 6;
  return (
    <svg
      viewBox={`${-R} ${-R} ${2 * R} ${2 * R}`}
      width={180}
      height={180}
      data-testid="grouping-scatter"
      style={{ background: '#f3f4f6', borderRadius: 8 }}
    >
      <circle r={group.cep} fill="rgba(20, 83, 45, 0.15)" />
      <path
        d={`M${-R} 0 H${R} M0 ${-R} V${R}`}
        stroke="#9ca3af"
        strokeWidth={0.05}
      />
      {group.offsets.map((o, i) => (
        <circle
          key={i}
          cx={Math.max(-R, Math.min(R, o.x))}
          cy={Math.max(-R, Math.min(R, o.y))}
          r={0.22}
          fill="#3b82f6"
          data-testid="grouping-dart"
        />
      ))}
      <circle
        cx={group.bias.x}
        cy={group.bias.y}
        r={0.35}
        fill="none"
        stroke="#dc2626"
        strokeWidth={0.12}
      />
    </svg>
  );
};

function matches(session: DartsSession, filter: GameFilter): boolean {
  if (filter === 'all') return true;
  const game = session.game ?? { mode: 'practice' as const };
  if (filter === 'practice') return game.mode === 'practice';
  if (filter === 'cricket') return game.mode === 'cricket';
  return game.mode === 'x01' && String(game.start) === filter;
}

/** Darts stats over this device's sessions, newest first */
export const DartsStats: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [sessions, setSessions] = useState<DartsSession[] | null>(null);
  const [game, setGame] = useState<GameFilter>('all');
  const [last, setLast] = useState<number>(0);
  const [aim, setAim] = useState<string | null>(null);
  // Player 1's stats: "Robin's stats" once the profile has a name
  const owner = useUserProfile().profile?.displayName.trim();

  useEffect(() => {
    loadSessions(localBackend()).then(setSessions, (e) => {
      console.error('[darts] Could not load the stats:', e);
      setSessions([]);
    });
  }, []);

  const chosen = useMemo(
    () =>
      (sessions ?? [])
        .filter((s) => s.arrowCount > 0 && matches(s, game))
        .slice(0, last || undefined),
    [sessions, game, last]
  );
  const stats = useMemo(() => dartsStats(chosen), [chosen]);

  const group =
    stats.grouping.find((g) => g.aim === aim) ?? stats.grouping[0] ?? null;

  return (
    <Overlay onClick={onClose} data-testid="darts-stats">
      <Panel onClick={(e) => e.stopPropagation()}>
        <Header>
          <Title data-testid="stats-title">
            {owner ? `${owner}'s stats` : 'Stats'}
          </Title>
          <Close onClick={onClose} aria-label="Close" data-testid="stats-close">
            ×
          </Close>
        </Header>
        <Filters>
          <select
            value={game}
            onChange={(e) => setGame(e.target.value as GameFilter)}
            data-testid="stats-game-filter"
            aria-label="Game"
          >
            <option value="all">All games</option>
            <option value="practice">Free practice</option>
            <option value="501">501</option>
            <option value="301">301</option>
            <option value="cricket">Cricket</option>
          </select>
          <select
            value={last}
            onChange={(e) => setLast(Number(e.target.value))}
            data-testid="stats-range-filter"
            aria-label="Sessions"
          >
            <option value={0}>All sessions</option>
            <option value={1}>Last session</option>
            <option value={5}>Last 5 sessions</option>
            <option value={10}>Last 10 sessions</option>
          </select>
        </Filters>
        {sessions === null ? (
          <Note>Loading…</Note>
        ) : (
          <>
            <Note data-testid="stats-scope">
              {stats.sessions} session{stats.sessions === 1 ? '' : 's'} ·{' '}
              {stats.darts} darts
            </Note>
            <Grid>
              <Stat
                label="3-dart average"
                value={fmt(stats.threeDartAverage, 2)}
                testId="stat-3da"
              />
              <Stat
                label="First 9 average (x01)"
                value={fmt(stats.firstNineAverage, 2)}
                testId="stat-first9"
              />
              <Stat
                label={`Checkout % (${stats.legsWon}/${stats.dartsAtDouble} darts at double)`}
                value={pct(stats.checkoutPercent)}
                testId="stat-checkout"
              />
              <Stat
                label="Highest checkout"
                value={
                  stats.highestCheckout === null
                    ? '–'
                    : String(stats.highestCheckout)
                }
                testId="stat-high-checkout"
              />
              <Stat
                label={`Doubles hit (${stats.doubles.hit}/${stats.doubles.aimed} aimed)`}
                value={pct(stats.doubles.rate)}
                testId="stat-doubles"
              />
              <Stat
                label={`Trebles hit (${stats.trebles.hit}/${stats.trebles.aimed} aimed)`}
                value={pct(stats.trebles.rate)}
                testId="stat-trebles"
              />
              <Stat
                label="180s"
                value={String(stats.visits.ton80)}
                testId="stat-180"
              />
              <Stat
                label="140+"
                value={String(stats.visits.ton40)}
                testId="stat-140"
              />
              <Stat
                label="100+"
                value={String(stats.visits.ton)}
                testId="stat-100"
              />
              <Stat
                label="MPR (cricket)"
                value={fmtMpr(stats.cricket.mpr)}
                testId="stat-mpr"
              />
              <Stat
                label={`Cricket games won with friends (of ${stats.cricket.games})`}
                value={String(stats.cricket.won)}
                testId="stat-cricket-won"
              />
              <Stat
                label={`Solo cricket best (${plural(stats.cricket.soloClosed, 'game')} closed out)`}
                value={
                  stats.cricket.soloBest === null
                    ? '–'
                    : plural(stats.cricket.soloBest, 'dart')
                }
                testId="stat-cricket-solo-best"
              />
            </Grid>
            {group ? (
              <Section data-testid="grouping">
                <Scatter group={group} />
                <div
                  style={{ display: 'flex', flexDirection: 'column', gap: 4 }}
                >
                  <label>
                    Aimed at{' '}
                    <select
                      value={group.aim}
                      onChange={(e) => setAim(e.target.value)}
                      data-testid="grouping-aim"
                    >
                      {stats.grouping.map((g) => (
                        <option key={g.aim} value={g.aim}>
                          {g.aim} ({g.darts})
                        </option>
                      ))}
                    </select>
                  </label>
                  <strong data-testid="grouping-assessment">
                    {assessDartsGrouping(group.meanRadius, group.darts)}
                  </strong>
                  <span data-testid="grouping-bias">
                    Bias: {describeBias(group.bias)}
                  </span>
                  <span data-testid="grouping-hits">
                    In the bed: {group.hits}/{group.darts}
                  </span>
                  <span>Mean radius {group.meanRadius.toFixed(1)} cm</span>
                  <span>CEP {group.cep.toFixed(1)} cm</span>
                  <span>Radial SD {group.radialStdDev.toFixed(1)} cm</span>
                  <span>
                    Extreme spread {group.extremeSpread.toFixed(1)} cm
                  </span>
                </div>
              </Section>
            ) : (
              <Note>Grouping needs darts with an aim point.</Note>
            )}
            {chosen.length > 0 && (
              <>
                <SectionTitle>Recent games</SectionTitle>
                <Games data-testid="recent-games">
                  {chosen.slice(0, RECENT_GAMES).map((s) => (
                    <li key={s.id} data-testid="recent-game">
                      <span className="date">
                        {new Date(s.startTime).toLocaleString(undefined, {
                          day: 'numeric',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                      <span className="game">
                        {gameName(s.game ?? { mode: 'practice' })}
                        {s.game?.mode === 'cricket' &&
                          s.game.players.length > 1 &&
                          ` (${s.game.players.join(', ')})`}
                      </span>
                      <span className="result" data-testid="recent-game-result">
                        {gameResult(s)}
                      </span>
                    </li>
                  ))}
                </Games>
              </>
            )}
            <Note>
              Only your darts count (player 1 in a game with friends). Cricket
              darts count for the hit rates and grouping, not the 3-dart
              average; MPR is the marks that closed or scored per three darts.
              Busted visits count as darts thrown that score 0. Checkout % =
              legs won / darts thrown at a double on a one-dart finish (2–40
              even, or the bull). Grouping uses each dart&apos;s offset from the
              middle of the bed it was aimed at; the red ring is the bias and
              the shaded disc the CEP (half the darts). The assessment
              thresholds are provisional.
            </Note>
          </>
        )}
      </Panel>
    </Overlay>
  );
};
