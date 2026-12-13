/**
 * API request/response types shared between frontend and backend
 * Ensures type safety across the API boundary
 */

import type { BowType, Distance, TargetSize } from './archery';

/**
 * Generic API response wrapper
 */
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

/**
 * Pagination metadata
 */
export interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

/**
 * Paginated API response
 */
export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination?: PaginationInfo;
}

/**
 * Request to create or update user profile
 */
export interface CreateUserProfileRequest {
  displayName: string;
  defaultBowType: BowType;
  defaultDistance: Distance;
  defaultTargetSize: TargetSize;
}

/**
 * Request to create a new session
 * Sessions are now simplified - configuration handled at End level
 */
export type CreateSessionRequest = Record<string, never>;

/**
 * Request to update an existing session
 */
export interface UpdateSessionRequest {
  endTime?: number;
  isComplete?: boolean;
}

/**
 * Request to create a new end
 */
export interface CreateEndRequest {
  numArrows?: number;
  targetSize?: TargetSize;
  distance?: string; // Distance label (e.g., "18m")
  bowType?: BowType;
}

/**
 * Request to update an existing end
 */
export interface UpdateEndRequest {
  targetSize?: TargetSize;
  distance?: string; // Distance label (e.g., "18m")
  bowType?: BowType;
}

/**
 * Request to create a new arrow hit
 */
export interface CreateArrowRequest {
  x: number;
  y: number;
  score: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
  isX: boolean;
  isMiss: boolean;
  timestamp: number;
  /**
   * Face the arrow was shot (and scored) on. The server scores the arrow on
   * it; without it (older clients) the end's face is used.
   */
  targetSize?: TargetSize;
}

/**
 * Request to initialize a new session with optional preferences
 */
export interface InitSessionRequest {
  targetSize?: TargetSize;
  bowType?: BowType;
  distance?: Distance;
  /** Round preset (shared/constants/rounds.ts) */
  roundId?: string | null;
}

/**
 * Response from session initialization
 */
export interface InitSessionResponse {
  session: {
    id: string;
    startTime: number;
    endTime?: number;
    totalScore: number;
    arrowCount: number;
    xCount: number;
    tenCount: number;
    average: number;
    isComplete: boolean;
    roundId?: string | null;
  };
  initialEnd: {
    id: string;
    endNumber: number;
    endTotal: number;
    numArrows: number;
    targetSize?: TargetSize;
    distance?: string;
    bowType?: BowType;
  };
  user: {
    id: string;
    displayName?: string;
    defaultBowType: BowType;
    defaultDistance: Distance;
    defaultTargetSize: TargetSize;
  };
}
