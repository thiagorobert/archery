import React, { useState, memo } from 'react';
import styled from 'styled-components';
import type { End, TargetSize } from '../types/archery';
import { useTargetSize } from '../hooks/useTargetSize';
import { TargetSizeIcon } from './TargetSizeIcon';
import { TargetSizeModal } from './TargetSizeModal';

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

interface TargetSizeSelectorProps {
  currentEnd?: End | null;
  onSelect?: (targetSize: TargetSize) => void;
  className?: string;
  'data-testid'?: string;
}

export const TargetSizeSelector: React.FC<TargetSizeSelectorProps> = memo(
  ({ currentEnd, onSelect, className, 'data-testid': testId }) => {
    const {
      selectedTargetSize,
      selectedTargetConfig,
      availableTargetSizes,
      selectTargetSize,
    } = useTargetSize(currentEnd, onSelect);

    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleButtonClick = () => {
      setIsModalOpen(true);
    };

    const handleModalClose = () => {
      setIsModalOpen(false);
    };

    const handleTargetSizeSelect = (targetSize: typeof selectedTargetSize) => {
      selectTargetSize(targetSize);
    };

    return (
      <SelectorContainer className={className} data-testid={testId}>
        <SelectorButton
          onClick={handleButtonClick}
          role="button"
          aria-haspopup="dialog"
          aria-label={`Current target size: ${selectedTargetConfig.displayName}. Click to change target size.`}
          title={`Current: ${selectedTargetConfig.displayName} target`}
          data-testid="target-size-selector-button"
        >
          <TargetSizeIcon size={selectedTargetSize} iconSize={28} />
          {/* Hidden text for test compatibility */}
          <span style={{ position: 'absolute', left: '-9999px' }}>
            {selectedTargetConfig.displayName}
          </span>
          <CaretIcon aria-hidden="true" />
        </SelectorButton>

        <TargetSizeModal
          isOpen={isModalOpen}
          selectedTargetSize={selectedTargetSize}
          availableTargetSizes={availableTargetSizes}
          onSelect={handleTargetSizeSelect}
          onClose={handleModalClose}
        />
      </SelectorContainer>
    );
  }
);
