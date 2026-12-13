// API client for communicating with the backend
import type {
  UserProfile,
  Session,
  End,
  ArrowHit,
  CreateUserProfileRequest,
  CreateSessionRequest,
  UpdateSessionRequest,
  CreateEndRequest,
  UpdateEndRequest,
  CreateArrowRequest,
  ApiResponse,
  PaginatedResponse,
  PaginationInfo,
  AdminDashboardData,
  AdminUser,
  AdminSession,
  AdminArrow,
  AdminEnd,
  AdminProfilePicture,
  AdminEndPicture,
  AdminAuditLog,
  TargetSize,
  BowType,
  Distance,
} from '../types/api';
import type { MetricsResult } from '@shared/utils/metricsCalculations';
import type {
  SessionDetail,
  SessionSummary,
} from '@shared/utils/sessionHistory';
import type { PersonalBests } from '@shared/utils/personalBests';
import { sessionTokenStorage, adminTokenStorage } from './storage';
import { getDeviceId } from './deviceId';
import { fetchWithTimeout } from './fetchWithTimeout';
import { ApiRequestError } from './apiError';
import { IS_LOCAL_MODE } from './dataMode';
import * as localApi from '../localMode/localApi';

export const API_BASE_URL = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL}/api`
  : '/api'; // For production, assume same origin

// Timeout configurations for different types of API calls
const API_TIMEOUT = 5000; // 5 seconds for normal API calls
const ADMIN_API_TIMEOUT = 10000; // 10 seconds for admin operations (can be slower)

// Session token management with persistent storage (IndexedDB)
let sessionTokenCache: string | null = null;
let sessionTokenInitialized = false;

// Rate limiting and error tracking
// TODO: check this, we probably don't want to keep it
const ERROR_COUNTS: { [endpoint: string]: number } = {};
const ERROR_RESET_TIME = 60000; // Reset error counts after 1 minute
const MAX_RETRIES = 300; // Maximum retries per endpoint per time window

// Track when errors occurred to implement backoff
const ERROR_TIMESTAMPS: { [endpoint: string]: number[] } = {};

/**
 * Initialize session token from persistent storage
 * This is called once at app startup
 */
async function initializeSessionToken(): Promise<void> {
  if (sessionTokenInitialized) return;

  try {
    sessionTokenCache = await sessionTokenStorage.get();
    sessionTokenInitialized = true;
  } catch (error) {
    console.error('Failed to initialize session token from storage:', error);
    sessionTokenInitialized = true; // Mark as initialized even if failed
  }
}

/**
 * Get session token from persistent storage (with cache)
 * @returns Promise<string | null> - Session token or null
 */
export async function getSessionToken(): Promise<string | null> {
  // Local mode has no server session; a constant token keeps the token-gated
  // code paths (profile loading, authenticated images) working
  if (IS_LOCAL_MODE) return localApi.LOCAL_SESSION_TOKEN;

  // Ensure token is initialized from storage
  if (!sessionTokenInitialized) {
    await initializeSessionToken();
  }

  return sessionTokenCache;
}

/**
 * Store session token in persistent storage and sessionStorage (for test compatibility)
 */
async function setSessionToken(token: string): Promise<void> {
  console.log('[setSessionToken] Storing token:', {
    tokenPreview: token.substring(0, 20) + '...',
    tokenLength: token.length,
  });

  try {
    sessionTokenCache = token;
    // Write to sessionStorage first for immediate test availability
    sessionStorage.setItem('sessionToken', token);
    console.log('[setSessionToken] Token stored in sessionStorage');

    // Then persist to IndexedDB
    await sessionTokenStorage.set(token);
    console.log('[setSessionToken] Token stored in IndexedDB');
  } catch (error) {
    console.error('Failed to store session token:', error);
    // Ensure sessionStorage fallback is set even if IndexedDB fails
    sessionStorage.setItem('sessionToken', token);
  }
}

/**
 * Clear session token from persistent storage
 */
export async function clearSessionToken(): Promise<void> {
  try {
    sessionTokenCache = null;
    await sessionTokenStorage.remove();
    // Also clear sessionStorage fallback
    sessionStorage.removeItem('sessionToken');

    // Clear cached blob URLs to prevent memory leaks
    const { clearBlobUrlCache } = await import('./imageCache');
    clearBlobUrlCache();
  } catch (error) {
    console.error('Failed to clear session token:', error);
    sessionStorage.removeItem('sessionToken');
  }
}

// Check if we should skip API request due to recent failures
function shouldSkipRequest(endpoint: string): boolean {
  const now = Date.now();
  const timestamps = ERROR_TIMESTAMPS[endpoint] || [];

  // Remove old timestamps (older than reset time)
  const recentTimestamps = timestamps.filter((t) => now - t < ERROR_RESET_TIME);
  ERROR_TIMESTAMPS[endpoint] = recentTimestamps;

  // Skip if we've had too many recent failures
  return recentTimestamps.length >= MAX_RETRIES;
}

// Record API failure
function recordFailure(endpoint: string): void {
  const now = Date.now();

  if (!ERROR_TIMESTAMPS[endpoint]) {
    ERROR_TIMESTAMPS[endpoint] = [];
  }

  ERROR_TIMESTAMPS[endpoint].push(now);
  ERROR_COUNTS[endpoint] = (ERROR_COUNTS[endpoint] || 0) + 1;

  // Clean up old timestamps
  ERROR_TIMESTAMPS[endpoint] = ERROR_TIMESTAMPS[endpoint].filter(
    (t) => now - t < ERROR_RESET_TIME
  );
}

export { ApiRequestError };

/**
 * Credentials for a backend request: the session token if there is one.
 * Without one, the device ID, so concurrent first-load requests bind to one
 * user. The device ID is only sent when needed: it can reclaim a just-created
 * user.
 */
async function getAuthHeaders(): Promise<Record<string, string>> {
  const token = await getSessionToken();
  return token
    ? { 'X-Session-Token': token }
    : { 'X-Device-Id': getDeviceId() };
}

/**
 * Store the session token the backend issued in a response, if it is new.
 */
async function storeIssuedSessionToken(response: Response): Promise<void> {
  const newToken = response.headers.get('X-Session-Token');
  if (newToken && newToken !== sessionTokenCache) {
    await setSessionToken(newToken);
  }
}

// Generic API request function
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  // Check if we should skip this request due to recent failures
  if (shouldSkipRequest(endpoint)) {
    const error = new Error(
      `Too many recent failures for ${endpoint}, skipping request`
    );
    console.warn(`API rate limited: ${endpoint}`);
    throw error;
  }

  const url = `${API_BASE_URL}${endpoint}`;

  const headers: Record<string, string> = {
    ...(options.headers as Record<string, string>),
  };

  // Only add Content-Type for requests with a body
  if (options.body) {
    headers['Content-Type'] = 'application/json';
  }

  Object.assign(headers, await getAuthHeaders());

  try {
    const response = await fetchWithTimeout(
      url,
      {
        ...options,
        headers,
      },
      API_TIMEOUT
    );

    // Check for new session token in response headers
    const newToken = response.headers.get('X-Session-Token');
    console.log('[apiRequest] Response headers:', {
      endpoint,
      hasToken: !!newToken,
      tokenPreview: newToken ? newToken.substring(0, 20) + '...' : 'none',
      isSameAsCache: newToken === sessionTokenCache,
      currentCachePreview: sessionTokenCache
        ? sessionTokenCache.substring(0, 20) + '...'
        : 'none',
    });

    await storeIssuedSessionToken(response);

    const data = await response.json();

    if (!response.ok) {
      // Handle session expiry/invalidity - clear token so app can bootstrap fresh
      if (response.status === 401 && data.code === 'SESSION_NOT_FOUND') {
        console.warn(
          '[apiRequest] Session not found in database, clearing token'
        );
        await clearSessionToken();
      }

      throw new ApiRequestError(
        data.error || `HTTP ${response.status}`,
        response.status
      );
    }

    return data;
  } catch (error) {
    // Record the failure for rate limiting
    recordFailure(endpoint);

    // Reduce log noise for rate-limited requests
    if (error instanceof Error && error.message.includes('skipping request')) {
      // Don't log rate-limited requests as errors
      throw error;
    }

    console.error('API request failed:', error);
    throw error;
  }
}

/**
 * @public this prevents knip from reporting an error for the unused export
 */
// Profile API (currently unsued)
const remoteProfileApi = {
  async getProfile(): Promise<UserProfile | null> {
    const response = await apiRequest<UserProfile | null>('/user/profile');
    return response.data || null;
  },

  async createOrUpdateProfile(
    profile: CreateUserProfileRequest
  ): Promise<UserProfile> {
    const response = await apiRequest<UserProfile>('/user/profile', {
      method: 'POST',
      body: JSON.stringify(profile),
    });
    return response.data!;
  },

  async deleteProfile(): Promise<void> {
    await apiRequest('/user/profile', {
      method: 'DELETE',
    });
  },

  // Profile Picture API
  async uploadProfilePicture(file: File): Promise<{
    id: string;
    mimeType: string;
    fileSize: number;
    width: number;
    height: number;
    url: string;
  }> {
    const formData = new FormData();
    formData.append('profilePicture', file);

    const url = `${API_BASE_URL}/user/profile/picture`;
    const headers = await getAuthHeaders();

    const response = await fetchWithTimeout(
      url,
      {
        method: 'POST',
        headers,
        body: formData,
      },
      API_TIMEOUT
    );

    await storeIssuedSessionToken(response);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || `HTTP ${response.status}`);
    }

    return data.data;
  },

  async getProfilePictureUrl(): Promise<string | null> {
    try {
      // Check if profile picture exists first
      const metadata = await this.getProfilePictureMetadata();
      if (!metadata) {
        return null;
      }

      const token = await getSessionToken();
      if (!token) {
        return null;
      }

      // Return URL with timestamp for cache busting, token will be sent in headers
      return `${API_BASE_URL}/user/profile/picture?t=${Date.now()}`;
    } catch (error) {
      console.warn('Failed to get profile picture URL:', error);
      return null;
    }
  },

  async getProfilePictureMetadata(): Promise<{
    id: string;
    mimeType: string;
    fileSize: number;
    width: number;
    height: number;
    createdAt: number;
    updatedAt: number;
    url: string;
  } | null> {
    try {
      const response = await apiRequest<{
        id: string;
        mimeType: string;
        fileSize: number;
        width: number;
        height: number;
        createdAt: number;
        updatedAt: number;
        url: string;
      } | null>('/user/profile/picture/metadata');
      return response.data || null;
    } catch (error) {
      // Return null if no profile picture found (404 is expected)
      if (error instanceof Error && error.message.includes('404')) {
        return null;
      }
      throw error;
    }
  },

  async deleteProfilePicture(): Promise<void> {
    await apiRequest('/user/profile/picture', {
      method: 'DELETE',
    });
  },
};

// Sessions API
const remoteSessionsApi = {
  async getSessions(
    options: {
      page?: number;
      limit?: number;
      includeIncomplete?: boolean;
    } = {}
  ): Promise<{
    sessions: Session[];
    total: number;
    pagination?: PaginationInfo;
  }> {
    const queryParams = new URLSearchParams();
    if (options.page) queryParams.set('page', String(options.page));
    if (options.limit) queryParams.set('limit', String(options.limit));
    if (options.includeIncomplete !== undefined) {
      queryParams.set('includeIncomplete', String(options.includeIncomplete));
    }

    const endpoint = `/sessions${queryParams.toString() ? `?${queryParams}` : ''}`;
    const response = await apiRequest<Session[]>(endpoint);

    const paginatedResponse = response as PaginatedResponse<Session>;
    return {
      sessions: paginatedResponse.data || ([] as Session[]),
      total: paginatedResponse.pagination?.total || 0,
      pagination: paginatedResponse.pagination,
    };
  },

  async createSession(session: CreateSessionRequest): Promise<Session> {
    const response = await apiRequest<Session>('/sessions', {
      method: 'POST',
      body: JSON.stringify(session),
    });
    return response.data!;
  },

  async getSession(sessionId: string): Promise<SessionDetail> {
    const response = await apiRequest<SessionDetail>(`/sessions/${sessionId}`);
    return response.data!;
  },

  /** Best round scores, best ends and most Xs */
  async getPersonalBests(): Promise<PersonalBests> {
    const response = await apiRequest<PersonalBests>(
      '/sessions/personal-bests'
    );
    return response.data!;
  },

  /** Past sessions with arrows, newest first, for the history list */
  async getHistory(
    options: { page?: number; limit?: number } = {}
  ): Promise<{ sessions: SessionSummary[]; pagination: PaginationInfo }> {
    const queryParams = new URLSearchParams();
    if (options.page) queryParams.set('page', String(options.page));
    if (options.limit) queryParams.set('limit', String(options.limit));
    const endpoint = `/sessions/history${queryParams.toString() ? `?${queryParams}` : ''}`;
    const response = (await apiRequest<SessionSummary[]>(
      endpoint
    )) as PaginatedResponse<SessionSummary>;
    return {
      sessions: response.data || [],
      pagination: response.pagination!,
    };
  },

  async updateSession(
    sessionId: string,
    updates: UpdateSessionRequest
  ): Promise<Session> {
    const response = await apiRequest<Session>(`/sessions/${sessionId}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
    return response.data!;
  },

  async deleteSession(sessionId: string): Promise<void> {
    await apiRequest(`/sessions/${sessionId}`, {
      method: 'DELETE',
    });
  },

  async createEnd(sessionId: string, end: CreateEndRequest): Promise<End> {
    const response = await apiRequest<End>(`/sessions/${sessionId}/ends`, {
      method: 'POST',
      body: JSON.stringify(end),
    });
    return response.data!;
  },

  async updateEnd(
    sessionId: string,
    endId: string,
    updates: UpdateEndRequest
  ): Promise<End> {
    const response = await apiRequest<End>(
      `/sessions/${sessionId}/ends/${endId}`,
      {
        method: 'PUT',
        body: JSON.stringify(updates),
      }
    );
    return response.data!;
  },

  async finishEnd(sessionId: string, endId: string): Promise<End> {
    const response = await apiRequest<End>(
      `/sessions/${sessionId}/ends/${endId}/finish`,
      {
        method: 'PUT',
      }
    );
    return response.data!;
  },

  async getMetrics(filters?: {
    bowType?: BowType | 'all';
    distance?: string | 'all';
    targetSize?: TargetSize | 'all';
    timeRangeType?: 'sessions' | 'days';
    timeRangeValue?: number;
  }): Promise<MetricsResult> {
    const queryParams = new URLSearchParams();

    if (filters?.bowType && filters.bowType !== 'all') {
      queryParams.set('bowType', filters.bowType);
    }
    if (filters?.distance && filters.distance !== 'all') {
      queryParams.set('distance', filters.distance);
    }
    if (filters?.targetSize && filters.targetSize !== 'all') {
      queryParams.set('targetSize', filters.targetSize);
    }
    if (filters?.timeRangeType) {
      queryParams.set('timeRangeType', filters.timeRangeType);
    }
    if (filters?.timeRangeValue) {
      queryParams.set('timeRangeValue', String(filters.timeRangeValue));
    }

    const endpoint = `/sessions/metrics${queryParams.toString() ? `?${queryParams}` : ''}`;
    const response = await apiRequest<MetricsResult>(endpoint);

    return response.data!;
  },
};

