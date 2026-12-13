import type { UserProfile, BowType } from '../types/archery';
import { DISTANCES } from './distances';
import { DEFAULT_VALUES, VALIDATION } from '@shared/constants/archery';

// Default values from shared constants
const DEFAULT_BOW_TYPE: BowType = DEFAULT_VALUES.bowType;
const DEFAULT_DISTANCE =
  DISTANCES.find((d) => d.label === '18m') || DISTANCES[1]; // 18m
const DEFAULT_TARGET_SIZE = DEFAULT_VALUES.targetSize;

// Default user profile values
export const DEFAULT_USER_PROFILE: Omit<
  UserProfile,
  'createdAt' | 'updatedAt'
> = {
  displayName: DEFAULT_VALUES.displayName,
  defaultBowType: DEFAULT_BOW_TYPE,
  defaultDistance: DEFAULT_DISTANCE,
  defaultTargetSize: DEFAULT_TARGET_SIZE,
};

// Re-export validation constants from shared
export const DISPLAY_NAME_MIN_LENGTH = VALIDATION.displayName.minLength;
export const DISPLAY_NAME_MAX_LENGTH = VALIDATION.displayName.maxLength;
export const DISPLAY_NAME_PATTERN = VALIDATION.displayName.pattern;

// Validation messages
export const VALIDATION_MESSAGES = {
  displayName: VALIDATION.displayName.messages,
} as const;
