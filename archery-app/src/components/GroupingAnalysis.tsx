import React, { useState } from 'react';
import styled from 'styled-components';
import { TargetVisualization } from './TargetVisualization';
import { GroupingStatsPanel } from './GroupingStatsPanel';
import { GroupOffsetCard } from './GroupOffsetCard';
import { MIN_ARROWS_FOR_CENTRE, isSighted } from '@shared/utils/groupOffset';
import type { MetricsData } from '../hooks/useMetrics';
import type { FaceGroup } from '@shared/utils/metricsCalculations';

interface GroupingAnalysisProps {
  /** Sessions and their groupings (the metrics data, or one session) */
  data: Pick<MetricsData, 'sessions' | 'groupingMetrics'>;
}

function groupKey(group: FaceGroup): string {
  return `${group.distance}|${group.targetSize}`;
}

const AnalysisContainer = styled.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`;

const AnalysisTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 20px 0;
`;

const SessionSelector = styled.div`
  margin-bottom: 20px;
`;

const Select = styled.select`
  width: 100%;
  padding: 10px 12px;
  font-size: 14px;
  color: #1f2937;
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: #d1d5db;
  }

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }

  @media (max-width: 768px) {
    padding: 12px;
  }
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;

const VisualizationColumn = styled.div`
  display: flex;
  flex-direction: column;
`;

const StatsColumn = styled.div`
  display: flex;
  flex-direction: column;
`;

const NoSessionsMessage = styled.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
  background: #f9fafb;
  border: 2px dashed #e5e7eb;
  border-radius: 12px;
`;

const TargetContainer = styled.div`
  background: #f9fafb;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 300px;

  @media (max-width: 768px) {
    min-height: 250px;
  }
`;

/**
 * GroupingAnalysis - Grouping visualization and metrics display
 *
 * Features:
 * - Session selector dropdown
 * - Target visualization with arrow positions
 * - Grouping statistics panel with MR, CEP, Radial SD, Extreme Spread
 * - Two-column layout (desktop), stacked (mobile)
 */
export const GroupingAnalysis: React.FC<GroupingAnalysisProps> = ({ data }) => {
  const [selectedSessionId, setSelectedSessionId] = useState<string>('');
  const [selectedGroupKey, setSelectedGroupKey] = useState<string>('');

  // Sessions with a grouping of at least 3 arrows on one face and distance
  const sessionsWithMetrics = data.sessions.filter((session) => {
    const metrics = data.groupingMetrics[session.id];
    return metrics && metrics.arrowCount >= 3;
  });

  // Auto-select first session if none selected
  React.useEffect(() => {
    if (sessionsWithMetrics.length > 0 && !selectedSessionId) {
      setSelectedSessionId(sessionsWithMetrics[0].id);
    }
  }, [sessionsWithMetrics, selectedSessionId]);

  const selectedSession = sessionsWithMetrics.find(
    (s) => s.id === selectedSessionId
  );
  const sessionGrouping = selectedSession
    ? data.groupingMetrics[selectedSession.id]
    : undefined;

  // One group per face and distance; the largest is the default
  const groups = sessionGrouping?.groups ?? [];
  const selectedGroup =
    groups.find((g) => groupKey(g) === selectedGroupKey) ?? groups[0] ?? null;

  // Only the arrows of that face and distance, misses excluded: each arrow
  // is drawn on the face it was shot at
  const groupEnds = selectedGroup
    ? (selectedSession?.ends ?? []).filter(
        (end) =>
          end.arrows.length > 0 &&
          (end.targetSize ?? '40cm') === selectedGroup.targetSize &&
          (end.distance?.label ?? 'unknown') === selectedGroup.distance
      )
    : [];
  const groupArrows = groupEnds
    .flatMap((end) => end.arrows)
    .filter((arrow) => !arrow.isMiss && arrow.score > 0);
  // The hint is a sight correction only when every end had a sighted bow
  const sighted = isSighted(groupEnds.map((end) => end.bowType));
  const showCentre =
    !!selectedGroup && selectedGroup.arrowCount >= MIN_ARROWS_FOR_CENTRE;
  const targetSize = selectedGroup?.targetSize ?? '40cm';

  if (sessionsWithMetrics.length === 0) {
    return (
      <AnalysisContainer>
        <AnalysisTitle>Grouping Analysis</AnalysisTitle>
        <NoSessionsMessage>
          No sessions with sufficient data for grouping analysis.
          <br />
          Grouping metrics require at least 3 arrows per session.
        </NoSessionsMessage>
      </AnalysisContainer>
    );
  }

  return (
    <AnalysisContainer>
      <AnalysisTitle>Grouping Analysis</AnalysisTitle>

      <SessionSelector>
        <Select
          value={selectedSessionId}
          onChange={(e) => {
            setSelectedSessionId(e.target.value);
            setSelectedGroupKey('');
          }}
        >
          {sessionsWithMetrics.map((session, index) => {
            const date = new Date(session.startTime).toLocaleDateString(
              'en-US',
              {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              }
            );
            return (
              <option key={session.id} value={session.id}>
                Session {sessionsWithMetrics.length - index}: {date} (
                {session.arrowCount} arrows, {session.totalScore} points)
              </option>
            );
          })}
        </Select>
      </SessionSelector>

      {groups.length > 1 && (
        <SessionSelector>
          <Select
            aria-label="Face and distance"
            data-testid="grouping-face-select"
            value={selectedGroup ? groupKey(selectedGroup) : ''}
            onChange={(e) => setSelectedGroupKey(e.target.value)}
          >
            {groups.map((group) => (
              <option key={groupKey(group)} value={groupKey(group)}>
                {group.targetSize} at {group.distance} ({group.arrowCount}{' '}
                arrows)
              </option>
            ))}
          </Select>
        </SessionSelector>
      )}

      <ContentGrid>
        <VisualizationColumn>
          <TargetContainer>
            {selectedSession && (
              <TargetVisualization
                size={targetSize}
                arrows={groupArrows}
                width={400}
                height={400}
                showNumbers={false}
                showArrowScores={true}
                centroid={
                  showCentre && selectedGroup ? selectedGroup.centroid : null
                }
              />
            )}
          </TargetContainer>
        </VisualizationColumn>

        <StatsColumn>
          <GroupingStatsPanel
            metrics={
              selectedGroup && selectedGroup.arrowCount >= 3
                ? selectedGroup
                : null
            }
          />
          {showCentre && selectedGroup && (
            <GroupOffsetCard group={selectedGroup} sighted={sighted} />
          )}
        </StatsColumn>
      </ContentGrid>
    </AnalysisContainer>
  );
};