// Arrows API
const remoteArrowsApi = {
  async addArrow(endId: string, arrow: CreateArrowRequest): Promise<ArrowHit> {
    const response = await apiRequest<ArrowHit>(
      `/sessions/ends/${endId}/arrows`,
      {
        method: 'POST',
        body: JSON.stringify(arrow),
      }
    );
    return response.data!;
  },

  async removeArrow(arrowId: string): Promise<void> {
    await apiRequest(`/sessions/arrows/${arrowId}`, {
      method: 'DELETE',
    });
  },
};

// Admin API
export const adminApi = {
  // Set admin token for authentication (persistent)
  async setAdminToken(token: string): Promise<void> {
    await adminTokenStorage.set(token);
  },

  // Get admin token (persistent)
  async getAdminToken(): Promise<string | null> {
    return adminTokenStorage.get();
  },

  // Clear admin token (persistent)
  async clearAdminToken(): Promise<void> {
    await adminTokenStorage.remove();
  },

  // Generic admin API request
  async adminRequest<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const adminToken = await adminApi.getAdminToken();

    const headers: Record<string, string> = {
      ...((options.headers as Record<string, string>) || {}),
    };

    // Add admin token if available
    if (adminToken) {
      headers['X-Admin-Token'] = adminToken;
    }

    return apiRequest<T>(`/admin${endpoint}`, {
      ...options,
      headers,
    });
  },

  // Dashboard and statistics
  async getDashboard(): Promise<AdminDashboardData> {
    const response =
      await adminApi.adminRequest<AdminDashboardData>('/dashboard');
    return response.data!;
  },

  // User management
  async getUsers(params?: {
    page?: number;
    limit?: number;
    search?: string;
    activity?: string;
  }): Promise<{
    users: AdminUser[];
    pagination?: PaginationInfo;
  }> {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.set('page', String(params.page));
    if (params?.limit) queryParams.set('limit', String(params.limit));
    if (params?.search) queryParams.set('search', params.search);
    if (params?.activity) queryParams.set('activity', params.activity);

    const endpoint = `/users${queryParams.toString() ? `?${queryParams}` : ''}`;
    const response = await adminApi.adminRequest<AdminUser[]>(endpoint);

    const paginatedResponse = response as PaginatedResponse<AdminUser>;
    return {
      users: paginatedResponse.data || [],
      pagination: paginatedResponse.pagination,
    };
  },

  // Session management
  async getSessions(params?: {
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
    bowType?: string;
    dateRange?: string;
  }): Promise<{
    sessions: AdminSession[];
    pagination?: PaginationInfo;
  }> {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.set('page', String(params.page));
    if (params?.limit) queryParams.set('limit', String(params.limit));
    if (params?.search) queryParams.set('search', params.search);
    if (params?.status) queryParams.set('status', params.status);
    if (params?.bowType) queryParams.set('bowType', params.bowType);
    if (params?.dateRange) queryParams.set('dateRange', params.dateRange);

    const endpoint = `/sessions${queryParams.toString() ? `?${queryParams}` : ''}`;
    const response = await adminApi.adminRequest<AdminSession[]>(endpoint);

    const paginatedResponse = response as PaginatedResponse<AdminSession>;
    return {
      sessions: paginatedResponse.data || [],
      pagination: paginatedResponse.pagination,
    };
  },

  // Arrow hits management
  async getArrows(params?: {
    page?: number;
    limit?: number;
    search?: string;
    score?: string;
    sessionId?: string;
  }): Promise<{
    arrows: AdminArrow[];
    pagination?: PaginationInfo;
  }> {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.set('page', String(params.page));
    if (params?.limit) queryParams.set('limit', String(params.limit));
    if (params?.search) queryParams.set('search', params.search);
    if (params?.score) queryParams.set('score', params.score);
    if (params?.sessionId) queryParams.set('sessionId', params.sessionId);

    const endpoint = `/arrows${queryParams.toString() ? `?${queryParams}` : ''}`;
    const response = await adminApi.adminRequest<AdminArrow[]>(endpoint);

    const paginatedResponse = response as PaginatedResponse<AdminArrow>;
    return {
      arrows: paginatedResponse.data || [],
      pagination: paginatedResponse.pagination,
    };
  },

  // Ends management
  async getEnds(params?: {
    page?: number;
    limit?: number;
    search?: string;
    sessionId?: string;
  }): Promise<{
    ends: AdminEnd[];
    pagination?: PaginationInfo;
  }> {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.set('page', String(params.page));
    if (params?.limit) queryParams.set('limit', String(params.limit));
    if (params?.search) queryParams.set('search', params.search);
    if (params?.sessionId) queryParams.set('sessionId', params.sessionId);

    const endpoint = `/ends${queryParams.toString() ? `?${queryParams}` : ''}`;
    const response = await adminApi.adminRequest<AdminEnd[]>(endpoint);

    const paginatedResponse = response as PaginatedResponse<AdminEnd>;
    return {
      ends: paginatedResponse.data || [],
      pagination: paginatedResponse.pagination,
    };
  },

  async getEndArrows(endId: string): Promise<{
    arrows: AdminArrow[];
    target_size: string;
  }> {
    const endpoint = `/ends/${endId}/arrows`;
    const response = await adminApi.adminRequest<{
      arrows: AdminArrow[];
      target_size: string;
    }>(endpoint);
    if (!response.data) {
      throw new Error('No data returned from getEndArrows');
    }
    return response.data;
  },

  // Profile pictures management
  async getProfilePictures(params?: {
    page?: number;
    limit?: number;
    search?: string;
    mimeType?: string;
  }): Promise<{
    profile_pictures: AdminProfilePicture[];
    pagination?: PaginationInfo;
  }> {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.set('page', String(params.page));
    if (params?.limit) queryParams.set('limit', String(params.limit));
    if (params?.search) queryParams.set('search', params.search);
    if (params?.mimeType) queryParams.set('mimeType', params.mimeType);

    const endpoint = `/profile-pictures${queryParams.toString() ? `?${queryParams}` : ''}`;
    const response =
      await adminApi.adminRequest<AdminProfilePicture[]>(endpoint);

    const paginatedResponse =
      response as PaginatedResponse<AdminProfilePicture>;
    return {
      profile_pictures: paginatedResponse.data || [],
      pagination: paginatedResponse.pagination,
    };
  },

  // Get profile picture image URL for a specific user (admin only)
  async getProfilePictureImageUrl(userId: string): Promise<string> {
    const adminToken = await this.getAdminToken();
    if (!adminToken) {
      throw new Error('Admin token required');
    }

    return `${API_BASE_URL}/admin/profile-pictures/${userId}/image`;
  },

  // Get end picture image URL for a specific picture (admin only)
  async getEndPictureImageUrl(pictureId: string): Promise<string> {
    const adminToken = await this.getAdminToken();
    if (!adminToken) {
      throw new Error('Admin token required');
    }

    return `${API_BASE_URL}/admin/end-pictures/${pictureId}/image`;
  },

  // End pictures management
  async getEndPictures(params?: {
    page?: number;
    limit?: number;
    search?: string;
    mimeType?: string;
  }): Promise<{
    end_pictures: AdminEndPicture[];
    pagination?: PaginationInfo;
  }> {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.set('page', String(params.page));
    if (params?.limit) queryParams.set('limit', String(params.limit));
    if (params?.search) queryParams.set('search', params.search);
    if (params?.mimeType) queryParams.set('mimeType', params.mimeType);

    const endpoint = `/end-pictures${queryParams.toString() ? `?${queryParams}` : ''}`;
    const response = await adminApi.adminRequest<AdminEndPicture[]>(endpoint);
    const paginatedResponse = response as PaginatedResponse<AdminEndPicture>;

    return {
      end_pictures: paginatedResponse.data || [],
      pagination: paginatedResponse.pagination,
    };
  },

  // Delete an end picture (admin only)
  async deleteEndPicture(pictureId: string): Promise<void> {
    const response = await adminApi.adminRequest<void>(
      `/end-pictures/${pictureId}`,
      {
        method: 'DELETE',
      }
    );

    if (response.error) {
      throw new Error(response.error);
    }
  },

  // Cleanup orphaned end pictures (admin only)
  async cleanupEndPictures(): Promise<{ deletedCount: number }> {
    const response = await adminApi.adminRequest<{ deletedCount: number }>(
      '/end-pictures/cleanup',
      {
        method: 'POST',
      }
    );

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Audit logs
  async getAuditLogs(params?: {
    page?: number;
    limit?: number;
    search?: string;
    actionType?: string;
    adminUserId?: string;
    dateRange?: string;
  }): Promise<{
    auditLogs: AdminAuditLog[];
    pagination?: PaginationInfo;
  }> {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.set('page', String(params.page));
    if (params?.limit) queryParams.set('limit', String(params.limit));
    if (params?.search) queryParams.set('search', params.search);
    if (params?.actionType) queryParams.set('actionType', params.actionType);
    if (params?.adminUserId) queryParams.set('adminUserId', params.adminUserId);
    if (params?.dateRange) queryParams.set('dateRange', params.dateRange);

    const endpoint = `/audit-logs${queryParams.toString() ? `?${queryParams}` : ''}`;
    const response = await adminApi.adminRequest<AdminAuditLog[]>(endpoint);

    const paginatedResponse = response as PaginatedResponse<AdminAuditLog>;
    return {
      auditLogs: paginatedResponse.data || [],
      pagination: paginatedResponse.pagination,
    };
  },

  // Data export
  async exportData(params: {
    table: string;
    format?: 'csv' | 'json';
    filters?: Record<string, unknown>;
  }): Promise<void> {
    const adminToken = await adminApi.getAdminToken();

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    // Add admin token if available
    if (adminToken) {
      headers['X-Admin-Token'] = adminToken;
    }

    const response = await fetchWithTimeout(
      `${API_BASE_URL}/admin/export`,
      {
        method: 'POST',
        headers,
        body: JSON.stringify(params),
      },
      ADMIN_API_TIMEOUT
    );

    if (!response.ok) {
      let errorMessage = `HTTP ${response.status}`;
      try {
        const errorData = await response.json();
        errorMessage = errorData.error || errorMessage;
      } catch {
        // Response might not be JSON
      }
      throw new Error(errorMessage);
    }

    // Handle file download
    const contentDisposition = response.headers.get('Content-Disposition');

    // Extract filename from Content-Disposition header
    let filename = `export_${params.table}_${new Date().toISOString().slice(0, 10)}.${params.format || 'csv'}`;
    if (contentDisposition) {
      const filenameMatch = contentDisposition.match(/filename="?([^";]+)"?/);
      if (filenameMatch) {
        filename = filenameMatch[1];
      }
    }

    // Create blob and download
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  },

  // Database operations
  async resetDatabase(): Promise<void> {
    await adminApi.adminRequest('/reset', {
      method: 'POST',
    });
  },

  async cleanup(): Promise<void> {
    await adminApi.adminRequest('/cleanup', {
      method: 'POST',
    });
  },

  // Health check
  async healthCheck(): Promise<unknown> {
    const response = await adminApi.adminRequest<unknown>('/health');
    return response.data;
  },

  // Delete operations
  async deleteUser(userId: string): Promise<void> {
    await adminApi.adminRequest(`/users/${userId}`, {
      method: 'DELETE',
    });
  },

  async deleteSession(sessionId: string): Promise<void> {
    await adminApi.adminRequest(`/sessions/${sessionId}`, {
      method: 'DELETE',
    });
  },

  async deleteEnd(endId: string): Promise<void> {
    await adminApi.adminRequest(`/ends/${endId}`, {
      method: 'DELETE',
    });
  },

  async deleteArrow(arrowId: string): Promise<void> {
    await adminApi.adminRequest(`/arrows/${arrowId}`, {
      method: 'DELETE',
    });
  },

  async deleteProfilePicture(userId: string): Promise<void> {
    await adminApi.adminRequest(`/profile-pictures/${userId}`, {
      method: 'DELETE',
    });
  },
};

