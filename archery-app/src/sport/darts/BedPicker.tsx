import React, { useState } from 'react';
import styled from 'styled-components';
import { BULL, bedLabel, type Bed, type Multiplier } from './board';

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 12px;
`;

const Panel = styled.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 16px;
  width: min(420px, 100%);
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const Title = styled.h2`
  margin: 0;
  font-size: 16px;
  color: #1f2937;
`;

const Row = styled.div`
  display: flex;
  gap: 6px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;
`;

const Choice = styled.button<{ $active?: boolean }>`
  flex: 1;
  padding: 10px 0;
  font-size: 15px;
  font-weight: 600;
  border-radius: 8px;
  border: 1px solid ${(p) => (p.$active ? '#14532d' : '#d1d5db')};
  background: ${(p) => (p.$active ? '#14532d' : '#f9fafb')};
  color: ${(p) => (p.$active ? '#ffffff' : '#1f2937')};
  cursor: pointer;
`;

const Footer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`;

const Preview = styled.div`
  font-size: 22px;
  font-weight: 800;
  color: #14532d;
`;

const MULTIPLIERS: { value: Multiplier; label: string }[] = [
  { value: 1, label: 'Single' },
  { value: 2, label: 'Double' },
  { value: 3, label: 'Treble' },
];

/**
 * Pick a bed: a segment (1-20, 25) and single / double / treble, or a miss.
 * Used to correct the last dart and to choose the aim point.
 */
export const BedPicker: React.FC<{
  title: string;
  initial: Bed;
  allowMiss?: boolean;
  onPick: (bed: Bed) => void;
  onClose: () => void;
  testId: string;
}> = ({ title, initial, allowMiss, onPick, onClose, testId }) => {
  const [segment, setSegment] = useState(initial.segment || 20);
  const [multiplier, setMultiplier] = useState<Multiplier>(
    initial.multiplier || 1
  );
  // The bull has no treble
  const effective: Bed = {
    segment,
    multiplier: segment === BULL && multiplier === 3 ? 2 : multiplier,
  };

  return (
    <Overlay onClick={onClose} data-testid={testId}>
      <Panel onClick={(e) => e.stopPropagation()}>
        <Title>{title}</Title>
        <Row>
          {MULTIPLIERS.map((m) => (
            <Choice
              key={m.value}
              $active={effective.multiplier === m.value}
              disabled={segment === BULL && m.value === 3}
              onClick={() => setMultiplier(m.value)}
              data-testid={`pick-multiplier-${m.value}`}
            >
              {m.label}
            </Choice>
          ))}
        </Row>
        <Grid>
          {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
            <Choice
              key={n}
              $active={segment === n}
              onClick={() => setSegment(n)}
              data-testid={`pick-segment-${n}`}
            >
              {n}
            </Choice>
          ))}
        </Grid>
        <Row>
          <Choice
            $active={segment === BULL}
            onClick={() => setSegment(BULL)}
            data-testid="pick-segment-25"
          >
            Bull (25 / 50)
          </Choice>
          {allowMiss && (
            <Choice
              onClick={() => onPick({ segment: 0, multiplier: 0 })}
              data-testid="pick-miss"
            >
              Miss
            </Choice>
          )}
        </Row>
        <Footer>
          <Preview data-testid="pick-preview">{bedLabel(effective)}</Preview>
          <Row>
            <Choice onClick={onClose}>Cancel</Choice>
            <Choice
              $active
              onClick={() => onPick(effective)}
              data-testid="pick-confirm"
            >
              OK
            </Choice>
          </Row>
        </Footer>
      </Panel>
    </Overlay>
  );
};
