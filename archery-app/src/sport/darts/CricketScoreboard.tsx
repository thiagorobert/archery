import React from 'react';
import styled from 'styled-components';
import {
  CRICKET_TARGETS,
  isDead,
  markSymbol,
  mpr,
  targetLabel,
  type CricketState,
} from './cricket';
import { fmtMpr } from './history';
import { playerColor } from './players';

const Table = styled.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  table-layout: fixed;
  font-size: var(--cs-font, 14px);
  color: #1f2937;

  th,
  td {
    padding: 0 4px;
    height: var(--cs-row, 21px);
    text-align: center;
    line-height: 1;
  }

  thead th {
    height: var(--cs-head, 24px);
    font-size: calc(var(--cs-font, 14px) - 1px);
    font-weight: 700;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    border-radius: 6px 6px 0 0;
  }

  thead th:first-child {
    width: 3.2em;
  }

  th[scope='row'] {
    text-align: left;
    font-weight: 700;
    color: #374151;
  }

  tbody tr + tr > * {
    border-top: 1px solid #f3f4f6;
  }

  tbody tr[data-dead='true'] {
    opacity: 0.4;
  }

  tbody tr[data-dead='true'] th {
    text-decoration: line-through;
  }

  tfoot > tr:first-child > * {
    border-top: 2px solid #e5e7eb;
  }

  tfoot td {
    font-weight: 800;
    font-size: calc(var(--cs-font, 14px) + 1px);
  }

  tfoot tr.minor td,
  tfoot tr.minor th {
    font-size: calc(var(--cs-font, 14px) - 1px);
    font-weight: 600;
    color: #4b5563;
  }
`;

/** Scoreboard marks: a slash, a cross, a circled cross (closed) */
const Mark: React.FC<{ marks: number; color: string }> = ({ marks, color }) => {
  if (marks <= 0) return null;
  return (
    <svg
      viewBox="-10 -10 20 20"
      role="img"
      aria-label={markSymbol(marks)}
      style={{
        display: 'block',
        margin: '0 auto',
        width: 'var(--cs-mark, 18px)',
        height: 'var(--cs-mark, 18px)',
      }}
    >
      <path
        d={
          marks >= 2
            ? 'M-5.5 -5.5 L5.5 5.5 M5.5 -5.5 L-5.5 5.5'
            : 'M-5.5 5.5 L5.5 -5.5'
        }
        stroke={color}
        strokeWidth={2.4}
        strokeLinecap="round"
        fill="none"
      />
      {marks >= 3 && (
        <circle r={8.5} stroke={color} strokeWidth={2} fill="none" />
      )}
    </svg>
  );
};

// Players as rows (portrait phones): a short table, so the board keeps the
// height. The name column is wider; the targets and points share the rest.
const RowsTable = styled(Table)`
  th,
  td {
    padding: 0 1px;
  }

  thead th:first-child {
    width: 22%;
  }

  thead th {
    border-radius: 0;
    font-size: calc(var(--cs-font, 14px) - 2px);
    text-overflow: clip;
  }

  tbody th[scope='row'] {
    padding: 0 4px;
  }

  tbody th[scope='row'] {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    border-radius: 6px 0 0 6px;
  }

  tbody tr + tr > * {
    border-top: 1px solid #f3f4f6;
  }

  [data-dead='true'] {
    opacity: 0.4;
  }

  thead th[data-dead='true'] {
    text-decoration: line-through;
  }

  td.points {
    font-weight: 800;
    font-size: calc(var(--cs-font, 14px) + 1px);
    border-left: 2px solid #e5e7eb;
  }
