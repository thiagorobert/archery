import React from 'react';
import styled from 'styled-components';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import type { Session } from '../types/archery';

interface ConsistencyChartProps {
  sessions: Session[];
  onSessionClick?: (sessionId: string) => void;
}

interface ChartDataPoint {
  sessionNumber: number;
  averagePerArrow: number;
  sessionId: string;
  date: string;
  totalScore: number;
  arrowCount: number;
}

const ChartContainer = styled.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`;

const ChartTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 20px 0;
`;

const NoDataMessage = styled.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
`;

const CustomTooltipContainer = styled.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  padding: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`;

const TooltipTitle = styled.div`
  font-size: 12px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 8px;
`;

const TooltipRow = styled.div`
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 4px;

  &:last-child {
    margin-bottom: 0;
  }
`;

const TooltipValue = styled.span`
  font-weight: 600;
  color: #1f2937;
`;

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    payload: ChartDataPoint;
  }>;
}

/**
 * Custom tooltip component for the chart
 */
const CustomTooltip = (props: CustomTooltipProps) => {
  const { active, payload } = props;

  if (!active || !payload || !payload.length) {
    return null;
  }

  const dataPoint = payload[0].payload as ChartDataPoint;

  return (
    <CustomTooltipContainer>
      <TooltipTitle>Session {dataPoint.sessionNumber}</TooltipTitle>
      <TooltipRow>
        Date: <TooltipValue>{dataPoint.date}</TooltipValue>
      </TooltipRow>
      <TooltipRow>
        Average:{' '}
        <TooltipValue>{dataPoint.averagePerArrow.toFixed(2)}</TooltipValue>
      </TooltipRow>
      <TooltipRow>
        Score: <TooltipValue>{dataPoint.totalScore}</TooltipValue> (
        {dataPoint.arrowCount} arrows)
      </TooltipRow>
    </CustomTooltipContainer>
  );
};

/**
 * ConsistencyChart - Session-to-session performance visualization
 *
 * Displays a line chart showing average score per arrow across sessions.
 * Features:
 * - Responsive sizing
 * - Interactive tooltips
 * - Click handlers for session details
 * - Mobile-friendly touch targets
 */
export const ConsistencyChart: React.FC<ConsistencyChartProps> = ({
  sessions,
  onSessionClick,
}) => {
  // Transform sessions into chart data
  const chartData: ChartDataPoint[] = sessions
    .map((session, index) => ({
      sessionNumber: index + 1,
      averagePerArrow: session.average,
      sessionId: session.id,
      date: new Date(session.startTime).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
      totalScore: session.totalScore,
      arrowCount: session.arrowCount,
    }))
    .reverse(); // Show oldest to newest (left to right)

  const handleClick = (data: ChartDataPoint) => {
    if (onSessionClick) {
      onSessionClick(data.sessionId);
    }
  };

  if (sessions.length === 0) {
    return (
      <ChartContainer>
        <ChartTitle>Session Consistency</ChartTitle>
        <NoDataMessage>
          No session data available. Start recording sessions to see your
          consistency trends!
        </NoDataMessage>
      </ChartContainer>
    );
  }

  return (
    <ChartContainer>
      <ChartTitle>Session Consistency</ChartTitle>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart
          data={chartData}
          margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="sessionNumber"
            label={{
              value: 'Session Number',
              position: 'insideBottom',
              offset: -5,
              style: { fontSize: 12, fill: '#6b7280' },
            }}
            tick={{ fontSize: 12, fill: '#6b7280' }}
            stroke="#9ca3af"
          />
          <YAxis
            label={{
              value: 'Average Per Arrow',
              angle: -90,
              position: 'insideLeft',
              style: { fontSize: 12, fill: '#6b7280' },
            }}
            tick={{ fontSize: 12, fill: '#6b7280' }}
            stroke="#9ca3af"
            domain={[0, 10]}
          />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{ stroke: '#3b82f6', strokeWidth: 2 }}
          />
          <Line
            type="monotone"
            dataKey="averagePerArrow"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={{
              fill: '#3b82f6',
              r: 4,
              cursor: onSessionClick ? 'pointer' : 'default',
            }}
            activeDot={{
              r: 6,
              fill: '#2563eb',
              cursor: onSessionClick ? 'pointer' : 'default',
              onClick: (data: unknown) => {
                if (onSessionClick && data && typeof data === 'object') {
                  const chartData = data as ChartDataPoint;
                  handleClick(chartData);
                }
              },
            }}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
};
