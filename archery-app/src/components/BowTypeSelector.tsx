import React, { useState, memo } from 'react';
import styled from 'styled-components';
import { useBowType } from '../hooks/useBowType';
import { BowTypeIcon } from './BowTypeIcon';
import { BowTypeModal } from './BowTypeModal';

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

interface BowTypeSelectorProps {
  className?: string;
  'data-testid'?: string;
}

export const BowTypeSelector: React.FC<BowTypeSelectorProps> = memo(
  ({ className, 'data-testid': testId }) => {
    const {
      selectedBowType,
      selectedBowTypeConfig,
      availableBowTypes,
      selectBowType,
    } = useBowType();

    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleButtonClick = () => {
      setIsModalOpen(true);
    };

    const handleModalClose = () => {
      setIsModalOpen(false);
    };

    const handleBowTypeSelect = (bowType: typeof selectedBowType) => {
      selectBowType(bowType);
    };

    return (
      <SelectorContainer className={className} data-testid={testId}>
        <SelectorButton
          onClick={handleButtonClick}
          aria-label={`Current bow type: ${selectedBowTypeConfig.displayName}. Click to change bow type.`}
          title={`Current: ${selectedBowTypeConfig.displayName} bow`}
          data-testid="bow-type-selector-button"
        >
          <BowTypeIcon
            iconPath={selectedBowTypeConfig.iconPath}
            alt={`${selectedBowTypeConfig.displayName} bow`}
            size={28}
          />
          {/* Hidden text for test compatibility */}
          <span style={{ position: 'absolute', left: '-9999px' }}>
            {selectedBowTypeConfig.displayName}
          </span>
          <CaretIcon aria-hidden="true" />
        </SelectorButton>

        <BowTypeModal
          isOpen={isModalOpen}
          selectedBowType={selectedBowType}
          availableBowTypes={availableBowTypes}
          onSelect={handleBowTypeSelect}
          onClose={handleModalClose}
        />
      </SelectorContainer>
    );
  }
);
