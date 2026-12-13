// Archery domain types - consolidated from shared types
// Frontend-specific types remain here, domain types come from shared/

// Re-export shared types
export type {
  TargetSize,
  BowType,
  Distance,
  ArrowHit,
  End,
  Session,
  UserProfile,
} from '@shared/types/archery';

// Frontend-specific types for UI rendering

/**
 * Target dimensions and ring specifications for rendering
 */
export interface TargetDimensions {
  size: TargetSize;
  totalDiameter: number; // in cm
  rings: {
    ring: number;
    innerRadius: number; // in cm from center
    outerRadius: number; // in cm from center
    color: string;
    score: number;
  }[];
  xRingRadius: number; // in cm from center
}

/**
 * Bow type selection with display information for UI
 */
export interface BowTypeSelection {
  type: BowType;
  displayName: string;
  iconPath: string;
  isCompetitionBow: boolean; // Differentiates competition vs traditional
}

/**
 * End type for session categorization
 */
export type EndType = 'indoor' | 'outdoor';

/**
 * Score calculation result
 */
export interface ScoreCalculationResult {
  score: number;
  isX: boolean;
  ringHit: number;
}

// Import types for type checking
import type { TargetSize, BowType } from '@shared/types/archery';
