import React from 'react';
import styled from 'styled-components';
import type { End } from '../types/archery';
import { ROUNDS, type RoundDefinition } from '@shared/constants/rounds';
import {
  calculateRoundProgress,
  type RoundBest,
} from '@shared/utils/personalBests';

interface RoundPanelProps {
  round: RoundDefinition | null;
  ends: End[];
  /** The round can change (no arrow shot yet in this session) */
  canChange: boolean;
  onSelect: (roundId: string | null) => void;
  /** Personal best of the round, if shot in full before */
  best: RoundBest | null;
}

const Panel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px 16px;
  background: #ffffff;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  font-size: 14px;
  color: #374151;
  /* Never wider than the screen: on phones a wider element zooms the
     whole page out (the select is as wide as its longest option) */
  min-width: 0;
  max-width: 100%;
  box-sizing: border-box;
  overflow-wrap: anywhere;
`;

const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 20px;
`;

const Select = styled.select`
  padding: 6px 8px;
  font-size: 14px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  background: #ffffff;
  color: #1f2937;
  flex: 1 1 0;
  width: 100%;
  min-width: 0;
  max-width: 100%;
  text-overflow: ellipsis;

  &:disabled {
    color: #6b7280;
    background: #f9fafb;
  }
`;

const Stat = styled.span`
  strong {
    color: #1f2937;
  }
`;

const Pace = styled.span<{ $ahead: boolean | null }>`
  font-weight: 600;
  color: ${(p) =>
    p.$ahead === null ? '#6b7280' : p.$ahead ? '#059669' : '#dc2626'};
`;

const Hint = styled.div`
  font-weight: 600;
  color: #1d4ed8;
`;

const Note = styled.div`
  font-size: 12px;
  color: #6b7280;
`;

/**
 * RoundPanel - choose a round preset and follow the progress through it
 * (arrows left, running score against the personal best's pace)
 */
export const RoundPanel: React.FC<RoundPanelProps> = ({
  round,
  ends,
  canChange,
  onSelect,
  best,
}) => {
  const progress = round ? calculateRoundProgress(round, ends, best) : null;
  const diff = progress?.pbPaceDiff ?? null;

  return (
    <Panel data-testid="round-panel">
      <Row>
        <label htmlFor="round-select">Round</label>
        <Select
          id="round-select"
          data-testid="round-select"
          value={round?.id ?? ''}
          disabled={!canChange}
          title={
            canChange ? undefined : 'Finish this session to choose a round'
          }
          onChange={(e) => onSelect(e.target.value || null)}
        >
          <option value="">Free practice</option>
          {ROUNDS.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name} · {r.targetSize} at {r.distance.label}
            </option>
          ))}
        </Select>
      </Row>
      {round && progress && (
        <>
          <Row data-testid="round-progress">
            <Stat>
              Arrows{' '}
              <strong data-testid="round-arrows">
                {progress.arrowsShot}/{round.arrows}
              </strong>{' '}
              ({progress.arrowsLeft} left)
            </Stat>
            <Stat>
              Score <strong data-testid="round-score">{progress.score}</strong>{' '}
              / {round.maxScore}
            </Stat>
            <Pace $ahead={diff === null ? null : diff >= 0}>
              <span data-testid="round-pb-pace">
                {best && progress.pbPaceScore !== null
                  ? `PB pace ${progress.pbPaceScore} (${diff! >= 0 ? '+' : ''}${diff})`
                  : 'No PB yet'}
              </span>
            </Pace>
          </Row>
          {progress.complete ? (
            <Hint data-testid="round-hint">
              Round complete: Finish Session to record it.
            </Hint>
          ) : progress.endFull ? (
            <Hint data-testid="round-hint">
              End complete ({round.arrowsPerEnd} arrows): Finish End.
            </Hint>
          ) : null}
          <Note>
            {round.arrowsPerEnd} arrows an end, {round.ends} ends ·{' '}
            {round.divisions} · {round.source}
            {round.note ? ` · ${round.note}` : ''}
          </Note>
        </>
      )}
    </Panel>
  );
};
