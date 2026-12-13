import React, { useState, memo } from 'react';
import styled from 'styled-components';
import type { End, Distance } from '../types/archery';
import { useDistance } from '../hooks/useDistance';
import { DistanceModal } from './DistanceModal';

const SelectorButton = styled.button`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #f9fafb;
  border: 2px solid #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
  font-weight: bold;
  font-size: 0.8rem;
  color: #374151;

  &:hover {
    background: #f3f4f6;
    border-color: #9ca3af;
    transform: translateY(-1px);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }

  &:active {
    transform: translateY(0);
  }
`;

const CaretIcon = styled.div`
  position: absolute;
  bottom: 2px;
  right: 2px;
  width: 12px;
  height: 12px;
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 8px;
  color: #6b7280;
  line-height: 1;

  &::after {
    content: '▼';
    transform: scale(0.7);
  }
`;

const SelectorContainer = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

interface DistanceSelectorProps {
  currentEnd?: End | null;
  onSelect?: (distance: Distance) => void;
  /** Shown instead of the selection (a round's distance) */
  fixedDistance?: Distance;
  className?: string;
  'data-testid'?: string;
}

export const DistanceSelector: React.FC<DistanceSelectorProps> = memo(
  ({
    currentEnd,
    onSelect,
    fixedDistance,
    className,
    'data-testid': testId,
  }) => {
    const { selectedDistance, availableDistances, selectDistance } =
      useDistance(currentEnd, onSelect, fixedDistance);

    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleButtonClick = () => {
      setIsModalOpen(true);
    };

    const handleModalClose = () => {
      setIsModalOpen(false);
    };

    const handleDistanceSelect = async (distance: typeof selectedDistance) => {
      await selectDistance(distance);
    };

    return (
      <SelectorContainer className={className} data-testid={testId}>
        <SelectorButton
          onClick={handleButtonClick}
          role="button"
          aria-haspopup="dialog"
          aria-label={`Current distance: ${selectedDistance.label}. Click to change distance.`}
          title={`Current: ${selectedDistance.label}`}
          data-testid="distance-selector-button"
        >
          {selectedDistance.label}
          <CaretIcon aria-hidden="true" />
        </SelectorButton>

        <DistanceModal
          isOpen={isModalOpen}
          selectedDistance={selectedDistance}
          availableDistances={availableDistances}
          onSelect={handleDistanceSelect}
          onClose={handleModalClose}
        />
      </SelectorContainer>
    );
  }
);
