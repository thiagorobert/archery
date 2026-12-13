import React, { useRef, useState, useCallback } from 'react';
import styled from 'styled-components';
import { useProfilePicture } from '../hooks/useProfilePicture';
import { AuthenticatedImage } from './AuthenticatedImage';

interface ProfilePictureUploadProps {
  className?: string;
}

// Compact: picture on the left, actions beside it, so the profile modal
// fits short screens.
const Container = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
`;

const Details = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
`;

const PictureContainer = styled.div`
  position: relative;
  flex: none;
  width: 112px;
  height: 112px;
  border-radius: 12px;
  overflow: hidden;
  border: 2px solid #e5e7eb;
  background: #f9fafb;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const ProfileImage = styled(AuthenticatedImage)`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const PlaceholderIcon = styled.div`
  width: 64px;
  height: 64px;
  color: #9ca3af;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 56px;
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: flex-start;
  align-items: center;
`;

const Button = styled.button<{ $variant?: 'primary' | 'secondary' | 'danger' }>`
  padding: 6px 16px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
  min-height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;

  ${(props) => {
    switch (props.$variant) {
      case 'primary':
        return `
          background: #3b82f6;
          color: #ffffff;
          &:hover:not(:disabled) {
            background: #2563eb;
          }
          &:disabled {
            background: #9ca3af;
            cursor: not-allowed;
          }
        `;
      case 'danger':
        return `
          background: #ef4444;
          color: #ffffff;
          &:hover:not(:disabled) {
            background: #dc2626;
          }
          &:disabled {
            background: #9ca3af;
            cursor: not-allowed;
          }
        `;
      default:
        return `
          background: #ffffff;
          color: #374151;
          border: 1px solid #d1d5db;
          &:hover:not(:disabled) {
            background: #f3f4f6;
            border-color: #9ca3af;
          }
          &:disabled {
            background: #f9fafb;
            color: #9ca3af;
            cursor: not-allowed;
          }
        `;
    }
  }}

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.3);
  }
`;

const HiddenInput = styled.input`
  display: none;
`;

const LoadingSpinner = styled.div`
  width: 16px;
  height: 16px;
  border: 2px solid currentColor;
  border-top: 2px solid transparent;
  border-radius: 50%;
  animation: spin 1s linear infinite;

  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
`;

const ErrorMessage = styled.div`
  font-size: 12px;
  color: #ef4444;
`;

const FileInfo = styled.div`
  font-size: 12px;
  color: #6b7280;
  max-width: 200px;

  @media (max-width: 768px) {
    display: none;
  }
`;

export const ProfilePictureUpload: React.FC<ProfilePictureUploadProps> = ({
  className,
}) => {
  const {
    profilePictureUrl,
    hasProfilePicture,
    isLoading,
    uploadProfilePicture,
    deleteProfilePicture,
    saveTemporaryImage,
    hasTemporaryImage,
  } = useProfilePicture();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  // Memoize the onError handler to prevent AuthenticatedImage from re-fetching on every render
  const handleImageError = useCallback(() => {
    setUploadError('Failed to load profile picture');
  }, []);

  // Monitor for profile creation and save temporary image if needed
  React.useEffect(() => {
    const handleProfileUpdate = async () => {
      if (hasTemporaryImage) {
        try {
          await saveTemporaryImage();
        } catch (error) {
          console.warn('Failed to save temporary profile picture:', error);
        }
      }
    };

    // Only listen for profile updates when we have a temporary image to save
    if (hasTemporaryImage) {
      window.addEventListener('profileUpdated', handleProfileUpdate);
      return () =>
        window.removeEventListener('profileUpdated', handleProfileUpdate);
    }
  }, [hasTemporaryImage, saveTemporaryImage]);

  const handleFileSelect = () => {
    setUploadError(null);
    fileInputRef.current?.click();
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setUploadError(null);

    try {
      const success = await uploadProfilePicture(file);
      if (!success) {
        setUploadError('Failed to upload profile picture');
      }
    } catch (error) {
      setUploadError(error instanceof Error ? error.message : 'Upload failed');
    } finally {
      setIsUploading(false);
      // Clear the input so the same file can be selected again
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleDelete = async () => {
    setIsUploading(true);
    setUploadError(null);

    try {
      const success = await deleteProfilePicture();
      if (!success) {
        setUploadError('Failed to delete profile picture');
      }
    } catch (error) {
      setUploadError(error instanceof Error ? error.message : 'Delete failed');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <Container className={className} data-testid="profile-picture-upload">
      <PictureContainer data-testid="profile-picture-container">
        {hasProfilePicture && profilePictureUrl ? (
          <ProfileImage
            src={profilePictureUrl}
            alt="Profile Picture"
            onError={handleImageError}
            data-testid="profile-picture-preview"
          />
        ) : (
          <PlaceholderIcon data-testid="profile-picture-placeholder">
            👤
          </PlaceholderIcon>
        )}
      </PictureContainer>

      <Details>
        <ButtonContainer>
          {!hasProfilePicture ? (
            <Button
              type="button"
              $variant="primary"
              onClick={handleFileSelect}
              disabled={isLoading || isUploading}
              data-testid="add-photo-button"
            >
              {isUploading ? <LoadingSpinner /> : 'Add Photo'}
            </Button>
          ) : (
            <>
              <Button
                type="button"
                $variant="secondary"
                onClick={handleFileSelect}
                disabled={isLoading || isUploading}
                data-testid="change-photo-button"
              >
                {isUploading ? <LoadingSpinner /> : 'Change'}
              </Button>

              <Button
                type="button"
                $variant="danger"
                onClick={handleDelete}
                disabled={isLoading || isUploading}
                data-testid="remove-photo-button"
              >
                {isUploading ? <LoadingSpinner /> : 'Remove'}
              </Button>
            </>
          )}
        </ButtonContainer>

        <FileInfo>Supports JPEG, PNG, WebP up to 5MB</FileInfo>

        {uploadError && (
          <ErrorMessage data-testid="upload-error">{uploadError}</ErrorMessage>
        )}
      </Details>

      <HiddenInput
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFileChange}
      />
    </Container>
  );
};
