import React from 'react';
import styled from 'styled-components';

interface SummaryStatsCardsProps {
  summary: {
    averagePerArrow: number;
    xRate: number;
    tenRate: number;
    missCountTotal: number;
    missRate: number;
  };
}

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`;

const StatCard = styled.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }

  @media (max-width: 768px) {
    padding: 16px;
  }
`;

const StatLabel = styled.div`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
`;

const StatValue = styled.div<{ $color?: string }>`
  font-size: 36px;
  font-weight: 700;
  color: ${(props) => props.$color || '#1f2937'};
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 28px;
  }
`;

const StatUnit = styled.span`
  font-size: 20px;
  font-weight: 600;
  margin-left: 4px;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

/**
 * SummaryStatsCards - Display high-level summary metrics
 *
 * Shows key performance indicators:
 * - Average score per arrow
 * - X-ring hit percentage
 * - 10-ring hit percentage
 * - Miss rate (misses are kept out of the grouping metrics)
 */
export const SummaryStatsCards: React.FC<SummaryStatsCardsProps> = ({
  summary,
}) => {
  const formatDecimal = (value: number, decimals: number = 1): string => {
    return value.toFixed(decimals);
  };

  const formatPercentage = (value: number): string => {
    return value.toFixed(1);
  };

  return (
    <StatsGrid>
      <StatCard data-testid="average-stat">
        <StatLabel>Average Per Arrow</StatLabel>
        <StatValue $color="#10b981">
          {formatDecimal(summary.averagePerArrow, 2)}
        </StatValue>
      </StatCard>

      <StatCard data-testid="x-rate-stat">
        <StatLabel>X-Ring Rate</StatLabel>
        <StatValue $color="#ef4444">
          {formatPercentage(summary.xRate)}
          <StatUnit>%</StatUnit>
        </StatValue>
      </StatCard>

      <StatCard data-testid="ten-rate-stat">
        <StatLabel>10-Ring Rate</StatLabel>
        <StatValue $color="#3b82f6">
          {formatPercentage(summary.tenRate)}
          <StatUnit>%</StatUnit>
        </StatValue>
      </StatCard>

      <StatCard data-testid="miss-rate-stat">
        <StatLabel>Miss Rate</StatLabel>
        <StatValue $color="#6b7280">
          {formatPercentage(summary.missRate)}
          <StatUnit>%</StatUnit>
        </StatValue>
        <StatLabel>
          {summary.missCountTotal}{' '}
          {summary.missCountTotal === 1 ? 'miss' : 'misses'}
        </StatLabel>
      </StatCard>
    </StatsGrid>
  );
};
