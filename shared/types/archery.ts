/**
 * Core archery domain types shared between frontend and backend
 * Single source of truth for all archery-related types
 */

/**
 * Valid target sizes based on World Archery specifications
 */
export type TargetSize = '40cm' | '80cm' | '122cm';

/**
 * Valid bow types
 */
export type BowType =
  | 'compound'
  | 'recurve'
  | 'barebow'
  | 'longbow'
  | 'horse'
  | 'yumi';

/**
 * Distance with both numeric value and display label
 */
export interface Distance {
  value: number;
  label: string;
}

/**
 * Arrow hit on target with score and position
 */
export interface ArrowHit {
  id: string;
  x: number; // coordinate relative to target center (in cm)
  y: number; // coordinate relative to target center (in cm)
  score: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
  isX: boolean; // true if X-ring hit
  isMiss: boolean; // true if outside target (score = 0)
  timestamp: number;
}

/**
 * End (set of arrows)
 */
export interface End {
  id: string;
  endNumber: number;
  arrows: ArrowHit[];
  numArrows: number;
  endTotal: number;
  bowType?: BowType; // Bow type for this specific end
  distance?: Distance; // Distance for this specific end
  targetSize?: TargetSize; // Target size for this specific end
}

/**
 * Practice session
 */
export interface Session {
  id: string;
  startTime: number;
  endTime?: number;
  ends: End[];
  totalScore: number;
  arrowCount: number;
  xCount: number;
  tenCount: number;
  average: number;
  isComplete: boolean;
  /** Round preset the session shoots (shared/constants/rounds.ts), if any */
  roundId?: string | null;
}

/**
 * User profile with preferences
 */
export interface UserProfile {
  displayName: string;
  defaultBowType: BowType;
  defaultDistance: Distance;
  defaultTargetSize: TargetSize;
  createdAt: number;
  updatedAt: number;
}