`;

interface ScoreboardProps {
  state: CricketState;
  players: string[];
  /** The highlighted column: whose turn it is (or the winner) */
  current: number | null;
  totals?: boolean;
  /** Players as rows and targets as columns (portrait phones) */
  rows?: boolean;
  testId?: string;
}

/** The scoreboard with players as rows (same test ids as the columns one) */
const ScoreboardRows: React.FC<ScoreboardProps> = ({
  state,
  players,
  current,
  testId = 'cricket-scoreboard',
}) => {
  const solo = players.length === 1;
  const highlight = (i: number) =>
    i === current ? { background: `${playerColor(i)}14` } : undefined;
  return (
    <RowsTable data-testid={testId} data-layout="rows">
      <thead>
        <tr>
          <th scope="col" aria-label="Player" />
          {CRICKET_TARGETS.map((target) => (
            <th
              key={target}
              scope="col"
              data-dead={isDead(state.players, target)}
            >
              {targetLabel(target)}
            </th>
          ))}
          {!solo && <th scope="col">Pts</th>}
        </tr>
      </thead>
      <tbody>
        {state.players.map((p, i) => (
          <tr key={i}>
            <th
              scope="row"
              title={players[i]}
              data-testid="cricket-player"
              data-current={i === current}
              style={
                i === current
                  ? { background: playerColor(i), color: '#ffffff' }
                  : { color: playerColor(i) }
              }
            >
              {players[i]}
            </th>
            {CRICKET_TARGETS.map((target) => (
              <td
                key={target}
                data-testid={`cricket-marks-${target}-${i}`}
                data-marks={p.marks[target]}
                data-dead={isDead(state.players, target)}
                style={highlight(i)}
              >
                <Mark marks={p.marks[target]} color={playerColor(i)} />
              </td>
            ))}
            {!solo && (
              <td
                className="points"
                data-testid={`cricket-points-${i}`}
                style={highlight(i)}
              >
                {p.points}
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </RowsTable>
  );
};

/**
 * The cricket scoreboard: targets 20 to 15 and the bull as rows, one column
 * per player with their marks, and their points underneath (not in solo).
 * The current player's column is highlighted; a dead target is greyed out.
 * With `totals`, darts thrown and MPR rows too (the summary). With `rows`,
 * players are the rows instead (no totals).
 */
export const CricketScoreboard: React.FC<ScoreboardProps> = (props) => {
  if (props.rows) return <ScoreboardRows {...props} />;
  const {
    state,
    players,
    current,
    totals = false,
    testId = 'cricket-scoreboard',
  } = props;
  const solo = players.length === 1;
  const highlight = (i: number) =>
    i === current ? { background: `${playerColor(i)}14` } : undefined;
  return (
    <Table data-testid={testId}>
      <thead>
        <tr>
          <th scope="col" aria-label="Target" />
          {players.map((name, i) => (
            <th
              key={i}
              scope="col"
              title={name}
              data-testid="cricket-player"
              data-current={i === current}
              style={
                i === current
                  ? { background: playerColor(i), color: '#ffffff' }
                  : { color: playerColor(i) }
              }
            >
              {name}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {CRICKET_TARGETS.map((target) => (
          <tr key={target} data-dead={isDead(state.players, target)}>
            <th scope="row">{targetLabel(target)}</th>
            {state.players.map((p, i) => (
              <td
                key={i}
                data-testid={`cricket-marks-${target}-${i}`}
                data-marks={p.marks[target]}
                style={highlight(i)}
              >
                <Mark marks={p.marks[target]} color={playerColor(i)} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
      {(!solo || totals) && (
        <tfoot>
          {!solo && (
            <tr>
              <th scope="row">Pts</th>
              {state.players.map((p, i) => (
                <td
                  key={i}
                  data-testid={`cricket-points-${i}`}
                  style={highlight(i)}
                >
                  {p.points}
                </td>
              ))}
            </tr>
          )}
          {totals && (
            <>
              <tr className="minor">
                <th scope="row">Darts</th>
                {state.players.map((p, i) => (
                  <td key={i} data-testid={`cricket-darts-${i}`}>
                    {p.darts}
                  </td>
                ))}
              </tr>
              <tr className="minor">
                <th scope="row">MPR</th>
                {state.players.map((p, i) => (
                  <td key={i} data-testid={`cricket-mpr-${i}`}>
                    {fmtMpr(mpr(p))}
                  </td>
                ))}
              </tr>
            </>
          )}
        </tfoot>
      )}
    </Table>
  );
};
