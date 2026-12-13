import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';
import type { AdminUser } from '../types/api';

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

// Note: StatusBadge is defined but not currently used in the modal
// It may be used for admin/user role indicators in the future
// const StatusBadge = styled.span<{ variant: 'admin' | 'user' }>`
//   display: inline-block;
//   padding: 4px 8px;
//   border-radius: 12px;
//   font-size: 12px;
//   font-weight: 500;

//   ${(props) =>
//     props.variant === 'admin'
//       ? `
//       background: #dbeafe;
//       color: #1d4ed8;
//       border: 1px solid #bfdbfe;
//     `
//       : `
//       background: #f3f4f6;
//       color: #374151;
//       border: 1px solid #d1d5db;
//     `}
// `;

const EmptyValue = styled.span`
  color: #9ca3af;
  font-style: italic;
`;

interface AdminUserDetailModalProps {
  user: AdminUser;
  onClose: () => void;
}

export const AdminUserDetailModal: React.FC<AdminUserDetailModalProps> = ({
  user,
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

  const formatDate = (dateString: string | number) => {
    return new Date(dateString).toLocaleString();
  };

  const formatBowType = (bowType?: string) => {
    if (!bowType) return 'Not set';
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
          <ModalTitle>User Details</ModalTitle>
          <CloseButton onClick={onClose}>&times;</CloseButton>
        </ModalHeader>

        <DetailSection>
          <SectionTitle>Identity</SectionTitle>
          <DetailGrid>
            <DetailField>
              <FieldLabel>User ID</FieldLabel>
              <FieldValue>{user.id}</FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>Session Token</FieldLabel>
              <FieldValue>{user.session_token}</FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>Display Name</FieldLabel>
              <FieldValue>
                {user.display_name || <EmptyValue>No profile saved</EmptyValue>}
              </FieldValue>
            </DetailField>
          </DetailGrid>
        </DetailSection>

        <DetailSection>
          <SectionTitle>Profile Preferences</SectionTitle>
          <DetailGrid>
            <DetailField>
              <FieldLabel>Default Bow Type</FieldLabel>
              <FieldValue>{formatBowType(user.default_bow_type)}</FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>Default Distance</FieldLabel>
              <FieldValue>
                {user.default_distance_value
                  ? `${user.default_distance_value}m`
                  : 'Not set'}
              </FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>Default Target Size</FieldLabel>
              <FieldValue>{user.default_target_size}</FieldValue>
            </DetailField>
          </DetailGrid>
        </DetailSection>

        <DetailSection>
          <SectionTitle>Activity Information</SectionTitle>
          <DetailGrid>
            <DetailField>
              <FieldLabel>Created At</FieldLabel>
              <FieldValue>{formatDate(user.created_at)}</FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>Last Updated</FieldLabel>
              <FieldValue>
                {user.updated_at ? (
                  formatDate(user.updated_at)
                ) : (
                  <EmptyValue>Never updated</EmptyValue>
                )}
              </FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>Last Activity</FieldLabel>
              <FieldValue>{formatDate(user.last_activity)}</FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>Created From IP</FieldLabel>
              <FieldValue>
                {user.created_from_ip || <EmptyValue>N/A</EmptyValue>}
              </FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>Last Seen IP</FieldLabel>
              <FieldValue>
                {user.last_seen_ip || <EmptyValue>N/A</EmptyValue>}
              </FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>Session Count</FieldLabel>
              <FieldValue>{user.session_count} sessions</FieldValue>
            </DetailField>
          </DetailGrid>
        </DetailSection>
      </ModalContent>
    </ModalOverlay>
  );
};
