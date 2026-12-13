import { useState, useCallback } from 'react';
import type { UserProfile } from '../types/archery';
import {
  DEFAULT_USER_PROFILE,
  DISPLAY_NAME_PATTERN,
  DISPLAY_NAME_MIN_LENGTH,
  DISPLAY_NAME_MAX_LENGTH,
  VALIDATION_MESSAGES,
} from '../constants/userProfile';
import { profileApi } from '../utils/api';
import { useAppInit } from './useAppInit';

interface ProfileValidationErrors {
  displayName?: string;
}

interface UseUserProfileReturn {
  profile: UserProfile | null;
  isLoading: boolean;
  validationErrors: ProfileValidationErrors;
  hasProfile: boolean;
  saveProfile: (
    profileData: Omit<UserProfile, 'createdAt' | 'updatedAt'>
  ) => Promise<boolean>;
  validateDisplayName: (name: string) => string | null;
  clearProfile: () => void;
}

function validateProfile(
  profileData: Partial<UserProfile>
): ProfileValidationErrors {
  const errors: ProfileValidationErrors = {};

  if (profileData.displayName !== undefined) {
    const name = profileData.displayName.trim();

    // Always validate if displayName is provided, even if empty
    if (name.length > 0) {
      if (name.length < DISPLAY_NAME_MIN_LENGTH) {
        errors.displayName = VALIDATION_MESSAGES.displayName.tooShort;
      } else if (name.length > DISPLAY_NAME_MAX_LENGTH) {
        errors.displayName = VALIDATION_MESSAGES.displayName.tooLong;
      } else if (!DISPLAY_NAME_PATTERN.test(name)) {
        errors.displayName = VALIDATION_MESSAGES.displayName.invalid;
      }
    } else if (profileData.displayName.length > DISPLAY_NAME_MAX_LENGTH) {
      // Check original string length (before trim) for character limit
      errors.displayName = VALIDATION_MESSAGES.displayName.tooLong;
    }
  }

  return errors;
}

export function useUserProfile(): UseUserProfileReturn {
  // Get profile from centralized initialization
  const {
    profile: initProfile,
    isLoading: initLoading,
    refreshProfile,
  } = useAppInit();

  const [validationErrors, setValidationErrors] =
    useState<ProfileValidationErrors>({});

  const validateDisplayName = useCallback((name: string): string | null => {
    const errors = validateProfile({ displayName: name });
    return errors.displayName || null;
  }, []);

  const saveProfile = useCallback(
    async (
      profileData: Omit<UserProfile, 'createdAt' | 'updatedAt'>
    ): Promise<boolean> => {
      // Validate the profile data
      const errors = validateProfile(profileData);
      setValidationErrors(errors);

      // If there are validation errors, don't save
      if (Object.keys(errors).length > 0) {
        return false;
      }

      try {
        // Convert profile to API format
        const apiProfile = {
          displayName: profileData.displayName.trim(),
          defaultBowType: profileData.defaultBowType,
          defaultDistance: profileData.defaultDistance,
          defaultTargetSize: profileData.defaultTargetSize,
        };

        await profileApi.createOrUpdateProfile(apiProfile);

        // Refresh from centralized state
        await refreshProfile();

        setValidationErrors({});

        // Dispatch custom event to notify selector hooks to update immediately
        // Fetch the profile directly to ensure we have the latest data
        setTimeout(async () => {
          try {
            const backendProfile = await profileApi.getProfile();
            if (backendProfile) {
              const profile: UserProfile = {
                ...backendProfile,
                createdAt: backendProfile.createdAt || Date.now(),
                updatedAt: backendProfile.updatedAt || Date.now(),
              };
              window.dispatchEvent(
                new CustomEvent('profileUpdated', {
                  detail: { profile },
                })
              );
            }
          } catch (error) {
            console.warn('Failed to dispatch profileUpdated event:', error);
          }
        }, 100);

        return true;
      } catch (error) {
        console.error('Failed to save profile to backend:', error);
        return false;
      }
    },
    [refreshProfile]
  );

  const clearProfile = useCallback(async () => {
    try {
      // Clear profile from backend (if API supports it)
      // For now, just clear validation errors
      setValidationErrors({});
      // Actual profile clearing would need an API endpoint
    } catch (error) {
      console.error('Failed to clear user profile:', error);
    }
  }, []);

  return {
    profile: initProfile,
    isLoading: initLoading,
    validationErrors,
    hasProfile: initProfile !== null,
    saveProfile,
    validateDisplayName,
    clearProfile,
  };
}

// Hook to get profile defaults for selector hooks
export function useProfileDefaults() {
  const { profile } = useUserProfile();

  return {
    defaultBowType:
      profile?.defaultBowType || DEFAULT_USER_PROFILE.defaultBowType,
    defaultDistance:
      profile?.defaultDistance || DEFAULT_USER_PROFILE.defaultDistance,
    defaultTargetSize:
      profile?.defaultTargetSize || DEFAULT_USER_PROFILE.defaultTargetSize,
    // Include updatedAt to trigger useEffect when profile changes
    profileUpdatedAt: profile?.updatedAt || 0,
  };
}
