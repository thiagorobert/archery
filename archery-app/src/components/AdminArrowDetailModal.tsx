import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { TargetVisualization } from './TargetVisualization';
import type { AdminArrow, TargetSize, ArrowHit } from '../types/api';

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 600px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  outline: none;
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;

const ModalTitle = styled.h2`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 24px;
  color: #6b7280;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;

  &:hover {
    background: #f3f4f6;
    color: #374151;
  }
`;

const DetailSection = styled.div`
  margin-bottom: 24px;
`;

const SectionTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;

const DetailGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const DetailField = styled.div`
  background: #f9fafb;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
`;

const FieldLabel = styled.label`
  display: block;
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

const FieldValue = styled.div`
  font-size: 14px;
  color: #1f2937;
  font-weight: 500;
  word-break: break-all;
`;

const ScoreBadge = styled.span<{ score: number }>`
  display: inline-block;
  padding: 6px 12px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: bold;

  ${(props) => {
    if (props.score === 10)
      return `
      background: #dcfce7;
      color: #166534;
      border: 2px solid #bbf7d0;
    `;
    if (props.score >= 8)
      return `
      background: #dbeafe;
      color: #1d4ed8;
      border: 2px solid #bfdbfe;
    `;
    if (props.score >= 6)
      return `
      background: #fef3c7;
      color: #92400e;
      border: 2px solid #fde68a;
    `;
    if (props.score > 0)
      return `
      background: #fed7d7;
      color: #c53030;
      border: 2px solid #fbb6ce;
    `;
    return `
      background: #f3f4f6;
      color: #374151;
      border: 2px solid #d1d5db;
    `;
  }}
`;

const StatusBadge = styled.span<{ variant: 'x-ring' | 'hit' | 'miss' }>`
  display: inline-block;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  margin-left: 8px;

  ${(props) => {
    if (props.variant === 'x-ring')
      return `
      background: #dcfce7;
      color: #166534;
      border: 1px solid #bbf7d0;
    `;
    if (props.variant === 'miss')
      return `
      background: #fef2f2;
      color: #dc2626;
      border: 1px solid #fecaca;
    `;
    return `
      background: #dbeafe;
      color: #1d4ed8;
      border: 1px solid #bfdbfe;
    `;
  }}
`;

const CoordinateDisplay = styled.div`
  background: #f3f4f6;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  padding: 16px;
  margin-top: 12px;
  text-align: center;
`;

const CoordinateText = styled.div`
  font-family: 'Courier New', monospace;
  font-size: 16px;
  font-weight: bold;
  color: #374151;
`;

const EmptyValue = styled.span`
  color: #9ca3af;
  font-style: italic;
`;

interface AdminArrowDetailModalProps {
  arrow: AdminArrow;
  onClose: () => void;
}

export const AdminArrowDetailModal: React.FC<AdminArrowDetailModalProps> = ({
  arrow,
  onClose,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    // Focus the modal when it opens
    if (modalRef.current) {
      modalRef.current.focus();
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleString();
  };

  const getScoreDescription = (
    score: number,
    isXRing: boolean,
    isMiss: boolean
  ) => {
    if (isMiss) return 'Miss';
    if (isXRing) return `${score} (X-Ring)`;
    return `${score} points`;
  };

  // Convert AdminArrow to ArrowHit format for visualization
  const convertToArrowHit = (arrow: AdminArrow): ArrowHit => ({
    id: arrow.id,
    x: arrow.x_coord,
    y: arrow.y_coord,
    score: arrow.score as 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10,
    isX: arrow.is_x_ring,
    isMiss: arrow.is_miss,
    timestamp: arrow.hit_timestamp,
  });

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent
        ref={modalRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        <ModalHeader>
          <ModalTitle>Arrow Details</ModalTitle>
          <CloseButton onClick={onClose}>&times;</CloseButton>
        </ModalHeader>

        <DetailSection>
          <SectionTitle>Shot Information</SectionTitle>
          <DetailGrid>
            <DetailField>
              <FieldLabel>Arrow ID</FieldLabel>
              <FieldValue>{arrow.id}</FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>Session ID</FieldLabel>
              <FieldValue>{arrow.session_id}</FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>End Number</FieldLabel>
              <FieldValue>End #{arrow.end_number}</FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>User Name</FieldLabel>
              <FieldValue>
                {arrow.user_name || <EmptyValue>Unknown user</EmptyValue>}
              </FieldValue>
            </DetailField>
          </DetailGrid>
        </DetailSection>

        <DetailSection>
          <SectionTitle>Score & Performance</SectionTitle>
          <DetailField>
            <FieldLabel>Score</FieldLabel>
            <FieldValue>
              <ScoreBadge score={arrow.score}>
                {getScoreDescription(
                  arrow.score,
                  arrow.is_x_ring,
                  arrow.is_miss
                )}
              </ScoreBadge>
              {!!arrow.is_x_ring && (
                <StatusBadge variant="x-ring">X-Ring</StatusBadge>
              )}
              {!!arrow.is_miss && (
                <StatusBadge variant="miss">Miss</StatusBadge>
              )}
              {!arrow.is_x_ring && !arrow.is_miss && arrow.score > 0 && (
                <StatusBadge variant="hit">Hit</StatusBadge>
              )}
            </FieldValue>
          </DetailField>
        </DetailSection>

        <DetailSection>
          <SectionTitle>Target Coordinates</SectionTitle>
          <DetailField>
            <FieldLabel>Position on Target</FieldLabel>
            <FieldValue>
              X: {arrow.x_coord.toFixed(4)}, Y: {arrow.y_coord.toFixed(4)}
            </FieldValue>
            <CoordinateDisplay>
              <CoordinateText>
                ({arrow.x_coord.toFixed(2)}, {arrow.y_coord.toFixed(2)})
              </CoordinateText>
            </CoordinateDisplay>
          </DetailField>
        </DetailSection>

        {arrow.target_size && (
          <DetailSection>
            <SectionTitle>Target Position Visualization</SectionTitle>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <TargetVisualization
                size={arrow.target_size as TargetSize}
                arrows={[convertToArrowHit(arrow)]}
                width={350}
                height={350}
                showNumbers={true}
                showArrowScores={true}
                expansionFactor={1.8}
              />
            </div>
          </DetailSection>
        )}

        <DetailSection>
          <SectionTitle>Timing Information</SectionTitle>
          <DetailGrid>
            <DetailField>
              <FieldLabel>Hit Timestamp</FieldLabel>
              <FieldValue>{formatDate(arrow.hit_timestamp)}</FieldValue>
            </DetailField>
          </DetailGrid>
        </DetailSection>
      </ModalContent>
    </ModalOverlay>
  );
};
