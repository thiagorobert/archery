import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { sessionsApi } from '../utils/api';
import { GroupingAnalysis } from './GroupingAnalysis';
import { FatigueSplitCard } from './FatigueSplitCard';
import type { ArrowHit } from '../types/archery';
import type { SessionDetail } from '@shared/utils/sessionHistory';
import { getRound } from '@shared/constants/rounds';

interface SessionDetailViewProps {
  sessionId: string;
  onBack: () => void;
}

const BackButton = styled.button`
  background: transparent;
  border: none;
  color: #3b82f6;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  /* Finger-sized on touch screens */
  min-height: 40px;
  padding: 4px 0;
  margin-bottom: 4px;
`;

const Card = styled.div`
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

const RoundLine = styled.div`
  font-size: 14px;
  color: #1d4ed8;
  margin: -4px 0 12px 0;
`;

const Stats = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px 32px;
  font-size: 14px;
  color: #6b7280;

  strong {
    color: #1f2937;
    font-size: 18px;
    display: block;
  }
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

const Message = styled.div`
  text-align: center;
  padding: 40px 16px;
  color: #6b7280;
`;

function arrowLabel(arrow: ArrowHit): string {
  if (arrow.isMiss || arrow.score === 0) return 'M';
  if (arrow.isX) return 'X';
  return String(arrow.score);
}

/** Highest first, the way score sheets list an end */
function sortedLabels(arrows: ArrowHit[]): string {
  return arrows
    .slice()
    .sort((a, b) => b.score - a.score || Number(b.isX) - Number(a.isX))
    .map(arrowLabel)
    .join(' ');
}

/**
 * SessionDetailView - one past session: totals, per-end scores, an
 * end-by-end chart, the grouping plot and the fatigue split
 */
export const SessionDetailView: React.FC<SessionDetailViewProps> = ({
  sessionId,
  onBack,
}) => {
  const [detail, setDetail] = useState<SessionDetail | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setDetail(null);
    setError(null);
    sessionsApi
      .getSession(sessionId)
      .then((d) => {
        if (!cancelled) setDetail(d);
      })
      .catch((err: unknown) => {
        if (!cancelled)
          setError(err instanceof Error ? err.message : 'Failed to load');
      });
    return () => {
      cancelled = true;
    };
  }, [sessionId]);

  const back = (
    <BackButton onClick={onBack} data-testid="session-detail-back">
      ← Back
    </BackButton>
  );

  if (error) {
    return (
      <div data-testid="session-detail">
        {back}
        <Message>{error}</Message>
      </div>
    );
  }
  if (!detail) {
    return (
      <div data-testid="session-detail">
        {back}
        <Message>Loading session...</Message>
      </div>
    );
  }

  const ends = detail.ends.filter((end) => end.arrows.length > 0);
  const totalScore = ends.reduce((sum, end) => sum + end.endTotal, 0);
  const arrowCount = ends.reduce((sum, end) => sum + end.arrows.length, 0);
  const xCount = ends.reduce(
    (sum, end) => sum + end.arrows.filter((a) => a.isX).length,
    0
  );
  // A face or distance column only when the session changed them
  const setups = new Set(
    ends.map((end) => `${end.targetSize}|${end.distance?.label}`)
  );
  const showSetup = setups.size > 1;
  const chartData = ends.map((end) => ({
    end: end.endNumber,
    score: end.endTotal,
    perArrow: end.arrows.length > 0 ? end.endTotal / end.arrows.length : 0,
  }));
  const date = new Date(detail.startTime).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });

  return (
    <div data-testid="session-detail">
      {back}
      <Card>
        <Title>Session of {date}</Title>
        {getRound(detail.roundId) && (
          <RoundLine data-testid="session-detail-round">
            {getRound(detail.roundId)!.name}: {totalScore} of{' '}
            {getRound(detail.roundId)!.maxScore}
          </RoundLine>
        )}
        <Stats>
          <div>
            <strong data-testid="session-detail-score">{totalScore}</strong>
            score
          </div>
          <div>
            <strong>{arrowCount}</strong>arrows
          </div>
          <div>
            <strong>
              {arrowCount > 0 ? (totalScore / arrowCount).toFixed(2) : '0.00'}
            </strong>
            per arrow
          </div>
          <div>
            <strong>{xCount}</strong>Xs
          </div>
          {detail.endStats && detail.endStats.endScores.length > 1 && (
            <div>
              <strong>{detail.endStats.stdDev.toFixed(1)}</strong>end SD
            </div>
          )}
        </Stats>
      </Card>

      <Card>
        <Title>Ends</Title>
        {ends.length === 0 ? (
          <Message>No arrows in this session.</Message>
        ) : (
          <>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart
                data={chartData}
                margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="end" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
                <Tooltip
                  formatter={(value) => [String(value), 'End score']}
                  labelFormatter={(label) => `End ${label}`}
                />
                <Bar dataKey="score" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <Table data-testid="session-detail-ends">
              <thead>
                <tr>
                  <th>End</th>
                  <th>Arrows</th>
                  {showSetup && <th>Face / distance</th>}
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {ends.map((end) => (
                  <tr key={end.id} data-testid="session-detail-end-row">
                    <td>{end.endNumber}</td>
                    <td>{sortedLabels(end.arrows)}</td>
                    {showSetup && (
                      <td>
                        {end.targetSize} at {end.distance?.label}
                      </td>
                    )}
                    <td>{end.endTotal}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </>
        )}
      </Card>

      <FatigueSplitCard fatigue={detail.fatigue} />

      <GroupingAnalysis
        data={{
          sessions: [detail],
          groupingMetrics: detail.groupingMetrics
            ? { [detail.id]: detail.groupingMetrics }
            : {},
        }}
      />
    </div>
  );
};
