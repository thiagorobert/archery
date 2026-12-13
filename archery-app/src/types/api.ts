// API types - consolidated from shared types

// Re-export shared archery types
export type {
  UserProfile,
  Session,
  End,
  ArrowHit,
  BowType,
  TargetSize,
  Distance,
} from './archery';

// Re-export shared API types
export type {
  ApiResponse,
  PaginatedResponse,
  PaginationInfo,
  CreateUserProfileRequest,
  CreateSessionRequest,
  UpdateSessionRequest,
  CreateEndRequest,
  UpdateEndRequest,
  CreateArrowRequest,
} from '@shared/types/api';

// Admin-specific types (frontend-only)
export interface AdminDashboardData {
  statistics: {
    totalUsers: number;
    totalSessions: number;
    totalArrows: number;
    totalEnds: number;
    totalProfilePictures: number;
    totalEndPictures: number;
    activeSessions: number;
  };
  performance: {
    avgSessionDuration: number;
    avgArrowsPerSession: number;
  };
  recentActivity: {
    users: Array<{
      id: string;
      created_at: string;
    }>;
    sessions: Array<{
      id: string;
      user_id: string;
      start_time: number;
      is_complete: boolean;
    }>;
  };
  system: {
    status: string;
    timestamp: string;
    environment: string;
  };
}

export interface AdminUser {
  id: string;
  session_token: string;
  created_at: string;
  last_activity: string;
  display_name?: string;
  session_count: number;
  // Profile fields
  default_bow_type?: string;
  default_distance_value?: number;
  default_distance_label?: string;
  default_target_size?: string;
  // IP tracking fields
  created_from_ip?: string | null;
  last_seen_ip?: string | null;
  // Additional timestamp
  updated_at?: string;
}

export interface AdminSession {
  id: string;
  user_id: string;
  user_name?: string;
  start_time: number;
  end_time?: number;
  total_score: number;
  arrow_count: number;
  x_count?: number;
  ten_count?: number;
  average: number;
  is_complete: boolean;
  target_size?: string;
  distance_label?: string;
  distance_value?: number;
  bow_type?: string;
}

export interface AdminArrow {
  id: string;
  x_coord: number;
  y_coord: number;
  score: number;
  is_x_ring: boolean;
  is_miss: boolean;
  hit_timestamp: number;
  session_id: string;
  end_number: number;
  target_size: string;
  user_name?: string;
}

export interface AdminEnd {
  id: string;
  session_id: string;
  end_number: number;
  end_total: number;
  num_arrows: number;
  target_size: string;
  distance_value: number;
  distance_label: string;
  bow_type: string;
  created_at: string;
  user_name?: string;
}

export interface AdminProfilePicture {
  id: string;
  user_id: string;
  mime_type: string;
  file_size: number;
  width: number;
  height: number;
  created_at: string;
  updated_at: string;
  user_name?: string;
}

export interface AdminEndPicture {
  id: string;
  end_id: string;
  mime_type: string;
  file_size: number;
  width: number;
  height: number;
  created_at: string;
  updated_at: string;
}

export interface AdminAuditLog {
  id: string;
  admin_user_id: string;
  action_type: string;
  affected_table?: string;
  affected_record_id?: string;
  ip_address?: string;
  user_agent?: string;
  details?: string;
  created_at: string;
}
