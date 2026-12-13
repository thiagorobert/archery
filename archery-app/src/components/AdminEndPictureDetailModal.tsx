import React, { useEffect, useRef, useState } from 'react';
import type { AdminEndPicture } from '../types/api';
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
  ImagePreviewContainer,
  ImagePreview,
  LoadingSpinner,
  SmallLoadingSpinner,
  ErrorMessage,
  SuccessMessage,
  ButtonContainer,
  Button,
  MimeTypeBadge,
} from './AdminModalComponents';

interface AdminEndPictureDetailModalProps {
  endPicture: AdminEndPicture;
  isOpen: boolean;
  onClose: () => void;
  onDelete: (endPictureId: string) => void;
}

export const AdminEndPictureDetailModal: React.FC<
  AdminEndPictureDetailModalProps
> = ({ endPicture, isOpen, onClose, onDelete }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const imageUrlRef = useRef<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState<string | null>(null);

  // Load the image when modal opens
  useEffect(() => {
    if (!isOpen || !endPicture) return;

    const loadImage = async () => {
      try {
        setImageLoading(true);
        setImageError(null);

        const adminToken = await adminApi.getAdminToken();
        if (!adminToken) {
          throw new Error('Admin token required');
        }

        // Fetch the image with admin headers
        const imageUrl = await adminApi.getEndPictureImageUrl(endPicture.id);
        const response = await fetch(imageUrl, {
          headers: {
            'X-Admin-Token': adminToken,
          },
        });

        if (!response.ok) {
          throw new Error(`Failed to load image: ${response.statusText}`);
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

    // Cleanup: revoke blob URL when component unmounts or picture changes
    return () => {
      if (imageUrlRef.current && imageUrlRef.current.startsWith('blob:')) {
        URL.revokeObjectURL(imageUrlRef.current);
        imageUrlRef.current = null;
      }
    };
  }, [isOpen, endPicture]);

  // Handle escape key and click outside
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.addEventListener('mousedown', handleClickOutside);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const handleDelete = async () => {
    if (!endPicture?.id) return;

    setIsDeleting(true);
    setError(null);
    setSuccess(null);

    try {
      await adminApi.deleteEndPicture(endPicture.id);
      setSuccess('End picture deleted successfully');
      onDelete(endPicture.id);
      // Close modal after a short delay
      setTimeout(onClose, 1500);
    } catch (error) {
      console.error('Error deleting end picture:', error);
      setError(
        error instanceof Error ? error.message : 'Failed to delete end picture'
      );
    } finally {
      setIsDeleting(false);
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (dateString: string | number) => {
    return new Date(dateString).toLocaleString();
  };

  if (!isOpen) return null;

  return (
    <ModalOverlay>
      <ModalContent ref={modalRef} role="dialog" aria-modal="true">
        <ModalHeader>
          <ModalTitle>End Picture Details</ModalTitle>
          <CloseButton onClick={onClose} aria-label="Close modal">
            ×
          </CloseButton>
        </ModalHeader>

        {error && <ErrorMessage>{error}</ErrorMessage>}
        {success && <SuccessMessage>{success}</SuccessMessage>}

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
                alt="End picture"
                onError={() => setImageError('Failed to load end picture')}
              />
            ) : (
              <ErrorMessage>No image available</ErrorMessage>
            )}
          </ImagePreviewContainer>
        </DetailSection>

        {/* Picture Information Section */}
        <DetailSection>
          <SectionTitle>Picture Information</SectionTitle>
          <DetailGrid>
            <DetailField>
              <FieldLabel>Picture ID</FieldLabel>
              <FieldValue>{endPicture.id}</FieldValue>
            </DetailField>

            <DetailField>
              <FieldLabel>End ID</FieldLabel>
              <FieldValue>{endPicture.end_id}</FieldValue>
            </DetailField>

            <DetailField>
              <FieldLabel>MIME Type</FieldLabel>
              <FieldValue>
                <MimeTypeBadge $mimeType={endPicture.mime_type}>
                  {endPicture.mime_type}
                </MimeTypeBadge>
              </FieldValue>
            </DetailField>

            <DetailField>
              <FieldLabel>File Size</FieldLabel>
              <FieldValue>{formatFileSize(endPicture.file_size)}</FieldValue>
            </DetailField>
          </DetailGrid>
        </DetailSection>

        {/* File Properties Section */}
        <DetailSection>
          <SectionTitle>File Properties</SectionTitle>
          <DetailGrid>
            <DetailField>
              <FieldLabel>Dimensions</FieldLabel>
              <FieldValue>
                {endPicture.width} × {endPicture.height} pixels
              </FieldValue>
            </DetailField>

            <DetailField>
              <FieldLabel>Created At</FieldLabel>
              <FieldValue>{formatDate(endPicture.created_at)}</FieldValue>
            </DetailField>

            <DetailField>
              <FieldLabel>Updated At</FieldLabel>
              <FieldValue>{formatDate(endPicture.updated_at)}</FieldValue>
            </DetailField>
          </DetailGrid>
        </DetailSection>

        <ButtonContainer>
          <Button onClick={onClose}>Close</Button>
          <Button
            $variant="danger"
            onClick={handleDelete}
            disabled={isDeleting}
          >
            {isDeleting ? <SmallLoadingSpinner /> : '🗑️'}
            Delete Picture
          </Button>
        </ButtonContainer>
      </ModalContent>
    </ModalOverlay>
  );
};
