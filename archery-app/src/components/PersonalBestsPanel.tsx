import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { sessionsApi } from '../utils/api';
import type { PersonalBests } from '@shared/utils/personalBests';

interface PersonalBestsPanelProps {
  /** Open a session's detail */
  onSessionClick?: (sessionId: string) => void;
}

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
  margin: 0 0 12px 0;
`;

const SubTitle = styled.h4`
  font-size: 14px;
  font-weight: 600;
  color: #6b7280;
  margin: 16px 0 8px 0;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  color: #374151;

  th {
    text-align: left;
    font-size: 12px;
    color: #6b7280;
    padding: 6px 8px;
    border-bottom: 2px solid #e5e7eb;
  }

  td {
    padding: 8px;
    border-bottom: 1px solid #f3f4f6;
  }
`;

const LinkButton = styled.button`
  background: none;
  border: none;
  /* The tap area fills the row's height (the cell's padding), so it is
     finger-sized without taking room or overlapping the next row's link */
  padding: 8px 0;
  margin: -8px 0;
  color: #3b82f6;
  cursor: pointer;
  font-size: 14px;
`;

const Message = styled.p`
  font-size: 14px;
  color: #6b7280;
  margin: 0;
`;

function day(time: number): string {
  return new Date(time).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * PersonalBestsPanel - best score per round shot in full; best end and
 * most Xs per distance and face. Not affected by the metrics filters.
 */
export const PersonalBestsPanel: React.FC<PersonalBestsPanelProps> = ({
  onSessionClick,
}) => {
  const [bests, setBests] = useState<PersonalBests | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    sessionsApi
      .getPersonalBests()
      .then((b) => {
        if (!cancelled) setBests(b);
      })
      .catch((err: unknown) => {
        if (!cancelled)
          setError(err instanceof Error ? err.message : 'Failed to load');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const when = (sessionId: string, startTime: number) =>
    onSessionClick ? (
      <LinkButton onClick={() => onSessionClick(sessionId)}>
        {day(startTime)}
      </LinkButton>
    ) : (
      day(startTime)
    );

  return (
    <Container data-testid="personal-bests">
      <Title>Personal Bests</Title>
      {error && <Message>{error}</Message>}
      {bests && bests.rounds.length === 0 && bests.setups.length === 0 && (
        <Message>No personal bests yet.</Message>
      )}
      {bests && bests.rounds.length > 0 && (
        <>
          <SubTitle>Rounds</SubTitle>
          <Table>
            <thead>
              <tr>
                <th>Round</th>
                <th>Best</th>
                <th>10s / Xs</th>
                <th>Shot</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {bests.rounds.map((r) => (
                <tr key={r.roundId} data-testid="pb-round-row">
                  <td>{r.name}</td>
                  <td data-testid="pb-round-score">
                    {r.score} / {r.maxScore}
                  </td>
                  <td>
                    {r.tenCount} / {r.xCount}
                  </td>
                  <td>{r.attempts}×</td>
                  <td>{when(r.sessionId, r.startTime)}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </>
      )}
      {bests && bests.setups.length > 0 && (
        <>
          <SubTitle>By distance and face</SubTitle>
          <Table>
            <thead>
              <tr>
                <th>Distance / face</th>
                <th>Best end</th>
                <th>Most Xs in a session</th>
              </tr>
            </thead>
            <tbody>
              {bests.setups.map((s) => (
                <tr
                  key={`${s.distance}|${s.targetSize}`}
                  data-testid="pb-setup-row"
                >
                  <td>
                    {s.distance} · {s.targetSize}
                  </td>
                  <td>
                    {s.bestEnds.map((e) => (
                      <div key={e.arrowsPerEnd}>
                        {e.score} ({e.arrowsPerEnd} arrows),{' '}
                        {when(e.sessionId, e.startTime)}
                      </div>
                    ))}
                  </td>
                  <td>
                    {s.mostXs ? (
                      <>
                        {s.mostXs.xCount},{' '}
                        {when(s.mostXs.sessionId, s.mostXs.startTime)}
                      </>
                    ) : (
                      '—'
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </>
      )}
    </Container>
  );
};
