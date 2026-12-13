import React from 'react';
import styled from 'styled-components';
import type { ScoreBreakdown } from '@shared/utils/scoreBreakdown';

interface ScoreBreakdownPanelProps {
  /** Missing from a backend older than the frontend (deploy skew) */
  breakdown?: ScoreBreakdown;
}

const Container = styled.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`;

const Title = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;

const SubTitle = styled.h4`
  font-size: 14px;
  font-weight: 600;
  color: #6b7280;
  margin: 0 0 8px 0;
`;

const BarRow = styled.div`
  display: grid;
  grid-template-columns: 28px 1fr 72px;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #374151;
  margin-bottom: 4px;
`;

const BarTrack = styled.div`
  background: #f3f4f6;
  border-radius: 4px;
  height: 14px;
  overflow: hidden;
`;

const Bar = styled.div<{ $width: number; $color: string }>`
  width: ${(p) => p.$width}%;
  height: 100%;
  background: ${(p) => p.$color};
`;

const Count = styled.span`
  text-align: right;
  font-variant-numeric: tabular-nums;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  color: #374151;

  th,
  td {
    padding: 4px 6px;
    text-align: right;
    font-variant-numeric: tabular-nums;
  }
  th:first-child,
  td:first-child {
    text-align: left;
  }
  thead th {
    color: #6b7280;
    font-weight: 600;
    border-bottom: 1px solid #e5e7eb;
  }
`;

const Note = styled.p`
  font-size: 12px;
  color: #6b7280;
  margin: 8px 0 0 0;
`;

const MissLine = styled.p`
  font-size: 14px;
  color: #374151;
  margin: 0 0 12px 0;
`;

/** WA zone colours for the histogram bars */
const ZONE_COLORS: Record<string, string> = {
  X: '#eab308',
  '10': '#facc15',
  '9': '#fde047',
  '8': '#ef4444',
  '7': '#f87171',
  '6': '#3b82f6',
  '5': '#60a5fa',
  '4': '#1f2937',
  '3': '#4b5563',
  '2': '#d1d5db',
  '1': '#e5e7eb',
  M: '#9ca3af',
};

function ordinal(n: number): string {
  const suffix =
    n % 100 >= 11 && n % 100 <= 13
      ? 'th'
      : (({ 1: 'st', 2: 'nd', 3: 'rd' } as Record<number, string>)[n % 10] ??
        'th');
  return `${n}${suffix}`;
}

/**
 * ScoreBreakdownPanel - where the points go
 *
 * - Ring histogram (X, 10 … 1, M) with counts and shares
 * - Miss rate
 * - Average score by the arrow's position in its end, with n per position
 *
 * Computed from the arrows that pass the metrics filters.
 */
export const ScoreBreakdownPanel: React.FC<ScoreBreakdownPanelProps> = ({
  breakdown,
}) => {
  if (!breakdown || breakdown.arrowCount === 0) return null;
  // With ends of different sizes, the later positions come only from the
  // longer ends (e.g. 4th-6th only from 6-arrow ends)
  const mixedEndSizes = breakdown.byPosition.some(
    (p) => p.arrowCount !== breakdown.byPosition[0].arrowCount
  );
  const maxCount = Math.max(...breakdown.zones.map((z) => z.count), 1);

  return (
    <Container data-testid="score-breakdown">
      <Title>Score Breakdown</Title>
      <Grid>
        <div>
          <SubTitle>Rings hit ({breakdown.arrowCount} arrows)</SubTitle>
          {breakdown.zones.map((zone) => (
            <BarRow key={zone.zone} data-testid={`zone-row-${zone.zone}`}>
              <span>{zone.zone}</span>
              <BarTrack>
                <Bar
                  $width={(zone.count / maxCount) * 100}
                  $color={ZONE_COLORS[zone.zone] ?? '#9ca3af'}
                />
              </BarTrack>
              <Count data-testid={`zone-count-${zone.zone}`}>
                {zone.count} · {zone.percent.toFixed(0)}%
              </Count>
            </BarRow>
          ))}
        </div>
        <div>
          <SubTitle>Misses</SubTitle>
          <MissLine data-testid="breakdown-miss-rate">
            {breakdown.missCount} of {breakdown.arrowCount} arrows (
            {breakdown.missRate.toFixed(1)}%)
          </MissLine>
          <SubTitle>Average by arrow in the end</SubTitle>
          <Table data-testid="position-table">
            <thead>
              <tr>
                <th>Arrow</th>
                <th>Average</th>
                <th>n</th>
              </tr>
            </thead>
            <tbody>
              {breakdown.byPosition.map((p) => (
                <tr key={p.position} data-testid={`position-row-${p.position}`}>
                  <td>{ordinal(p.position)}</td>
                  <td>{p.average.toFixed(2)}</td>
                  <td>{p.arrowCount}</td>
                </tr>
              ))}
            </tbody>
          </Table>
          <Note>
            Small samples vary a lot: compare positions only when n is large.
          </Note>
          {mixedEndSizes && (
            <Note data-testid="position-mixed-ends">
              Ends of different sizes: later positions come only from the longer
              ends, so compare them with care.
            </Note>
          )}
        </div>
      </Grid>
    </Container>
  );
};
