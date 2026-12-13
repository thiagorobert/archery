import React from 'react';
import styled from 'styled-components';
import type { Session } from '../types/archery';

interface ScoreDisplayProps {
  session: Session;
}

const DisplayContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
  height: 100%;
  box-sizing: border-box;
  overflow: auto;
`;

const Title = styled.h3`
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
  text-align: center;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
  gap: 8px;
  margin-bottom: 0;
`;

const StatItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;

const StatLabel = styled.div`
  font-size: 10px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 2px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const StatValue = styled.div<{
  $color?: string;
  $size?: 'small' | 'medium' | 'large';
}>`
  font-size: ${(props) => {
    switch (props.$size) {
      case 'small':
        return '12px';
      case 'large':
        return '20px';
      default:
        return '16px';
    }
  }};
  font-weight: 700;
  color: ${(props) => props.$color || '#1f2937'};
  line-height: 1.2;
`;

export const ScoreDisplay: React.FC<ScoreDisplayProps> = ({ session }) => {
  return (
    <DisplayContainer>
      <Title>Session Statistics</Title>

      <StatsGrid>
        <StatItem>
          <StatLabel>Total Score</StatLabel>
          <StatValue $color="#1f2937" data-testid="current-score">
            {session.totalScore}
          </StatValue>
        </StatItem>

        <StatItem>
          <StatLabel>Average</StatLabel>
          <StatValue $color="#10b981">{session.average.toFixed(1)}</StatValue>
        </StatItem>

        <StatItem>
          <StatLabel>X-Count</StatLabel>
          <StatValue $color="#ef4444">{session.xCount}</StatValue>
        </StatItem>

        <StatItem>
          <StatLabel>10-Count</StatLabel>
          <StatValue $color="#3b82f6">{session.tenCount}</StatValue>
        </StatItem>

        <StatItem>
          <StatLabel>Arrows</StatLabel>
          <StatValue>{session.arrowCount}</StatValue>
        </StatItem>

        <StatItem>
          <StatLabel>Ends</StatLabel>
          <StatValue>{session.ends.length}</StatValue>
        </StatItem>
      </StatsGrid>
    </DisplayContainer>
  );
};
