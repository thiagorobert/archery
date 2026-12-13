/**
 * Archery domain constants shared between frontend and backend
 * Single source of truth for all archery-related constants
 */

import type { BowType, Distance, TargetSize } from '../types/archery';

/**
 * Valid bow types
 */
export const BOW_TYPES = [
  'compound',
  'recurve',
  'barebow',
  'longbow',
  'horse',
  'yumi',
] as const;

/**
 * Valid target sizes based on World Archery specifications
 */
export const TARGET_SIZES = ['40cm', '80cm', '122cm'] as const;

/**
 * Standard archery distances
 */
export const DISTANCES: Distance[] = [
  { value: 10, label: '10m' },
  { value: 18, label: '18m' },
  { value: 20, label: '20m' },
  { value: 30, label: '30m' },
  { value: 40, label: '40m' },
  { value: 50, label: '50m' },
  { value: 60, label: '60m' },
  { value: 70, label: '70m' },
  { value: 90, label: '90m' },
];

/**
 * Distance labels for validation
 */
export const DISTANCE_LABELS = DISTANCES.map((d) => d.label);

/**
 * Default values for user preferences
 */
export const DEFAULT_VALUES = {
  bowType: 'recurve' as BowType,
  targetSize: '122cm' as TargetSize,
  distance: { value: 18, label: '18m' } as Distance,
  displayName: '',
};

/**
 * Validation rules and constraints
 */
export const VALIDATION = {
  displayName: {
    minLength: 2,
    maxLength: 50,
    pattern: /^[a-zA-Z0-9\s\-']*$/,
    messages: {
      invalid:
        'Display name can only contain letters, numbers, spaces, hyphens, and apostrophes',
      tooShort: 'Display name must be at least 2 characters',
      tooLong: 'Display name must be no more than 50 characters',
    },
  },
  arrow: {
    scoreMin: 0,
    scoreMax: 10,
  },
  pagination: {
    maxLimit: 100,
    defaultLimit: 50,
    defaultPage: 1,
  },
};
