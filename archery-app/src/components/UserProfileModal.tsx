import React, { useEffect, useRef, useState, useCallback, memo } from 'react';
import styled from 'styled-components';
import type {
  BowType,
  Distance,
  TargetSize,
  BowTypeSelection,
} from '../types/archery';
import { useUserProfile } from '../hooks/useUserProfile';
import { useBowType } from '../hooks/useBowType';
import { useDistance } from '../hooks/useDistance';
import {
  useTargetSize,
  type TargetSizeSelection,
} from '../hooks/useTargetSize';
import { BowTypeIcon } from './BowTypeIcon';
import { TargetSizeIcon } from './TargetSizeIcon';
import { BowTypeModal } from './BowTypeModal';
import { DistanceModal } from './DistanceModal';
import { TargetSizeModal } from './TargetSizeModal';
import { ProfilePictureUpload } from './ProfilePictureUpload';
import { LocalDataSection } from './LocalDataSection';
import { IS_LOCAL_MODE } from '../utils/dataMode';
import { IS_DARTS, OTHER_APP } from '../sport/sport';
import { DISPLAY_NAME_MAX_LENGTH } from '../constants/userProfile';
import { assetUrl } from '../utils/assetUrl';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  triggerElementRef?: React.RefObject<HTMLElement>;
}

const ModalOverlay = styled.div<{ $isOpen: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: ${(props) => (props.$isOpen ? 'flex' : 'none')};
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 16px;
  /* Performance optimization */
  will-change: opacity;
  backface-visibility: hidden;
  /* Prevent scroll chaining */
  overscroll-behavior: contain;

  @media (max-height: 500px) {
    padding: 0;
  }

  @media (max-width: 768px) {
    align-items: flex-end;
    justify-content: stretch;
    padding: 0;
    /* Prevent pull-to-refresh on mobile */
    touch-action: none;
  }
`;

const ModalContent = styled.div`
  background: #ffffff;
  border-radius: 12px;
  box-shadow:
    0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04);
  min-width: 320px;
  max-width: 480px;
  width: 100%;
  /* Never taller than the screen (dvh: mobile browser chrome included). The
     body scrolls inside; the header and the Save/Cancel footer stay put. */
  max-height: calc(100vh - 32px);
  max-height: calc(100dvh - 32px);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  /* Performance optimization */
  will-change: transform;
  backface-visibility: hidden;
  transform: translateZ(0);

  @media (max-width: 768px) {
    border-radius: 12px 12px 0 0;
    max-height: 100vh;
    max-height: 100dvh;
    margin: 0;
    /* Allow vertical scrolling but prevent other touch gestures */
    touch-action: pan-y;
    /* Use fixed positioning on mobile to prevent keyboard issues */
    position: relative;
  }

  @media (max-height: 500px) {
    max-height: 100vh;
    max-height: 100dvh;
  }
`;

const ModalHeader = styled.div`
  flex: none;
  padding: 16px 24px 12px;
  border-bottom: 1px solid #e5e7eb;
  position: relative;

  @media (max-width: 768px), (max-height: 500px) {
    padding: 12px 20px 10px;
  }
`;

const ModalTitle = styled.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 50%;
  right: 16px;
  transform: translateY(-50%);
  width: 32px;
  height: 32px;
  border: none;
  background: none;
  color: #6b7280;
  cursor: pointer;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  font-size: 18px;

  &:hover {
    background: #f3f4f6;
    color: #374151;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.3);
  }
`;

// The form spans the scrolling body and the footer, so Save stays a submit
// button while the footer sits outside the scroll area.
const ModalForm = styled.form`
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
`;

const ModalBody = styled.div`
  padding: 16px 24px;
  overflow-y: auto;
  flex: 1 1 auto;
  min-height: 0;
  -webkit-overflow-scrolling: touch;
  /* Prevent scroll chaining on mobile */
  overscroll-behavior: contain;
  /* Improve scrolling performance */
  will-change: scroll-position;

  @media (max-width: 768px), (max-height: 500px) {
    padding: 12px 20px;
  }
`;