// Export session token management functions
// Init API
const remoteInitApi = {
  async createInitialSession(options?: {
    targetSize?: TargetSize;
    bowType?: BowType;
    distance?: Distance;
    roundId?: string | null;
  }): Promise<{
    session: Session;
    initialEnd: End;
    user: {
      id: string;
      displayName?: string;
      defaultBowType: BowType;
      defaultDistance: Distance;
      defaultTargetSize: TargetSize;
    };
  }> {
    // Fast-fail for init - don't retry, let offline creation handle it
    // This prevents blocking the UI when backend is unavailable
    const response = await apiRequest<{
      session: Session;
      initialEnd: End;
      user: {
        id: string;
        displayName?: string;
        defaultBowType: BowType;
        defaultDistance: Distance;
        defaultTargetSize: TargetSize;
      };
    }>('/init', {
      method: 'POST',
      body: JSON.stringify(options || {}),
    });
    return response.data!;
  },
};

// Note: lockSessionToken and unlockSessionToken are no longer needed
// since the new init API eliminates the need for session token locking

// The API the app uses: the backend (remote mode, default) or the in-browser
// backend (VITE_DATA_MODE=local). The admin API always talks to the backend;
// local mode hides the admin screens.
/**
 * @public this prevents knip from reporting an error for the unused export
 */
export const profileApi: typeof remoteProfileApi = IS_LOCAL_MODE
  ? localApi.profileApi
  : remoteProfileApi;
export const sessionsApi: typeof remoteSessionsApi = IS_LOCAL_MODE
  ? localApi.sessionsApi
  : remoteSessionsApi;
export const arrowsApi: typeof remoteArrowsApi = IS_LOCAL_MODE
  ? localApi.arrowsApi
  : remoteArrowsApi;
export const initApi: typeof remoteInitApi = IS_LOCAL_MODE
  ? localApi.initApi
  : remoteInitApi;
