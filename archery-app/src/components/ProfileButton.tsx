import React, { useEffect, useState, memo } from 'react';
import styled from 'styled-components';
import { useUserProfile } from '../hooks/useUserProfile';
import { useProfilePicture } from '../hooks/useProfilePicture';
import { AuthenticatedImage } from './AuthenticatedImage';
import { assetUrl } from '../utils/assetUrl';

interface ProfileButtonProps {
  onClick: () => void;
  className?: string;
  'data-testid'?: string;
}

const Button = styled.button<{ $hasProfile: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 2px solid ${(props) => (props.$hasProfile ? '#3b82f6' : '#e5e7eb')};
  border-radius: 8px;
  background: ${(props) => (props.$hasProfile ? '#dbeafe' : '#ffffff')};
  color: ${(props) => (props.$hasProfile ? '#1e40af' : '#6b7280')};
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
  overflow: hidden;

  &:hover:not(:disabled) {
    background: ${(props) => (props.$hasProfile ? '#bfdbfe' : '#f3f4f6')};
    border-color: ${(props) => (props.$hasProfile ? '#2563eb' : '#9ca3af')};
    transform: translateY(-1px);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }

  &:active {
    transform: translateY(0);
  }

  @media (max-width: 768px) {
    width: 44px;
    height: 44px;
  }
`;

const SilhouetteImage = styled.img`
  width: 20px;
  height: 20px;
  object-fit: contain;

  @media (max-width: 768px) {
    width: 18px;
    height: 18px;
  }
`;

const Initials = styled.span`
  font-family: system-ui, Avenir, Helvetica, Arial, sans-serif;
  font-weight: 600;
  font-size: 16px;
  line-height: 1;
  color: #1e40af; /* Matching the hasProfile color */

  @media (max-width: 768px) {
    font-size: 14px;
  }
`;

const ProfileImage = styled(AuthenticatedImage)`
  width: 100%;
  height: 100%;
  border-radius: 6px; /* Match button border radius minus 2px */
  object-fit: cover;
  position: absolute;
  top: 0;
  left: 0;
`;

const SettingsOverlay = styled.svg<{ $hasProfile: boolean }>`
  position: absolute;
  bottom: 2px;
  right: 2px;
  width: 12px;
  height: 12px;
  fill: currentColor;
  opacity: ${(props) => (props.$hasProfile ? 1 : 0.7)};

  @media (max-width: 768px) {
    width: 10px;
    height: 10px;
    bottom: 1px;
    right: 1px;
  }
`;

export const ProfileButton = memo(
  React.forwardRef<HTMLButtonElement, ProfileButtonProps>(
    ({ onClick, className, 'data-testid': testId }, ref) => {
      const { profile } = useUserProfile();
      const { profilePictureUrl, hasProfilePicture } = useProfilePicture();
      const [eventProfile, setEventProfile] = useState(null);
      const [imageLoadError, setImageLoadError] = useState(false);

      // Listen for profile updates and cache the profile locally
      useEffect(() => {
        const handleProfileUpdate = (event: CustomEvent) => {
          setEventProfile(event.detail.profile);
        };

        window.addEventListener(
          'profileUpdated',
          handleProfileUpdate as EventListener
        );
        return () =>
          window.removeEventListener(
            'profileUpdated',
            handleProfileUpdate as EventListener
          );
      }, []);

      // A newer profile from the app's state (e.g. a name changed in the
      // other app, read when this one comes back to the front) wins
      useEffect(() => {
        setEventProfile(null);
      }, [profile]);

      // Reset image error state when profile picture URL changes
      useEffect(() => {
        setImageLoadError(false);
      }, [profilePictureUrl]);

      // Use event profile if available, otherwise use hook profile
      const activeProfile = eventProfile || profile;
      const activeHasProfile = activeProfile !== null;

      const getInitials = (displayName: string): string => {
        const parts = displayName.split(' ').filter(Boolean);
        if (parts.length === 0) return '';
        if (parts.length === 1) return parts[0][0].toUpperCase();
        return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
      };

      // Determine what to show in priority order: profile picture > initials > silhouette
      const renderContent = () => {
        // Try to show profile picture if available and not errored
        if (hasProfilePicture && profilePictureUrl && !imageLoadError) {
          return (
            <ProfileImage
              src={profilePictureUrl}
              alt="Profile Picture"
              onError={() => {
                // Mark that image failed to load, will fall back to initials
                setImageLoadError(true);
              }}
            />
          );
        }

        // Fall back to initials if we have a profile with display name
        if (activeHasProfile && activeProfile?.displayName) {
          return <Initials>{getInitials(activeProfile.displayName)}</Initials>;
        }

        // Final fallback to silhouette
        return (
          <SilhouetteImage
            src={assetUrl('/images/silhouette.png')}
            alt="Profile Silhouette"
          />
        );
      };

      return (
        <Button
          ref={ref}
          $hasProfile={activeHasProfile || hasProfilePicture}
          onClick={onClick}
          className={className}
          data-testid={testId}
          aria-label={activeHasProfile ? 'Edit profile' : 'Create profile'}
          title={activeHasProfile ? 'Edit profile' : 'Create profile'}
        >
          {renderContent()}

          {/* Settings gear overlay */}
          <SettingsOverlay
            $hasProfile={activeHasProfile || hasProfilePicture}
            viewBox="0 0 24 24"
            role="img"
            aria-hidden="true"
          >
            <path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z" />
          </SettingsOverlay>
        </Button>
      );
    }
  )
);
