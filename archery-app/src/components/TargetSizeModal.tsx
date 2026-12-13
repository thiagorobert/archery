import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';
import type { TargetSize } from '../types/archery';
import type { TargetSizeSelection } from '../hooks/useTargetSize';
import { TargetSizeIcon } from './TargetSizeIcon';

interface TargetSizeModalProps {
  isOpen: boolean;
  selectedTargetSize: TargetSize;
  availableTargetSizes: TargetSizeSelection[];
  onSelect: (targetSize: TargetSize) => void;
  onClose: () => void;
}

const ModalOverlay = styled.div<{ $isOpen: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: ${(props) => (props.$isOpen ? 'flex' : 'none')};
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 16px;

  @media (max-width: 768px) {
    align-items: flex-end;
    justify-content: stretch;
    padding: 0;
  }
`;

const ModalContent = styled.div`
  background: #ffffff;
  border-radius: 12px;
  box-shadow:
    0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04);
  min-width: 320px;
  max-width: 480px;
  width: 100%;
  max-height: 90vh;
  overflow: hidden;
  /* Header stays put, the options scroll; the close button sits in here */
  position: relative;
  display: flex;
  flex-direction: column;

  @media (max-width: 768px) {
    border-radius: 12px 12px 0 0;
    max-height: 70vh;
    margin: 0;
  }

  /* Phones turned sideways: use more of the short screen */
  @media (max-height: 500px) {
    max-height: 90vh;
    max-height: 90dvh;
  }
`;

const ModalHeader = styled.div`
  flex: none;
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`;

const ModalTitle = styled.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`;

const ModalBody = styled.div`
  padding: 20px 24px 24px;
  min-height: 0;
  overflow-y: auto;
`;

const TargetSizeGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
`;

const TargetSizeButton = styled.button<{ $isSelected: boolean }>`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  border-radius: 8px;
  background: ${(props) => (props.$isSelected ? '#dbeafe' : '#f9fafb')};
  border: 2px solid ${(props) => (props.$isSelected ? '#3b82f6' : '#e5e7eb')};
  color: ${(props) => (props.$isSelected ? '#1e40af' : '#374151')};
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: left;
  width: 100%;

  &:hover:not(:disabled) {
    background: ${(props) => (props.$isSelected ? '#bfdbfe' : '#f3f4f6')};
    border-color: ${(props) => (props.$isSelected ? '#2563eb' : '#9ca3af')};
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

const TargetSizeInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
`;

const TargetSizeName = styled.span`
  font-size: 16px;
  font-weight: 600;
  line-height: 1.2;
`;

const TargetSizeDescription = styled.span`
  font-size: 14px;
  opacity: 0.8;
  line-height: 1.2;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 12px;
  right: 12px;
  width: 40px;
  height: 40px;
  border: none;
  background: none;
  color: #6b7280;
  cursor: pointer;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;

  &:hover {
    background: #f3f4f6;
    color: #374151;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.3);
  }
`;

export const TargetSizeModal: React.FC<TargetSizeModalProps> = ({
  isOpen,
  selectedTargetSize,
  availableTargetSizes,
  onSelect,
  onClose,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Record<TargetSize, HTMLButtonElement | null>>(
    {} as Record<TargetSize, HTMLButtonElement | null>
  );

  // Handle ESC key and outside clicks
  useEffect(() => {
    if (!isOpen) return;

    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const handleOutsideClick = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleGlobalKeyDown);
    document.addEventListener('mousedown', handleOutsideClick);

    return () => {
      document.removeEventListener('keydown', handleGlobalKeyDown);
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [isOpen, onClose]);

  // Focus management
  useEffect(() => {
    if (isOpen) {
      const selectedButton = buttonRefs.current[selectedTargetSize];
      if (selectedButton) {
        selectedButton.focus();
      } else {
        const firstButton = modalRef.current?.querySelector(
          'button[data-target-size]'
        ) as HTMLButtonElement | null;
        firstButton?.focus();
      }
    }
  }, [isOpen, selectedTargetSize]);

  const handleSelect = (targetSize: TargetSize) => {
    onSelect(targetSize);
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (!target.closest('[role="radio"]')) return;

    const currentTargetSize = target.getAttribute(
      'data-target-size'
    ) as TargetSize;
    const currentIndex = availableTargetSizes.findIndex(
      (b) => b.size === currentTargetSize
    );
    if (currentIndex === -1) return;

    let nextIndex = -1;

    switch (e.key) {
      case 'Enter':
      case ' ':
        e.preventDefault();
        handleSelect(currentTargetSize);
        return;
      case 'ArrowDown':
        e.preventDefault();
        nextIndex = (currentIndex + 1) % availableTargetSizes.length;
        break;
      case 'ArrowUp':
        e.preventDefault();
        nextIndex =
          (currentIndex - 1 + availableTargetSizes.length) %
          availableTargetSizes.length;
        break;
      default:
        return;
    }

    if (nextIndex !== -1) {
      const nextTargetSize = availableTargetSizes[nextIndex].size;
      const nextButton = buttonRefs.current[nextTargetSize];
      nextButton?.focus();
    }
  };

  if (!isOpen) return null;

  return (
    <ModalOverlay
      $isOpen={isOpen}
      role="dialog"
      aria-modal="true"
      aria-labelledby="target-size-modal-title"
    >
      <ModalContent ref={modalRef}>
        <ModalHeader>
          <ModalTitle id="target-size-modal-title">
            Select Target Size
          </ModalTitle>
          <CloseButton
            onClick={onClose}
            aria-label="Close target size selector"
            title="Close"
          >
            ×
          </CloseButton>
        </ModalHeader>

        <ModalBody>
          <TargetSizeGrid
            role="radiogroup"
            aria-labelledby="target-size-modal-title"
            onKeyDown={handleKeyDown}
          >
            {availableTargetSizes.map((targetConfig) => (
              <TargetSizeButton
                key={targetConfig.size}
                ref={(el) => {
                  buttonRefs.current[targetConfig.size] = el;
                }}
                $isSelected={selectedTargetSize === targetConfig.size}
                onClick={() => handleSelect(targetConfig.size)}
                data-target-size={targetConfig.size}
                data-testid={`target-size-option-${targetConfig.size}`}
                role="radio"
                aria-checked={selectedTargetSize === targetConfig.size}
                aria-label={`Select ${targetConfig.displayName} target size. ${targetConfig.description}.`}
                title={`Select ${targetConfig.displayName} target size`}
              >
                <TargetSizeIcon size={targetConfig.size} iconSize={40} />
                <TargetSizeInfo>
                  <TargetSizeName>{targetConfig.displayName}</TargetSizeName>
                  <TargetSizeDescription>
                    {targetConfig.description}
                  </TargetSizeDescription>
                </TargetSizeInfo>
              </TargetSizeButton>
            ))}
          </TargetSizeGrid>
        </ModalBody>
      </ModalContent>
    </ModalOverlay>
  );
};
