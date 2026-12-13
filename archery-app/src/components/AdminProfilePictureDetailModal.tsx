import React, { useEffect, useRef, useState } from 'react';
import type { AdminProfilePicture } from '../types/api';
import { adminApi } from '../utils/api';
import {
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalTitle,
  CloseButton,
  DetailSection,
  SectionTitle,
  DetailGrid,
  DetailField,
  FieldLabel,
  FieldValue,
  EmptyValue,
  ImagePreviewContainer,
  ImagePreview,
  LoadingSpinner,
  ErrorMessage,
  MimeTypeBadge,
} from './AdminModalComponents';

interface AdminProfilePictureDetailModalProps {
  profilePicture: AdminProfilePicture;
  onClose: () => void;
}

export const AdminProfilePictureDetailModal: React.FC<
  AdminProfilePictureDetailModalProps
> = ({ profilePicture, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const imageUrlRef = useRef<string | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState<string | null>(null);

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
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  // Load the profile picture image
  useEffect(() => {
    const loadImage = async () => {
      try {
        setImageLoading(true);
        setImageError(null);

        const adminToken = await adminApi.getAdminToken();
        if (!adminToken) {
          throw new Error('Admin token required');
        }

        // Fetch the image with admin headers
        const imageUrl = await adminApi.getProfilePictureImageUrl(
          profilePicture.user_id
        );
        const response = await fetch(imageUrl, {
          headers: {
            'X-Admin-Token': adminToken,
          },
        });

        if (!response.ok) {
          throw new Error(`Failed to load image: ${response.status}`);
        }

        // Create blob URL for the image
        const blob = await response.blob();
        const blobUrl = URL.createObjectURL(blob);

        imageUrlRef.current = blobUrl;
        setImageUrl(blobUrl);
        setImageLoading(false);
      } catch (error) {
        setImageError(
          error instanceof Error ? error.message : 'Failed to load image'
        );
        setImageLoading(false);
      }
    };

    loadImage();

    // Cleanup: revoke blob URL when component unmounts or user changes
    return () => {
      if (imageUrlRef.current && imageUrlRef.current.startsWith('blob:')) {
        URL.revokeObjectURL(imageUrlRef.current);
        imageUrlRef.current = null;
      }
    };
  }, [profilePicture.user_id]);

  const formatDate = (dateString: string | number) => {
    return new Date(dateString).toLocaleString();
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent
        ref={modalRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        <ModalHeader>
          <ModalTitle>Profile Picture Details</ModalTitle>
          <CloseButton onClick={onClose}>&times;</CloseButton>
        </ModalHeader>

        {/* Image Preview Section */}
        <DetailSection>
          <ImagePreviewContainer>
            {imageLoading ? (
              <LoadingSpinner />
            ) : imageError ? (
              <ErrorMessage>{imageError}</ErrorMessage>
            ) : imageUrl ? (
              <ImagePreview
                src={imageUrl}
                alt={`Profile picture for ${profilePicture.user_name || 'user'}`}
              />
            ) : (
              <ErrorMessage>No image available</ErrorMessage>
            )}
          </ImagePreviewContainer>
        </DetailSection>

        <DetailSection>
          <SectionTitle>Picture Information</SectionTitle>
          <DetailGrid>
            <DetailField>
              <FieldLabel>Picture ID</FieldLabel>
              <FieldValue>{profilePicture.id}</FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>User ID</FieldLabel>
              <FieldValue>{profilePicture.user_id}</FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>User Name</FieldLabel>
              <FieldValue>
                {profilePicture.user_name || <EmptyValue>Unknown</EmptyValue>}
              </FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>MIME Type</FieldLabel>
              <FieldValue>
                <MimeTypeBadge $mimeType={profilePicture.mime_type}>
                  {profilePicture.mime_type}
                </MimeTypeBadge>
              </FieldValue>
            </DetailField>
          </DetailGrid>
        </DetailSection>

        <DetailSection>
          <SectionTitle>File Properties</SectionTitle>
          <DetailGrid>
            <DetailField>
              <FieldLabel>File Size</FieldLabel>
              <FieldValue>
                {formatFileSize(profilePicture.file_size)}
              </FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>Dimensions</FieldLabel>
              <FieldValue>
                {profilePicture.width} × {profilePicture.height} pixels
              </FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>Created At</FieldLabel>
              <FieldValue>{formatDate(profilePicture.created_at)}</FieldValue>
            </DetailField>
            <DetailField>
              <FieldLabel>Updated At</FieldLabel>
              <FieldValue>{formatDate(profilePicture.updated_at)}</FieldValue>
            </DetailField>
          </DetailGrid>
        </DetailSection>
      </ModalContent>
    </ModalOverlay>
  );
};
