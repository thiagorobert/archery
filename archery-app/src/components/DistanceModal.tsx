import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';
import type { Distance } from '../types/archery';

interface DistanceModalProps {
  isOpen: boolean;
  selectedDistance: Distance;
  availableDistances: Distance[];
  onSelect: (distance: Distance) => void;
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

const DistanceGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`;

const DistanceButton = styled.button<{ $isSelected: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 16px 12px;
  border-radius: 8px;
  background: ${(props) => (props.$isSelected ? '#dbeafe' : '#f9fafb')};
  border: 2px solid ${(props) => (props.$isSelected ? '#3b82f6' : '#e5e7eb')};
  color: ${(props) => (props.$isSelected ? '#1e40af' : '#374151')};
  cursor: pointer;
  transition: all 0.2s ease;
  min-height: 80px;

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

  @media (max-width: 768px) {
    min-height: 72px;
    padding: 12px 8px;
  }
`;

const DistanceLabel = styled.span`
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 13px;
  }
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

export const DistanceModal: React.FC<DistanceModalProps> = ({
  isOpen,
  selectedDistance,
  availableDistances,
  onSelect,
  onClose,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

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
      const selectedButton = buttonRefs.current[selectedDistance.label];
      if (selectedButton) {
        selectedButton.focus();
      }
    }
  }, [isOpen, selectedDistance]);

  const handleSelect = (distance: Distance) => {
    onSelect(distance);
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (!target.closest('[role="radio"]')) return;

    const currentDistanceLabel = target.getAttribute('data-distance');
    const currentIndex = availableDistances.findIndex(
      (d) => d.label === currentDistanceLabel
    );
    if (currentIndex === -1) return;

    let nextIndex = -1;

    const numColumns = window.innerWidth <= 768 ? 2 : 3;

    switch (e.key) {
      case 'Enter':
      case ' ':
        e.preventDefault();
        handleSelect(availableDistances[currentIndex]);
        return;
      case 'ArrowRight':
        e.preventDefault();
        nextIndex = (currentIndex + 1) % availableDistances.length;
        break;
      case 'ArrowLeft':
        e.preventDefault();
        nextIndex =
          (currentIndex - 1 + availableDistances.length) %
          availableDistances.length;
        break;
      case 'ArrowDown':
        e.preventDefault();
        nextIndex = currentIndex + numColumns;
        if (nextIndex >= availableDistances.length) {
          nextIndex = nextIndex % numColumns;
          if (nextIndex >= availableDistances.length) {
            nextIndex = availableDistances.length - 1;
          }
        }
        break;
      case 'ArrowUp':
        e.preventDefault();
        nextIndex = currentIndex - numColumns;
        if (nextIndex < 0) {
          const lastRowStartIndex =
            Math.floor((availableDistances.length - 1) / numColumns) *
            numColumns;
          nextIndex = lastRowStartIndex + (currentIndex % numColumns);
          if (nextIndex >= availableDistances.length) {
            nextIndex = availableDistances.length - 1;
          }
        }
        break;
      default:
        return;
    }

    if (nextIndex !== -1) {
      const nextDistance = availableDistances[nextIndex];
      const nextButton = buttonRefs.current[nextDistance.label];
      nextButton?.focus();
    }
  };

  if (!isOpen) return null;

  return (
    <ModalOverlay
      $isOpen={isOpen}
      role="dialog"
      aria-modal="true"
      aria-labelledby="distance-modal-title"
    >
      <ModalContent ref={modalRef}>
        <ModalHeader>
          <ModalTitle id="distance-modal-title">Select Distance</ModalTitle>
          <CloseButton
            onClick={onClose}
            aria-label="Close distance selector"
            title="Close"
          >
            ×
          </CloseButton>
        </ModalHeader>

        <ModalBody>
          <DistanceGrid
            role="radiogroup"
            aria-labelledby="distance-modal-title"
            onKeyDown={handleKeyDown}
          >
            {availableDistances.map((distance) => (
              <DistanceButton
                key={distance.label}
                ref={(el) => {
                  buttonRefs.current[distance.label] = el;
                }}
                $isSelected={selectedDistance.label === distance.label}
                onClick={() => handleSelect(distance)}
                data-distance={distance.label}
                role="radio"
                aria-checked={selectedDistance.label === distance.label}
                aria-label={`Select ${distance.label}`}
                title={`Select ${distance.label}`}
              >
                <DistanceLabel>{distance.label}</DistanceLabel>
              </DistanceButton>
            ))}
          </DistanceGrid>
        </ModalBody>
      </ModalContent>
    </ModalOverlay>
  );
};
