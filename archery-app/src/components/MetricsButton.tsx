import React, { useState, useRef } from 'react';
import styled from 'styled-components';
import { MetricsModal } from './MetricsModal';

const Button = styled.button`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #3b82f6;
  border: 2px solid #2563eb;
  color: #ffffff;
  font-size: 20px;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

  &:hover {
    background: #2563eb;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
  }

  &:active {
    transform: translateY(0);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }

  @media (max-width: 768px) {
    width: 40px;
    height: 40px;
    font-size: 18px;
  }
`;

/**
 * MetricsButton - Button to open the performance metrics dashboard
 *
 * Displays a chart icon button in the toolbar that opens a modal
 * with comprehensive performance metrics and analytics.
 */
export const MetricsButton: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleClick = () => {
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <Button
        ref={buttonRef}
        onClick={handleClick}
        aria-label="View Performance Metrics"
        title="View Performance Metrics"
        data-testid="metrics-button"
      >
        📊
      </Button>

      <MetricsModal isOpen={isModalOpen} onClose={handleClose} />
    </>
  );
};
