import React, { useCallback, useEffect, useState } from 'react';
import styled from 'styled-components';
import { sessionsApi } from '../utils/api';
import type { SessionSummary } from '@shared/utils/sessionHistory';

interface SessionHistoryListProps {
  onSessionClick: (sessionId: string) => void;
}

const PAGE_SIZE = 20;

const Container = styled.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 12px;
  }
`;

const Title = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  color: #374151;

  th {
    text-align: left;
    font-size: 12px;
    font-weight: 600;
    color: #6b7280;
    padding: 8px;
    border-bottom: 2px solid #e5e7eb;
  }

  td {
    padding: 10px 8px;
    border-bottom: 1px solid #f3f4f6;
  }

  @media (max-width: 768px) {
    font-size: 12px;

    th,
    td {
      padding: 6px 4px;
    }
  }
`;

const Row = styled.tr`
  cursor: pointer;

  &:hover,
  &:focus {
    background: #eff6ff;
    outline: none;
  }
`;

const Muted = styled.span`
  color: #9ca3af;
  font-size: 12px;
`;

const Message = styled.div`
  text-align: center;
  padding: 32px 16px;
  color: #6b7280;
  font-size: 14px;
`;

const RoundTag = styled.div`
  font-size: 12px;
  color: #1d4ed8;
`;

const PbBadge = styled.span`
  display: inline-block;
  margin-left: 6px;
  padding: 1px 6px;
  font-size: 11px;
  font-weight: 700;
  color: #92400e;
  background: #fef3c7;
  border-radius: 999px;
`;

const MoreButton = styled.button`
  display: block;
  margin: 16px auto 0;
  padding: 8px 16px;
  font-size: 14px;
  font-weight: 600;
  color: #3b82f6;
  background: #ffffff;
  border: 2px solid #3b82f6;
  border-radius: 8px;
  cursor: pointer;

  &:disabled {
    opacity: 0.5;
    cursor: default;
  }
`;

function formatDate(time: number): string {
  return new Date(time).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

const BOW_NAMES: Record<string, string> = {
  recurve: 'Recurve',
  compound: 'Compound',
  barebow: 'Barebow',
  longbow: 'Longbow',
  horse: 'Horse bow',
  yumi: 'Yumi',
};

/**
 * SessionHistoryList - past sessions (date, face, distance, bow, score,
 * arrows, average), newest first. A row opens the session detail.
 */
export const SessionHistoryList: React.FC<SessionHistoryListProps> = ({
  onSessionClick,
}) => {
  const [sessions, setSessions] = useState<SessionSummary[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (nextPage: number) => {
    setLoading(true);
    setError(null);
    try {
      const result = await sessionsApi.getHistory({
        page: nextPage,
        limit: PAGE_SIZE,
      });
      setSessions((current) =>
        nextPage === 1 ? result.sessions : [...current, ...result.sessions]
      );
      setPage(nextPage);
      setTotalPages(result.pagination.totalPages);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load history');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load(1);
  }, [load]);

  return (
    <Container data-testid="session-history">
      <Title>Session History</Title>
      {error && <Message>{error}</Message>}
      {!error && !loading && sessions.length === 0 && (
        <Message>No sessions yet. Shoot an end to start your history.</Message>
      )}
      {sessions.length > 0 && (
        <Table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Face</th>
              <th>Distance</th>
              <th>Bow</th>
              <th>Score</th>
              <th>Arrows</th>
              <th>Avg</th>
            </tr>
          </thead>
          <tbody>
            {sessions.map((session) => {
              const main = session.setups[0];
              // Other faces shot in the session (bow or distance
              // changes alone do not count here)
              const more =
                new Set(session.setups.map((s) => s.targetSize)).size - 1;
              return (
                <Row
                  key={session.id}
                  data-testid="session-history-row"
                  tabIndex={0}
                  onClick={() => onSessionClick(session.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSessionClick(session.id);
                    }
                  }}
                >
                  <td>
                    {formatDate(session.startTime)}
                    {!session.isComplete && (
                      <>
                        {' '}
                        <Muted>(in progress)</Muted>
                      </>
                    )}
                    {session.roundName && (
                      <RoundTag data-testid="session-history-round">
                        {session.roundName}
                      </RoundTag>
                    )}
                  </td>
                  <td>
                    {main?.targetSize ?? '—'}
                    {more > 0 && <Muted> +{more}</Muted>}
                  </td>
                  <td>{main?.distance ?? '—'}</td>
                  <td>
                    {main ? (BOW_NAMES[main.bowType] ?? main.bowType) : '—'}
                  </td>
                  <td>
                    <span data-testid="session-history-score">
                      {session.totalScore}
                    </span>
                    {session.personalBests.length > 0 && (
                      <PbBadge
                        data-testid="session-history-pb"
                        title={session.personalBests.join('\n')}
                      >
                        PB
                      </PbBadge>
                    )}
                  </td>
                  <td>{session.arrowCount}</td>
                  <td>{session.average.toFixed(2)}</td>
                </Row>
              );
            })}
          </tbody>
        </Table>
      )}
      {loading && <Message>Loading history...</Message>}
      {!loading && page < totalPages && (
        <MoreButton onClick={() => load(page + 1)}>Show more</MoreButton>
      )}
    </Container>
  );
};
