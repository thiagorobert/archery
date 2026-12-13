import React from 'react';
import styled from 'styled-components';
import { TargetVisualization } from './TargetVisualization';
import type { TargetSize, ArrowHit } from '../types/archery';

interface MiniTargetButtonProps {
  targetSize: TargetSize;
  arrows: ArrowHit[];
  onClick?: () => void;
  label?: string;
  'data-testid'?: string;
}

const ButtonContainer = styled.button<{ $hasOnClick: boolean }>`
  padding: 4px;
  background: white;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  cursor: ${(props) => (props.$hasOnClick ? 'pointer' : 'default')};
  transition: all 0.2s ease;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;

  &:hover {
    ${(props) =>
      props.$hasOnClick &&
      `
      background: #f9fafb;
      border-color: #9ca3af;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    `}
  }

  &:active {
    ${(props) =>
      props.$hasOnClick &&
      `
      transform: scale(0.98);
    `}
  }
`;

const VisualizationWrapper = styled.div`
  width: 70px;
  height: 70px;
`;

const Label = styled.span`
  font-size: 10px;
  color: #6b7280;
  font-weight: 500;
  white-space: nowrap;
`;

/**
 * MiniTargetButton - Compact button showing miniature target visualization
 * Designed for use in admin tables to provide quick visual preview
 * Optionally clickable to open full-size visualization modal
 */
export const MiniTargetButton: React.FC<MiniTargetButtonProps> = ({
  targetSize,
  arrows,
  onClick,
  label,
  'data-testid': dataTestId,
}) => {
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onClick) {
      onClick();
    }
  };

  return (
    <ButtonContainer
      onClick={handleClick}
      $hasOnClick={!!onClick}
      title={onClick ? 'Click to view full visualization' : undefined}
      data-testid={dataTestId}
      type="button"
    >
      <VisualizationWrapper>
        <TargetVisualization
          size={targetSize}
          arrows={arrows}
          width={70}
          height={70}
          showNumbers={false}
          showArrowScores={true}
          expansionFactor={1.2}
        />
      </VisualizationWrapper>
      {label && <Label>{label}</Label>}
    </ButtonContainer>
  );
};