const FormSection = styled.div`
  margin-bottom: 16px;

  &:last-child {
    margin-bottom: 0;
  }

  @media (max-width: 768px), (max-height: 500px) {
    margin-bottom: 12px;
  }
`;

const SectionTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 10px 0;

  @media (max-width: 768px) {
    font-size: 15px;
    margin: 0 0 8px 0;
  }
`;

const FormField = styled.div`
  margin-bottom: 12px;

  &:last-child {
    margin-bottom: 0;
  }
`;

const Label = styled.label`
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 6px;
`;

const Input = styled.input<{ $hasError?: boolean }>`
  width: 100%;
  padding: 10px 14px;
  border: 2px solid ${(props) => (props.$hasError ? '#ef4444' : '#e5e7eb')};
  border-radius: 8px;
  font-size: 14px;
  color: #1f2937;
  background: #ffffff;
  transition: all 0.2s ease;
  caret-color: #3b82f6; /* Override global transparent caret */

  &:focus {
    outline: none;
    border-color: ${(props) => (props.$hasError ? '#ef4444' : '#3b82f6')};
    box-shadow: 0 0 0 3px
      ${(props) =>
        props.$hasError ? 'rgba(239, 68, 68, 0.1)' : 'rgba(59, 130, 246, 0.1)'};
  }

  &::placeholder {
    color: #9ca3af;
  }
`;

const ErrorMessage = styled.div`
  font-size: 12px;
  color: #ef4444;
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 4px;
`;

/** Local mode: the name and photo are the other app's too */
const SharedNote = styled.p`
  margin: 6px 0 0 0;
  font-size: 12px;
  color: #6b7280;
`;

const ErrorIcon = styled.span`
  width: 16px;
  height: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

// Sticky footer: outside the scrolling body, so Save/Cancel are always visible.
const ButtonGroup = styled.div`
  flex: none;
  display: flex;
  gap: 12px;
  padding: 12px 24px;
  border-top: 1px solid #e5e7eb;
  background: #ffffff;

  @media (max-width: 768px), (max-height: 500px) {
    padding: 10px 20px;
    gap: 8px;
  }
`;

const Button = styled.button<{ $variant?: 'primary' | 'secondary' }>`
  flex: 1;
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  min-height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;

  ${(props) =>
    props.$variant === 'primary'
      ? `
    background: #3b82f6;
    color: #ffffff;
    border: 2px solid #3b82f6;

    &:hover:not(:disabled) {
      background: #2563eb;
      border-color: #2563eb;
    }

    &:disabled {
      background: #ffffff;
      border-color: #d1d5db;
      cursor: not-allowed;
    }
  `
      : `
    background: #ffffff;
    color: #374151;
    border: 2px solid #e5e7eb;

    &:hover:not(:disabled) {
      background: #f3f4f6;
      border-color: #9ca3af;
    }
  `}

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }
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

const SelectorsGroup = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: center;
  padding: 12px;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 8px;

  @media (max-width: 768px) {
    padding: 12px;
    gap: 8px;
    margin-bottom: 0;
  }
`;

const SelectorLabel = styled.div`
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  text-align: center;
  margin-top: 8px;
`;

const SelectorItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

// Modal-specific selector components that update form state instead of global state
const ModalSelectorButton = styled.button`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #f9fafb;
  border: 2px solid #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
  font-weight: bold;
  font-size: 0.8rem;
  color: #374151;

  &:hover {
    background: #f3f4f6;
    border-color: #9ca3af;
    transform: translateY(-1px);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }

  &:active {
    transform: translateY(0);
  }
`;

