import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';
import type { AdminSession } from '../types/api';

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

const StatusBadge = styled.span<{ variant: 'complete' | 'active' }>`
  display: inline-block;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;

  ${(props) =>
    props.variant === 'complete'
      ? `
      background: #dcfce7;
      color: #166534;
      border: 1px solid #bbf7d0;
    `
      : `
      background: #fef3c7;
      color: #92400e;
      border: 1px solid #fde68a;
    `}
`;

const EmptyValue = styled.span`
  color: #9ca3af;
  font-style: italic;
`;

interface AdminSessionDetailModalProps {
  session: AdminSession;
  onClose: () => void;
}

export const AdminSessionDetailModal: React.FC<
  AdminSessionDetailModalProps
> = ({ session, onClose }) => {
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

  const formatDuration = (startTime: number, endTime?: number) => {
    if (!endTime) return 'In progress';
    const durationMs = endTime - startTime;
    const minutes = Math.floor(durationMs / 60000);
    const seconds = Math.floor((durationMs % 60000) / 1000);
    return `${minutes}m ${seconds}s`;
  };

  const formatBowType = (bowType?: string) => {
    if (!bowType) return 'Not specified';
    return bowType.charAt(0).toUpperCase() + bowType.slice(1);
  };

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent
        ref={modalRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        <ModalHeader>
          <ModalTitle>Session Details</ModalTitle>
          <CloseButton onClick={onClose}>&times;</CloseButton>
        </ModalHeader>

        <DetailSection>
          <SectionTitle>Session Information</SectionTitle>
          <DetailGrid>
            <DetailField>
              <FieldLabel>Session ID</FieldLabel>
              <FieldValue>{session.id}</FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>User ID</FieldLabel>
              <FieldValue>{session.user_id}</FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>User Name</FieldLabel>
              <FieldValue>
                {session.user_name || <EmptyValue>Unknown user</EmptyValue>}
              </FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>Status</FieldLabel>
              <FieldValue>
                <StatusBadge
                  variant={session.is_complete ? 'complete' : 'active'}
                >
                  {session.is_complete ? 'Complete' : 'Active'}
                </StatusBadge>
              </FieldValue>
            </DetailField>
          </DetailGrid>
        </DetailSection>

        <DetailSection>
          <SectionTitle>Equipment & Settings</SectionTitle>
          <DetailGrid>
            <DetailField>
              <FieldLabel>Target Size</FieldLabel>
              <FieldValue>{session.target_size}</FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>Distance</FieldLabel>
              <FieldValue>
                {session.distance_label} ({session.distance_value}m)
              </FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>Bow Type</FieldLabel>
              <FieldValue>{formatBowType(session.bow_type)}</FieldValue>
            </DetailField>
          </DetailGrid>
        </DetailSection>

        <DetailSection>
          <SectionTitle>Performance Statistics</SectionTitle>
          <DetailGrid>
            <DetailField>
              <FieldLabel>Total Score</FieldLabel>
              <FieldValue>{session.total_score} points</FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>Arrow Count</FieldLabel>
              <FieldValue>{session.arrow_count} arrows</FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>Average Score</FieldLabel>
              <FieldValue>{session.average.toFixed(2)} points/arrow</FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>Accuracy</FieldLabel>
              <FieldValue>
                {session.arrow_count > 0
                  ? `${((session.average / 10) * 100).toFixed(1)}%`
                  : 'No arrows shot'}
              </FieldValue>
            </DetailField>
          </DetailGrid>
        </DetailSection>

        <DetailSection>
          <SectionTitle>Timing Information</SectionTitle>
          <DetailGrid>
            <DetailField>
              <FieldLabel>Start Time</FieldLabel>
              <FieldValue>{formatDate(session.start_time)}</FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>End Time</FieldLabel>
              <FieldValue>
                {session.end_time ? (
                  formatDate(session.end_time)
                ) : (
                  <EmptyValue>In progress</EmptyValue>
                )}
              </FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>Duration</FieldLabel>
              <FieldValue>
                {formatDuration(session.start_time, session.end_time)}
              </FieldValue>
            </DetailField>
          </DetailGrid>
        </DetailSection>
      </ModalContent>
    </ModalOverlay>
  );
};
