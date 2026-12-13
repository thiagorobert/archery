import { useState, useCallback } from 'react';
import { profileApi } from '../utils/api';
import { useAppInit } from './useAppInit';

interface ProfilePictureMetadata {
  id: string;
  mimeType: string;
  fileSize: number;
  width: number;
  height: number;
  createdAt: number;
  updatedAt: number;
  url: string;
}

interface UseProfilePictureReturn {
  profilePictureUrl: string | null;
  metadata: ProfilePictureMetadata | null;
  isLoading: boolean;
  hasProfilePicture: boolean;
  hasTemporaryImage: boolean;
  uploadProfilePicture: (file: File) => Promise<boolean>;
  deleteProfilePicture: () => Promise<boolean>;
  saveTemporaryImage: () => Promise<boolean>;
  clearTemporaryImage: () => void;
}

export function useProfilePicture(): UseProfilePictureReturn {
  // Get profile picture from centralized initialization
  const {
    profilePictureUrl: initProfilePictureUrl,
    profilePictureMetadata: initMetadata,
    isLoading: initLoading,
    refreshProfilePicture,
  } = useAppInit();

  const [temporaryImageFile, setTemporaryImageFile] = useState<File | null>(
    null
  );
  const [temporaryImageUrl, setTemporaryImageUrl] = useState<string | null>(
    null
  );

  const uploadProfilePicture = useCallback(
    async (file: File): Promise<boolean> => {
      try {
        // Validate file size (5MB limit)
        if (file.size > 5 * 1024 * 1024) {
          throw new Error('File size too large. Maximum size is 5MB.');
        }

        // Validate file type
        const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
        if (!allowedTypes.includes(file.type)) {
          throw new Error('Only JPEG, PNG, and WebP images are allowed.');
        }

        try {
          // Try to upload directly first (if user profile exists)
          await profileApi.uploadProfilePicture(file);

          // Refresh to get the new picture from centralized state
          await refreshProfilePicture();

          // Clear any temporary image since we successfully saved
          if (temporaryImageUrl) {
            URL.revokeObjectURL(temporaryImageUrl);
          }
          setTemporaryImageFile(null);
          setTemporaryImageUrl(null);

          return true;
        } catch (uploadError: unknown) {
          // If upload failed due to no user profile, store temporarily
          const error = uploadError as Error & { status?: number };
          if (error.message?.includes('profile') || error.status === 404) {
            // Create temporary URL for preview
            const tempUrl = URL.createObjectURL(file);
            setTemporaryImageFile(file);
            setTemporaryImageUrl(tempUrl);

            return true;
          } else {
            // Re-throw if it's a different error
            throw uploadError;
          }
        }
      } catch (error) {
        console.error('Failed to upload profile picture:', error);
        return false;
      }
    },
    [temporaryImageUrl, refreshProfilePicture]
  );

  const deleteProfilePicture = useCallback(async (): Promise<boolean> => {
    try {
      await profileApi.deleteProfilePicture();

      // Refresh from centralized state
      await refreshProfilePicture();

      return true;
    } catch (error) {
      console.error('Failed to delete profile picture:', error);
      return false;
    }
  }, [refreshProfilePicture]);

  const saveTemporaryImage = useCallback(async (): Promise<boolean> => {
    if (!temporaryImageFile) {
      return false;
    }

    try {
      // Now that profile exists, upload the temporary image
      await profileApi.uploadProfilePicture(temporaryImageFile);

      // Clear temporary storage
      if (temporaryImageUrl) {
        URL.revokeObjectURL(temporaryImageUrl);
      }
      setTemporaryImageFile(null);
      setTemporaryImageUrl(null);

      // Refresh from centralized state
      await refreshProfilePicture();

      return true;
    } catch (error) {
      console.error('Failed to save temporary profile picture:', error);
      return false;
    }
  }, [temporaryImageFile, temporaryImageUrl, refreshProfilePicture]);

  const clearTemporaryImage = useCallback(() => {
    if (temporaryImageUrl) {
      URL.revokeObjectURL(temporaryImageUrl);
    }
    setTemporaryImageFile(null);
    setTemporaryImageUrl(null);
  }, [temporaryImageUrl]);

  // Use temporary image if available, otherwise use the one from init
  const effectiveProfilePictureUrl = temporaryImageUrl || initProfilePictureUrl;

  return {
    profilePictureUrl: effectiveProfilePictureUrl,
    metadata: initMetadata,
    isLoading: initLoading,
    hasProfilePicture: effectiveProfilePictureUrl !== null,
    hasTemporaryImage: temporaryImageFile !== null,
    uploadProfilePicture,
    deleteProfilePicture,
    saveTemporaryImage,
    clearTemporaryImage,
  };
}
