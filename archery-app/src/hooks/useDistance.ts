import { useState, useCallback, useEffect } from 'react';
import type { Distance, End } from '../types/archery';
import { DISTANCES } from '../constants/distances';
import { useProfileDefaults } from './useUserProfile';

interface UseDistanceReturn {
  selectedDistance: Distance;
  availableDistances: Distance[];
  selectDistance: (distance: Distance) => void;
}

export function useDistance(
  currentEnd?: End | null,
  onSelect?: (distance: Distance) => void,
  /** A distance that wins over the selection (a round's) */
  fixedDistance?: Distance
): UseDistanceReturn {
  const { defaultDistance } = useProfileDefaults();

  // Initialize with profile default
  const [selectedDistance, setSelectedDistance] =
    useState<Distance>(defaultDistance);

  // When profile defaults change, update selected distance
  useEffect(() => {
    setSelectedDistance(defaultDistance);
  }, [defaultDistance]);

  // Listen for profile update events to apply defaults immediately
  useEffect(() => {
    const handleProfileUpdate = (event: CustomEvent) => {
      const newProfile = event.detail.profile;
      setSelectedDistance(newProfile.defaultDistance);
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

  // Use distance from current end only if arrows have been shot, otherwise use selected distance
  const effectiveDistance: Distance =
    currentEnd?.arrows && currentEnd.arrows.length > 0 && currentEnd.distance
      ? currentEnd.distance
      : (fixedDistance ?? selectedDistance);

  const availableDistances = DISTANCES;

  const selectDistance = useCallback(
    (distance: Distance) => {
      setSelectedDistance(distance);
      onSelect?.(distance);
    },
    [onSelect]
  );

  return {
    selectedDistance: effectiveDistance,
    availableDistances,
    selectDistance,
  };
}
