import React from 'react';
import styled from 'styled-components';
import type { FaceGroup } from '@shared/utils/metricsCalculations';
import {
  MIN_ARROWS_FOR_OFFSET,
  calculateGroupOffset,
} from '@shared/utils/groupOffset';

interface GroupOffsetCardProps {
  group: FaceGroup;
  /** Whether the group was shot with sighted bows (see isSighted) */
  sighted: boolean;
}

const Card = styled.div`
  margin-top: 16px;
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
`;

const Title = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #6b7280;
  margin-bottom: 8px;
`;

const Offset = styled.div`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
`;

const Hint = styled.div`
  margin-top: 8px;
  font-size: 16px;
  font-weight: 600;
  color: #1d4ed8;
`;

const Note = styled.div`
  margin-top: 8px;
  font-size: 13px;
  color: #6b7280;
`;

/**
 * Where the group centre sits relative to the X, and how to correct it:
 * move the sight toward the group, or, for bows without a sight, the point
 * of aim away from it. The hint only appears with enough arrows and an
 * offset that stands out from the group's own scatter.
 */
export const GroupOffsetCard: React.FC<GroupOffsetCardProps> = ({
  group,
  sighted,
}) => {
  const offset = calculateGroupOffset({ ...group, sighted });
  const misses =
    group.missCount > 0 ? (
      <Note data-testid="group-offset-misses">
        {group.missCount} {group.missCount === 1 ? 'miss is' : 'misses are'} not
        included: the true offset may be larger.
      </Note>
    ) : null;

  return (
    <Card data-testid="group-offset-card">
      <Title>
        Group centre ({group.targetSize} at {group.distance})
      </Title>
      {offset.meaningful ? (
        <>
          <Offset data-testid="group-offset">{offset.description}</Offset>
          <Hint data-testid="sight-hint">{offset.hint}</Hint>
          <Note>
            {sighted
              ? 'Move the sight toward the group.'
              : 'No sight on this bow: move your point of aim away from the group.'}{' '}
            Check with another end before a big change; ends shot before and
            after a change in this session are averaged together.
          </Note>
          {misses}
        </>
      ) : (
        <>
          <Offset data-testid="group-offset">
            {offset.distance.toFixed(1)} cm from the X ({offset.clock}{' '}
            o&apos;clock)
          </Offset>
          <Note data-testid="sight-hint-unavailable">
            {offset.reason === 'too-few-arrows'
              ? `${sighted ? 'A sight' : 'An aiming'} hint needs at least ${MIN_ARROWS_FOR_OFFSET} arrows on this face and distance.`
              : `Not clearly off centre for a group this scattered: no ${sighted ? 'sight' : 'aim'} change needed yet.`}
          </Note>
          {misses}
        </>
      )}
    </Card>
  );
};