const ModalCaretIcon = styled.div`
  position: absolute;
  bottom: 2px;
  right: 2px;
  width: 12px;
  height: 12px;
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 8px;
  color: #6b7280;
  line-height: 1;

  &::after {
    content: '▼';
    transform: scale(0.7);
  }
`;

// Modal Bow Type Selector Component
const ModalBowTypeSelector: React.FC<{
  selectedBowType: BowType;
  availableBowTypes: BowTypeSelection[];
  onSelect: (bowType: BowType) => void;
  'data-testid'?: string;
}> = ({
  selectedBowType,
  availableBowTypes,
  onSelect,
  'data-testid': testId,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const selectedConfig = availableBowTypes.find(
    (bt) => bt.type === selectedBowType
  );

  return (
    <div data-testid={testId}>
      <ModalSelectorButton
        type="button"
        onClick={() => setIsModalOpen(true)}
        aria-label={`Current bow type: ${selectedConfig?.displayName}. Click to change bow type.`}
        title={`Current: ${selectedConfig?.displayName} bow`}
        data-testid="bow-type-selector-button"
      >
        <BowTypeIcon
          iconPath={
            selectedConfig?.iconPath ||
            assetUrl('/images/bow/ic_bow_recurve_black_24dp.svg')
          }
          alt={`${selectedConfig?.displayName} bow`}
          size={28}
        />
        <span style={{ position: 'absolute', left: '-9999px' }}>
          {selectedConfig?.displayName}
        </span>
        <ModalCaretIcon aria-hidden="true" />
      </ModalSelectorButton>

      <BowTypeModal
        isOpen={isModalOpen}
        selectedBowType={selectedBowType}
        availableBowTypes={availableBowTypes}
        onSelect={onSelect}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

// Modal Distance Selector Component
const ModalDistanceSelector: React.FC<{
  selectedDistance: Distance;
  availableDistances: Distance[];
  onSelect: (distance: Distance) => void;
  'data-testid'?: string;
}> = ({
  selectedDistance,
  availableDistances,
  onSelect,
  'data-testid': testId,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Safety check for selectedDistance
  const displayLabel = selectedDistance?.label || 'Select Distance';

  return (
    <div data-testid={testId}>
      <ModalSelectorButton
        type="button"
        onClick={() => setIsModalOpen(true)}
        aria-label={`Current distance: ${displayLabel}. Click to change distance.`}
        title={`Current: ${displayLabel}`}
        data-testid="distance-selector-button"
      >
        {displayLabel}
        {/* Hidden text for test compatibility */}
        <span style={{ position: 'absolute', left: '-9999px' }}>
          {displayLabel}
        </span>
        <ModalCaretIcon aria-hidden="true" />
      </ModalSelectorButton>

      <DistanceModal
        isOpen={isModalOpen}
        selectedDistance={selectedDistance}
        availableDistances={availableDistances}
        onSelect={onSelect}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

// Modal Target Size Selector Component
const ModalTargetSizeSelector: React.FC<{
  selectedTargetSize: TargetSize;
  availableTargetSizes: TargetSizeSelection[];
  onSelect: (targetSize: TargetSize) => void;
  'data-testid'?: string;
}> = ({
  selectedTargetSize,
  availableTargetSizes,
  onSelect,
  'data-testid': testId,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const selectedConfig = availableTargetSizes.find(
    (ts) => ts.size === selectedTargetSize
  );

  return (
    <div data-testid={testId}>
      <ModalSelectorButton
        type="button"
        onClick={() => setIsModalOpen(true)}
        aria-label={`Current target size: ${selectedConfig?.displayName}. Click to change target size.`}
        title={`Current: ${selectedConfig?.displayName} target`}
        data-testid="target-size-selector-button"
      >
        <TargetSizeIcon size={selectedTargetSize} iconSize={28} />
        <span style={{ position: 'absolute', left: '-9999px' }}>
          {selectedConfig?.displayName}
        </span>
        <ModalCaretIcon aria-hidden="true" />
      </ModalSelectorButton>

      <TargetSizeModal
        isOpen={isModalOpen}
        selectedTargetSize={selectedTargetSize}
        availableTargetSizes={availableTargetSizes}
        onSelect={onSelect}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export const UserProfileModal: React.FC<UserProfileModalProps> = memo(
  ({ isOpen, onClose, triggerElementRef }) => {
    const modalRef = useRef<HTMLDivElement>(null);
    const firstInputRef = useRef<HTMLInputElement>(null);
    const lastFocusableRef = useRef<HTMLButtonElement>(null);
    const closeButtonRef = useRef<HTMLButtonElement>(null);

    const { profile, saveProfile, validationErrors, validateDisplayName } =
      useUserProfile();
    const { availableBowTypes, selectedBowType } = useBowType();
    const { availableDistances, selectedDistance } = useDistance();
    const { availableTargetSizes, selectedTargetSize } = useTargetSize();

    // Note: Dropdown options removed since we now use the main UI selector components

    const [formData, setFormData] = useState({
      displayName: '',
      defaultBowType: selectedBowType,
      defaultDistance: selectedDistance,
      defaultTargetSize: selectedTargetSize,
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isDirty, setIsDirty] = useState(false);
    const [localDisplayNameError, setLocalDisplayNameError] = useState<
      string | null
    >(null);

    // Initialize form data when profile loads or modal opens
    // Use current selections from main UI as starting point
    useEffect(() => {
      if (isOpen) {
        // Use requestAnimationFrame to avoid blocking the UI thread
        requestAnimationFrame(() => {
          setFormData({
            displayName: profile?.displayName || '',
            defaultBowType: selectedBowType,
            defaultDistance: selectedDistance ||
              availableDistances[0] || { value: 18, label: '18m' },
            defaultTargetSize: selectedTargetSize,
          });
          setIsDirty(false);
          setLocalDisplayNameError(null);
        });
      }
    }, [
      isOpen,
      profile,
      selectedBowType,
      selectedDistance,
      selectedTargetSize,
      availableDistances,
    ]);

    // Real-time validation for display name - debounced for performance
    useEffect(() => {
      if (formData.displayName.length > DISPLAY_NAME_MAX_LENGTH) {
        setLocalDisplayNameError(
          `Display name must be no more than ${DISPLAY_NAME_MAX_LENGTH} characters`
        );
      } else {
        const error = validateDisplayName(formData.displayName);
        setLocalDisplayNameError(error);
      }
    }, [formData.displayName, validateDisplayName]);

    // Handle focus return when modal closes (not when the screen first
    // shows it closed: that would focus the profile button on load)
    const wasOpen = useRef(false);
    useEffect(() => {
      if (isOpen) {
        wasOpen.current = true;
      } else if (wasOpen.current && triggerElementRef?.current) {
        wasOpen.current = false;
        // Return focus to the element that opened the modal
        triggerElementRef.current.focus();
      }
    }, [isOpen, triggerElementRef]);

    // Prevent body scroll when modal is open (mobile fix)
    useEffect(() => {
      if (!isOpen) return;

      // Store original body styles
      const originalStyle = {
        overflow: document.body.style.overflow,
        position: document.body.style.position,
        width: document.body.style.width,
      };

      // Lock body scroll
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';

      return () => {
        // Restore original body styles
        document.body.style.overflow = originalStyle.overflow;
        document.body.style.position = originalStyle.position;
        document.body.style.width = originalStyle.width;
      };
    }, [isOpen]);

    // Handle scroll within modal body - blur focused input to prevent detachment on mobile
    useEffect(() => {
      if (!isOpen) return;

      const modalBody = modalRef.current?.querySelector('[data-modal-body]');
      if (!modalBody) return;

      let scrollTimeout: NodeJS.Timeout;

      const handleScroll = () => {
        // Blur any focused input when scrolling starts
        if (document.activeElement instanceof HTMLElement) {
          const tagName = document.activeElement.tagName.toLowerCase();
          if (tagName === 'input' || tagName === 'textarea') {
            // Clear any pending timeout
            clearTimeout(scrollTimeout);

            // Debounce the blur to avoid excessive operations
            scrollTimeout = setTimeout(() => {
              (document.activeElement as HTMLElement).blur();
            }, 100);
          }
        }
      };

      modalBody.addEventListener('scroll', handleScroll, { passive: true });

      return () => {
        modalBody.removeEventListener('scroll', handleScroll);
        clearTimeout(scrollTimeout);
      };
    }, [isOpen]);

    // Handle ESC key and focus trapping
    useEffect(() => {
      if (!isOpen) return;

      const handleGlobalKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          onClose();
          return;
        }

        // Focus trapping
        if (e.key === 'Tab') {
          const focusableElements = modalRef.current?.querySelectorAll(
            'input, select, button:not([disabled]), a[href], [tabindex="0"]'
          );

          if (focusableElements && focusableElements.length > 0) {
            const firstElement = focusableElements[0] as HTMLElement;
            const lastElement = focusableElements[
              focusableElements.length - 1
            ] as HTMLElement;

            if (e.shiftKey && document.activeElement === firstElement) {
              e.preventDefault();
              lastElement.focus();
            } else if (!e.shiftKey && document.activeElement === lastElement) {
              e.preventDefault();
              firstElement.focus();
            }
          }
        }
      };

      const handleOutsideClick = (e: MouseEvent) => {
        if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
          onClose();
        }
      };

      document.addEventListener('keydown', handleGlobalKeyDown);
      document.addEventListener('mousedown', handleOutsideClick);

      return () => {
        document.removeEventListener('keydown', handleGlobalKeyDown);
        document.removeEventListener('mousedown', handleOutsideClick);
      };
    }, [isOpen, onClose]);

    // Focus management - focus close button instead of input to prevent keyboard flash on mobile
    // Focusing a button satisfies Firefox's modal focus requirements without triggering keyboard
    useEffect(() => {
      if (isOpen && closeButtonRef.current) {
        // Small delay to ensure modal is fully rendered
        requestAnimationFrame(() => {
          closeButtonRef.current?.focus();
        });
      }
    }, [isOpen]);

    const handleInputChange = useCallback(
      (
        field: keyof typeof formData,
        value: string | BowType | Distance | TargetSize
      ) => {
        setFormData((prev) => {
          const newData = { ...prev, [field]: value };
          setIsDirty(true);
          return newData;
        });
      },
      []
    );

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setIsSubmitting(true);

      try {
        // Use form data which contains the modal selections
        const success = await saveProfile(formData);
        if (success) {
          setIsDirty(false);
          // Close immediately after successful save
          onClose();
          // Dispatch success event for main UI toast
          window.dispatchEvent(
            new CustomEvent('profileSaveSuccess', {
              detail: { message: 'Profile updated successfully' },
            })
          );
        }
      } finally {
        setIsSubmitting(false);
      }
    };

    const handleCancel = () => {
      onClose();
    };

    const displayNameError =
      localDisplayNameError || validationErrors.displayName;
    const displayNameLength = formData.displayName.length;
    const isOverLimit = displayNameLength > DISPLAY_NAME_MAX_LENGTH;
    const canSave = isDirty && !isSubmitting && !isOverLimit;

    // Early return for performance - don't render anything if modal is closed
    if (!isOpen) return null;

    return (
      <ModalOverlay
        $isOpen={isOpen}
        role="dialog"
        aria-modal="true"
        aria-labelledby="profile-modal-title"
      >
        <ModalContent ref={modalRef} data-testid="profile-modal">
          <ModalHeader>
            <ModalTitle id="profile-modal-title">Edit Profile</ModalTitle>
            <CloseButton
              ref={closeButtonRef}
              onClick={onClose}
              aria-label="Close profile editor"
              title="Close"
            >
              ×
            </CloseButton>
          </ModalHeader>

          <ModalForm onSubmit={handleSubmit}>
            <ModalBody data-modal-body>
              <FormSection>
                <ProfilePictureUpload />
              </FormSection>

              <FormSection>
                <FormField>
                  <Label htmlFor="displayName">Name</Label>
                  <Input
                    ref={firstInputRef}
                    id="displayName"
                    type="text"
                    value={formData.displayName}
                    onChange={(e) =>
                      handleInputChange('displayName', e.target.value)
                    }
                    placeholder="Enter your name"
                    maxLength={DISPLAY_NAME_MAX_LENGTH + 10} // Allow typing beyond limit to show error
                    $hasError={!!displayNameError}
                    aria-describedby={
                      displayNameError ? 'displayName-error' : undefined
                    }
                  />

                  {displayNameError && (
                    <ErrorMessage id="displayName-error" role="alert">
                      <ErrorIcon>⚠</ErrorIcon>
                      {displayNameError}
                    </ErrorMessage>
                  )}
                  {IS_LOCAL_MODE && (
                    <SharedNote data-testid="profile-shared-note">
                      Your name and photo are shared with {OTHER_APP} on this
                      device.
                    </SharedNote>
                  )}
                </FormField>
              </FormSection>

              {/* Archery's defaults. Darts has none to set: it opens on
                  free practice, and its game picker on the game in play */}
              {!IS_DARTS && (
                <FormSection>
                  <SectionTitle>Archery Preferences</SectionTitle>

                  <SelectorsGroup>
                    <SelectorItem>
                      <ModalBowTypeSelector
                        selectedBowType={formData.defaultBowType}
                        availableBowTypes={availableBowTypes}
                        onSelect={(bowType) =>
                          handleInputChange('defaultBowType', bowType)
                        }
                        data-testid="profile-bow-type-selector"
                      />
                      <SelectorLabel>Bow Type</SelectorLabel>
                    </SelectorItem>

                    <SelectorItem>
                      <ModalDistanceSelector
                        selectedDistance={formData.defaultDistance}
                        availableDistances={availableDistances}
                        onSelect={(distance) =>
                          handleInputChange('defaultDistance', distance)
                        }
                        data-testid="profile-distance-selector"
                      />
                      <SelectorLabel>Distance</SelectorLabel>
                    </SelectorItem>

                    <SelectorItem>
                      <ModalTargetSizeSelector
                        selectedTargetSize={formData.defaultTargetSize}
                        availableTargetSizes={availableTargetSizes}
                        onSelect={(targetSize) =>
                          handleInputChange('defaultTargetSize', targetSize)
                        }
                        data-testid="profile-target-size-selector"
                      />
                      <SelectorLabel>Target Size</SelectorLabel>
                    </SelectorItem>
                  </SelectorsGroup>
                </FormSection>
              )}

              {IS_LOCAL_MODE && <LocalDataSection />}
            </ModalBody>

            <ButtonGroup data-testid="profile-modal-footer">
              <Button
                ref={lastFocusableRef}
                type="submit"
                $variant="primary"
                disabled={!canSave}
                aria-label="Save"
                title="Save"
              >
                {isSubmitting ? (
                  <LoadingSpinner />
                ) : (
                  <span style={{ color: '#10b981' }}>✓</span>
                )}
              </Button>

              <Button
                type="button"
                $variant="secondary"
                onClick={handleCancel}
                disabled={isSubmitting}
                aria-label="Cancel"
                title="Cancel"
              >
                <span style={{ color: '#ef4444' }}>✕</span>
                <span style={{ position: 'absolute', left: '-9999px' }}>
                  Cancel
                </span>
              </Button>
            </ButtonGroup>
          </ModalForm>
        </ModalContent>
      </ModalOverlay>
    );
  }
);
