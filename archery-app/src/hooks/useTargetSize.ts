import { useState, useCallback, useEffect } from 'react';
import type { TargetSize, End } from '../types/archery';
import { TARGET_SPECIFICATIONS } from '../constants/targets';
import { useProfileDefaults } from './useUserProfile';

// Target size configuration based on TARGET_SPECIFICATIONS
const TARGET_SIZE_CONFIGS = {
  '40cm': {
    size: '40cm' as TargetSize,
    displayName: '40cm',
    description: 'Indoor target (small)',
    diameter: TARGET_SPECIFICATIONS['40cm'].totalDiameter,
  },
  '80cm': {
    size: '80cm' as TargetSize,
    displayName: '80cm',
    description: 'Indoor target (large)',
    diameter: TARGET_SPECIFICATIONS['80cm'].totalDiameter,
  },
  '122cm': {
    size: '122cm' as TargetSize,
    displayName: '122cm',
    description: 'Outdoor target',
    diameter: TARGET_SPECIFICATIONS['122cm'].totalDiameter,
  },
};

export type TargetSizeSelection =
  (typeof TARGET_SIZE_CONFIGS)[keyof typeof TARGET_SIZE_CONFIGS];

interface UseTargetSizeReturn {
  selectedTargetSize: TargetSize;
  selectedTargetConfig: TargetSizeSelection;
  availableTargetSizes: TargetSizeSelection[];
  selectTargetSize: (targetSize: TargetSize) => void;
}

export function useTargetSize(
  currentEnd?: End | null,
  onSelect?: (targetSize: TargetSize) => void
): UseTargetSizeReturn {
  const { defaultTargetSize } = useProfileDefaults();

  // Initialize with profile default
  const [selectedTargetSize, setSelectedTargetSize] =
    useState<TargetSize>(defaultTargetSize);

  // When profile defaults change, update selected target size
  useEffect(() => {
    setSelectedTargetSize(defaultTargetSize);
  }, [defaultTargetSize]);

  // Listen for profile update events to apply defaults immediately
  useEffect(() => {
    const handleProfileUpdate = (event: CustomEvent) => {
      const newProfile = event.detail.profile;
      setSelectedTargetSize(newProfile.defaultTargetSize);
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

  // An active end is authoritative for both the selector and the target.
  const effectiveTargetSize = currentEnd?.targetSize ?? selectedTargetSize;

  const availableTargetSizes = Object.values(TARGET_SIZE_CONFIGS);

  const selectTargetSize = useCallback(
    (targetSize: TargetSize) => {
      setSelectedTargetSize(targetSize);
      onSelect?.(targetSize);
    },
    [onSelect]
  );

  const selectedTargetConfig = TARGET_SIZE_CONFIGS[effectiveTargetSize];

  return {
    selectedTargetSize: effectiveTargetSize,
    selectedTargetConfig,
    availableTargetSizes,
    selectTargetSize,
  };
}
