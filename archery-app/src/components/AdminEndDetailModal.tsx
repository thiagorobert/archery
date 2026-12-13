import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { adminApi } from '../utils/api';
import { TargetVisualization } from './TargetVisualization';
import type { AdminEnd, AdminArrow, TargetSize, ArrowHit } from '../types/api';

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

const EmptyValue = styled.span`
  color: #9ca3af;
  font-style: italic;
`;

interface AdminEndDetailModalProps {
  end: AdminEnd;
  onClose: () => void;
}

export const AdminEndDetailModal: React.FC<AdminEndDetailModalProps> = ({
  end,
  onClose,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const [arrows, setArrows] = useState<AdminArrow[]>([]);
  const [targetSize, setTargetSize] = useState<string | null>(null);
  const [loadingArrows, setLoadingArrows] = useState(true);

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

  // Fetch arrows for this end
  useEffect(() => {
    const fetchArrows = async () => {
      try {
        setLoadingArrows(true);
        const response = await adminApi.getEndArrows(end.id);
        setArrows(response.arrows);
        setTargetSize(response.target_size);
      } catch (error) {
        console.error('Failed to fetch end arrows:', error);
      } finally {
        setLoadingArrows(false);
      }
    };

    fetchArrows();
  }, [end.id]);

  const formatDate = (dateString: string | number) => {
    return new Date(dateString).toLocaleString();
  };

  const formatBowType = (bowType?: string) => {
    if (!bowType) return 'Not specified';
    return bowType.charAt(0).toUpperCase() + bowType.slice(1);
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
          <ModalTitle>End Details</ModalTitle>
          <CloseButton onClick={onClose}>&times;</CloseButton>
        </ModalHeader>

        <DetailSection>
          <SectionTitle>End Information</SectionTitle>
          <DetailGrid>
            <DetailField>
              <FieldLabel>End ID</FieldLabel>
              <FieldValue>{end.id}</FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>Session ID</FieldLabel>
              <FieldValue>{end.session_id}</FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>End Number</FieldLabel>
              <FieldValue>{end.end_number}</FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>Total Score</FieldLabel>
              <FieldValue>{end.end_total} points</FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>Max Arrows</FieldLabel>
              <FieldValue>
                {end.num_arrows ? (
                  `${end.num_arrows} arrows`
                ) : (
                  <EmptyValue>Not set</EmptyValue>
                )}
              </FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>User</FieldLabel>
              <FieldValue>
                {end.user_name || <EmptyValue>Unknown</EmptyValue>}
              </FieldValue>
            </DetailField>
          </DetailGrid>
        </DetailSection>

        <DetailSection>
          <SectionTitle>Session Configuration</SectionTitle>
          <DetailGrid>
            <DetailField>
              <FieldLabel>Target Size</FieldLabel>
              <FieldValue>{end.target_size}</FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>Distance</FieldLabel>
              <FieldValue>
                {end.distance_label} ({end.distance_value}m)
              </FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>Bow Type</FieldLabel>
              <FieldValue>{formatBowType(end.bow_type)}</FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>Created At</FieldLabel>
              <FieldValue>{formatDate(end.created_at)}</FieldValue>
            </DetailField>
          </DetailGrid>
        </DetailSection>

        {targetSize && !loadingArrows && arrows.length > 0 && (
          <DetailSection>
            <SectionTitle>End Visualization</SectionTitle>
            <div
              style={{
                marginBottom: '12px',
                color: '#6b7280',
                fontSize: '14px',
              }}
            >
              Showing {arrows.length} arrow{arrows.length !== 1 ? 's' : ''} on
              target
            </div>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <TargetVisualization
                size={targetSize as TargetSize}
                arrows={arrows.map(convertToArrowHit)}
                width={400}
                height={400}
                showNumbers={true}
                showArrowScores={true}
                expansionFactor={1.8}
              />
            </div>
          </DetailSection>
        )}

        {loadingArrows && (
          <DetailSection>
            <SectionTitle>End Visualization</SectionTitle>
            <div
              style={{ textAlign: 'center', color: '#6b7280', padding: '20px' }}
            >
              Loading arrows...
            </div>
          </DetailSection>
        )}
      </ModalContent>
    </ModalOverlay>
  );
};
