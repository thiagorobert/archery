import { useState, useCallback, useEffect } from 'react';
import type { BowType, BowTypeSelection, End } from '../types/archery';
import { useProfileDefaults } from './useUserProfile';
import { assetUrl } from '../utils/assetUrl';

// Bow type configuration based on PRD specifications
const BOW_TYPE_CONFIGS: Record<BowType, BowTypeSelection> = {
  compound: {
    type: 'compound',
    displayName: 'Compound',
    iconPath: assetUrl('/images/bow/ic_bow_compound_black_24dp.svg'),
    isCompetitionBow: true,
  },
  recurve: {
    type: 'recurve',
    displayName: 'Recurve',
    iconPath: assetUrl('/images/bow/ic_bow_recurve_black_24dp.svg'),
    isCompetitionBow: true,
  },
  barebow: {
    type: 'barebow',
    displayName: 'Barebow',
    iconPath: assetUrl('/images/bow/ic_bow_bare_black_24dp.svg'),
    isCompetitionBow: true,
  },
  longbow: {
    type: 'longbow',
    displayName: 'Longbow',
    iconPath: assetUrl('/images/bow/ic_bow_long_black_24dp.svg'),
    isCompetitionBow: false,
  },
  horse: {
    type: 'horse',
    displayName: 'Horse',
    iconPath: assetUrl('/images/bow/ic_bow_horse_black_24dp.svg'),
    isCompetitionBow: false,
  },
  yumi: {
    type: 'yumi',
    displayName: 'Yumi',
    iconPath: assetUrl('/images/bow/ic_bow_yumi_black_24dp.svg'),
    isCompetitionBow: false,
  },
};

interface UseBowTypeReturn {
  selectedBowType: BowType;
  selectedBowTypeConfig: BowTypeSelection;
  availableBowTypes: BowTypeSelection[];
  selectBowType: (bowType: BowType) => void;
}

export function useBowType(
  currentEnd?: End | null,
  onSelect?: (bowType: BowType) => void
): UseBowTypeReturn {
  const { defaultBowType } = useProfileDefaults();

  // Initialize with profile default
  const [selectedBowType, setSelectedBowType] =
    useState<BowType>(defaultBowType);

  // When profile defaults change, update selected bow type
  useEffect(() => {
    setSelectedBowType(defaultBowType);
  }, [defaultBowType]);

  // Listen for profile update events to apply defaults immediately
  useEffect(() => {
    const handleProfileUpdate = (event: CustomEvent) => {
      const newProfile = event.detail.profile;
      setSelectedBowType(newProfile.defaultBowType);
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

  // Use bow type from current end only if arrows have been shot, otherwise use selected bow type
  const effectiveBowType: BowType =
    currentEnd?.arrows && currentEnd.arrows.length > 0 && currentEnd.bowType
      ? currentEnd.bowType
      : selectedBowType;

  const availableBowTypes = Object.values(BOW_TYPE_CONFIGS);

  const selectBowType = useCallback(
    (bowType: BowType) => {
      setSelectedBowType(bowType);
      onSelect?.(bowType);
    },
    [onSelect]
  );

  const selectedBowTypeConfig = BOW_TYPE_CONFIGS[effectiveBowType];

  return {
    selectedBowType: effectiveBowType,
    selectedBowTypeConfig,
    availableBowTypes,
    selectBowType,
  };
}
