import React, { useState } from 'react';
import styled from 'styled-components';

interface GroupingMetrics {
  meanRadius: number;
  cep: number;
  radialStdDev: number;
  extremeSpread: number;
  assessment: string;
  /** Misses at this face and distance: not part of the metrics above */
  missCount?: number;
}

interface GroupingStatsPanelProps {
  metrics: GroupingMetrics | null;
}

const PanelContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const MetricCard = styled.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
  transition: all 0.2s ease;

  &:hover {
    border-color: #3b82f6;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  }
`;

const MetricHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`;

const MetricLabel = styled.div`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  display: flex;
  align-items: center;
  gap: 4px;
`;

const InfoIcon = styled.span`
  cursor: help;
  color: #9ca3af;
  font-size: 14px;
`;

const MetricValue = styled.div`
  font-size: 28px;
  font-weight: 700;
  color: #1f2937;
  line-height: 1.2;
`;

const MetricUnit = styled.span`
  font-size: 16px;
  font-weight: 600;
  color: #6b7280;
  margin-left: 4px;
`;

const AssessmentBadge = styled.div<{ $assessment: string }>`
  display: inline-flex;
  align-items: center;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  text-transform: capitalize;
  background: ${(props) => {
    switch (props.$assessment) {
      case 'excellent':
        return '#d1fae5';
      case 'good':
        return '#dbeafe';
      case 'fair':
        return '#fef3c7';
      case 'needs-work':
        return '#fee2e2';
      default:
        return '#f3f4f6';
    }
  }};
  color: ${(props) => {
    switch (props.$assessment) {
      case 'excellent':
        return '#065f46';
      case 'good':
        return '#1e40af';
      case 'fair':
        return '#92400e';
      case 'needs-work':
        return '#991b1b';
      default:
        return '#374151';
    }
  }};
`;

const AssessmentContainer = styled.div`
  margin-top: 4px;
`;

const NoDataMessage = styled.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
  background: #f9fafb;
  border: 2px dashed #e5e7eb;
  border-radius: 12px;
`;

const MissNote = styled.div`
  font-size: 13px;
  color: #6b7280;
  text-align: center;
`;

const Tooltip = styled.div`
  position: absolute;
  background: #1f2937;
  color: #ffffff;
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 12px;
  max-width: 200px;
  z-index: 1000;
  pointer-events: none;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`;

const MetricCardWrapper = styled.div`
  position: relative;
`;

/**
 * GroupingStatsPanel - Display grouping performance metrics
 *
 * Shows statistical analysis of arrow grouping:
 * - Mean Radius (MR): Average distance from group center
 * - Circular Error Probable (CEP): radius containing 50% of arrows
 * - Radial Standard Deviation: Statistical spread
 * - Extreme Spread: Max distance between any two arrows
 * - Overall assessment badge
 */
export const GroupingStatsPanel: React.FC<GroupingStatsPanelProps> = ({
  metrics,
}) => {
  const [tooltip, setTooltip] = useState<{
    text: string;
    x: number;
    y: number;
  } | null>(null);

  const handleMouseEnter =
    (text: string) => (e: React.MouseEvent<HTMLSpanElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      setTooltip({
        text,
        x: rect.left + rect.width / 2,
        y: rect.top - 10,
      });
    };

  const handleMouseLeave = () => {
    setTooltip(null);
  };

  if (!metrics) {
    return (
      <PanelContainer>
        <NoDataMessage>
          Select a session to view grouping analysis.
          <br />
          Requires at least 3 arrows to calculate grouping metrics.
        </NoDataMessage>
      </PanelContainer>
    );
  }

  const formatCentimeters = (value: number): string => {
    return value.toFixed(2);
  };

  return (
    <PanelContainer>
      <MetricCardWrapper>
        <MetricCard>
          <MetricHeader>
            <MetricLabel>
              Mean Radius (MR)
              <InfoIcon
                onMouseEnter={handleMouseEnter(
                  'Average distance of all arrows from the group center'
                )}
                onMouseLeave={handleMouseLeave}
              >
                ⓘ
              </InfoIcon>
            </MetricLabel>
          </MetricHeader>
          <MetricValue>
            {formatCentimeters(metrics.meanRadius)}
            <MetricUnit>cm</MetricUnit>
          </MetricValue>
        </MetricCard>
      </MetricCardWrapper>

      <MetricCardWrapper>
        <MetricCard>
          <MetricHeader>
            <MetricLabel>
              CEP
              <InfoIcon
                onMouseEnter={handleMouseEnter(
                  'Circular Error Probable: radius containing 50% of arrows (≈ 0.94 × MR)'
                )}
                onMouseLeave={handleMouseLeave}
              >
                ⓘ
              </InfoIcon>
            </MetricLabel>
          </MetricHeader>
          <MetricValue>
            {formatCentimeters(metrics.cep)}
            <MetricUnit>cm</MetricUnit>
          </MetricValue>
        </MetricCard>
      </MetricCardWrapper>

      <MetricCardWrapper>
        <MetricCard>
          <MetricHeader>
            <MetricLabel>
              Radial SD
              <InfoIcon
                onMouseEnter={handleMouseEnter(
                  'Standard deviation of arrow distances from center'
                )}
                onMouseLeave={handleMouseLeave}
              >
                ⓘ
              </InfoIcon>
            </MetricLabel>
          </MetricHeader>
          <MetricValue>
            {formatCentimeters(metrics.radialStdDev)}
            <MetricUnit>cm</MetricUnit>
          </MetricValue>
        </MetricCard>
      </MetricCardWrapper>

      <MetricCardWrapper>
        <MetricCard>
          <MetricHeader>
            <MetricLabel>
              Extreme Spread
              <InfoIcon
                onMouseEnter={handleMouseEnter(
                  'Maximum distance between any two arrows in the group'
                )}
                onMouseLeave={handleMouseLeave}
              >
                ⓘ
              </InfoIcon>
            </MetricLabel>
          </MetricHeader>
          <MetricValue>
            {formatCentimeters(metrics.extremeSpread)}
            <MetricUnit>cm</MetricUnit>
          </MetricValue>
        </MetricCard>
      </MetricCardWrapper>

      {metrics.missCount ? (
        <MissNote data-testid="grouping-miss-count">
          {metrics.missCount} {metrics.missCount === 1 ? 'miss' : 'misses'} not
          included in these metrics
        </MissNote>
      ) : null}

      <AssessmentContainer>
        <AssessmentBadge $assessment={metrics.assessment}>
          {metrics.assessment.replace('-', ' ')}
        </AssessmentBadge>
      </AssessmentContainer>

      {tooltip && (
        <Tooltip
          style={{
            left: tooltip.x,
            top: tooltip.y,
            transform: 'translateX(-50%) translateY(-100%)',
          }}
        >
          {tooltip.text}
        </Tooltip>
      )}
    </PanelContainer>
  );
};
