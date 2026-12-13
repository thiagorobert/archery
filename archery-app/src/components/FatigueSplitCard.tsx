import React from 'react';
import styled from 'styled-components';
import type { FatigueSplit } from '@shared/utils/sessionHistory';

interface FatigueSplitCardProps {
  fatigue: FatigueSplit | null;
}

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

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  color: #374151;

  th,
  td {
    padding: 8px;
    text-align: right;
    border-bottom: 1px solid #f3f4f6;
  }

  th:first-child,
  td:first-child {
    text-align: left;
  }

  th {
    font-size: 12px;
    color: #6b7280;
  }
`;

const Summary = styled.p`
  font-size: 14px;
  color: #1f2937;
  margin: 12px 0 0 0;
`;

const Note = styled.p`
  font-size: 12px;
  color: #6b7280;
  margin: 8px 0 0 0;
`;

function ends(numbers: number[]): string {
  if (numbers.length === 0) return '';
  const first = numbers[0];
  const last = numbers[numbers.length - 1];
  return first === last ? `end ${first}` : `ends ${first}–${last}`;
}

function cm(value: number | null): string {
  return value === null ? '—' : `${value.toFixed(1)} cm`;
}

/**
 * FatigueSplitCard - first half vs second half of a session's ends:
 * average score per arrow and per end, MR and CEP
 */
export const FatigueSplitCard: React.FC<FatigueSplitCardProps> = ({
  fatigue,
}) => {
  if (!fatigue) {
    return (
      <Card data-testid="fatigue-split">
        <Title>Fatigue Split</Title>
        <Note>Needs at least two finished ends.</Note>
      </Card>
    );
  }
  const { firstHalf, secondHalf } = fatigue;
  const change = fatigue.averagePerArrowChange;
  const scoreLine =
    Math.abs(change) < 0.05
      ? 'Score held steady from the first half to the second.'
      : `Score per arrow ${change < 0 ? 'dropped' : 'rose'} by ${Math.abs(change).toFixed(2)} in the second half.`;
  const mrChange = fatigue.meanRadiusChange;
  const groupLine =
    mrChange === null
      ? null
      : Math.abs(mrChange) < 0.05
        ? 'Group size held steady.'
        : `Group ${mrChange > 0 ? 'opened up' : 'tightened'} by ${Math.abs(mrChange).toFixed(1)} cm (MR).`;

  return (
    <Card data-testid="fatigue-split">
      <Title>Fatigue Split</Title>
      <Table>
        <thead>
          <tr>
            <th></th>
            <th>Avg / arrow</th>
            <th>Avg / end</th>
            <th>MR</th>
            <th>CEP</th>
          </tr>
        </thead>
        <tbody>
          <tr data-testid="fatigue-first-half">
            <td>First half ({ends(firstHalf.endNumbers)})</td>
            <td>{firstHalf.averagePerArrow.toFixed(2)}</td>
            <td>{firstHalf.averageEnd.toFixed(1)}</td>
            <td>{cm(firstHalf.meanRadius)}</td>
            <td>{cm(firstHalf.cep)}</td>
          </tr>
          <tr data-testid="fatigue-second-half">
            <td>Second half ({ends(secondHalf.endNumbers)})</td>
            <td>{secondHalf.averagePerArrow.toFixed(2)}</td>
            <td>{secondHalf.averageEnd.toFixed(1)}</td>
            <td>{cm(secondHalf.meanRadius)}</td>
            <td>{cm(secondHalf.cep)}</td>
          </tr>
        </tbody>
      </Table>
      <Summary data-testid="fatigue-summary">
        {scoreLine} {groupLine}
      </Summary>
      <Note>
        {fatigue.middleEndNumber !== null &&
          `End ${fatigue.middleEndNumber} sits in the middle and counts in neither half. `}
        MR and CEP use the {fatigue.targetSize} face at {fatigue.distance} only,
        misses left out; a half needs 3 arrows there.
      </Note>
    </Card>
  );
};
