/**
 * Local mode API (VITE_DATA_MODE=local).
 *
 * Same interfaces as the backend API objects in utils/api.ts, answered by the
 * in-browser backend (shared/localBackend) with data in IndexedDB. It behaves
 * like a backend that is always online: same ids, shapes, totals and 404s
 * (errors are ApiRequestError with the backend's status and message).
 */
import { LocalBackendError } from '@shared/localBackend/localBackend';
import type {
  ArrowHit,
  BowType,
  CreateArrowRequest,
  CreateEndRequest,
  CreateUserProfileRequest,
  Distance,
  End,
  PaginationInfo,
  Session,
  TargetSize,
  UpdateEndRequest,
  UpdateSessionRequest,
  UserProfile,
} from '../types/api';
import type {
  SessionDetail,
  SessionSummary,
} from '@shared/utils/sessionHistory';
import type { PersonalBests } from '@shared/utils/personalBests';
import { ApiRequestError } from '../utils/apiError';
import {
  loadProfilePicture as loadSportPicture,
  type StoredProfilePicture,
} from './indexedDbStore';
import { localBackend, newId } from './backendInstance';
import { readSharedUser, updateSharedUser } from './sharedUser';

/** Stands in for the server session token (there is no server) */
export const LOCAL_SESSION_TOKEN = 'local-mode';

/** Run a local backend call, reporting its errors like the remote API */
async function call<T>(fn: () => Promise<T>): Promise<T> {
  try {
    return await fn();
  } catch (error) {
    if (error instanceof LocalBackendError) {
      throw new ApiRequestError(error.message, error.status);
    }
    throw error;
  }
}

// ---------------------------------------------------------------------------
// Profile picture (stored as a blob; the UI gets an object URL). It is the
// shared user's (sharedUser.ts): the same in archery and darts.
// ---------------------------------------------------------------------------

interface PictureMetadata {
  id: string;
  mimeType: string;
  fileSize: number;
  width: number;
  height: number;
  createdAt: number;
  updatedAt: number;
  url: string;
}

let pictureUrl: { key: string; url: string } | null = null;

function toMetadata(picture: StoredProfilePicture): PictureMetadata {
  const key = `${picture.id}-${picture.updatedAt}`;
  if (pictureUrl?.key !== key) {
    if (pictureUrl) URL.revokeObjectURL(pictureUrl.url);
    pictureUrl = { key, url: URL.createObjectURL(picture.blob) };
  }
  return {
    id: picture.id,
    mimeType: picture.mimeType,
    fileSize: picture.fileSize,
    width: picture.width,
    height: picture.height,
    createdAt: picture.createdAt,
    updatedAt: picture.updatedAt,
    url: pictureUrl.url,
  };
}

/**
 * Shrink to at most 400x400 WebP, like the backend does with sharp. Falls back
 * to the original file when the browser cannot decode or encode it.
 */
async function processImage(
  file: File
): Promise<{ blob: Blob; width: number; height: number }> {
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 400 / Math.max(bitmap.width, bitmap.height));
    const width = Math.max(1, Math.round(bitmap.width * scale));
    const height = Math.max(1, Math.round(bitmap.height * scale));
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('No 2D canvas');
    context.drawImage(bitmap, 0, 0, width, height);
    bitmap.close();
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, 'image/webp', 0.85)
    );
    if (!blob) throw new Error('Image encoding failed');
    return { blob, width, height };
  } catch (error) {
    console.warn('[localApi] Keeping the original profile picture:', error);
    return { blob: file, width: 0, height: 0 };
  }
}

// ---------------------------------------------------------------------------
// API objects (same signatures as utils/api.ts)
// ---------------------------------------------------------------------------

/**
 * The shared user's photo. Without the shared user (its database failed to
 * open, so nothing was merged into it), this sport's own photo from before.
 */
async function loadProfilePicture(): Promise<StoredProfilePicture | null> {
  try {
    return (await readSharedUser()).picture;
  } catch (error) {
    console.warn('[localApi] Shared user unavailable:', error);
    return typeof indexedDB !== 'undefined' ? loadSportPicture() : null;
  }
}

/** Store the shared user's photo (null removes it) */
async function saveProfilePicture(
  picture: StoredProfilePicture | null
): Promise<void> {
  await updateSharedUser((current) => ({ ...current, picture }));
}

/**
 * Store the shared user's name, after the sport's row. Without the shared
 * user the row still has the name (getProfile falls back to it), so a
 * failure here doesn't fail the save.
 */
async function saveDisplayName(displayName: string): Promise<void> {
  try {
    await updateSharedUser((current) =>
      current.profile && current.profile.displayName !== displayName
        ? {
            ...current,
            profile: {
              ...current.profile,
              displayName,
              updatedAt: Date.now(),
            },
          }
        : null
    );
  } catch (error) {
    console.warn('[localApi] Could not save the shared name:', error);
  }
}

/**
 * The profile is the sport's user row (archery's defaults) with the shared
 * user's name: one person in both apps. The sport's row keeps a copy of the
 * name for its backups (and older versions of the app).
 */
export const profileApi = {
  async getProfile(): Promise<UserProfile | null> {
    // Without the shared user (its database failed to open), the sport's
    // own row still names the user
    const shared = await readSharedUser().catch((error: unknown) => {
      console.warn('[localApi] Shared user unavailable:', error);
      return { profile: null };
    });
    const profile = await call(() => localBackend().getProfile());
    return profile && shared.profile
      ? { ...profile, displayName: shared.profile.displayName }
      : profile;
  },

  async createOrUpdateProfile(
    profile: CreateUserProfileRequest
  ): Promise<UserProfile> {
    const saved = await call(() =>
      localBackend().createOrUpdateProfile(profile)
    );
    await saveDisplayName(profile.displayName);
    return saved;
  },

  async deleteProfile(): Promise<void> {
    await call(() => localBackend().deleteProfile());
    await saveDisplayName('');
  },

  async uploadProfilePicture(file: File): Promise<{
    id: string;
    mimeType: string;
    fileSize: number;
    width: number;
    height: number;
    url: string;
  }> {
    if (file.size > 5 * 1024 * 1024) {
      throw new ApiRequestError(
        'File size too large. Maximum size is 5MB.',
        400
      );
    }
    const { blob, width, height } = await processImage(file);
    const existing = await loadProfilePicture();
    const now = Date.now();
    const picture: StoredProfilePicture = {
      id: existing?.id ?? newId(),
      blob,
      mimeType: blob.type || file.type,
      fileSize: blob.size,
      width,
      height,
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
    };
    await saveProfilePicture(picture);
    const metadata = toMetadata(picture);
    return {
      id: metadata.id,
      mimeType: metadata.mimeType,
      fileSize: metadata.fileSize,
      width: metadata.width,
      height: metadata.height,
      url: metadata.url,
    };
  },

  async getProfilePictureUrl(): Promise<string | null> {
    const metadata = await this.getProfilePictureMetadata();
    return metadata ? metadata.url : null;
  },

  async getProfilePictureMetadata(): Promise<PictureMetadata | null> {
    const picture = await loadProfilePicture();
    return picture ? toMetadata(picture) : null;
  },

  async deleteProfilePicture(): Promise<void> {
    if (!(await loadProfilePicture())) {
      throw new ApiRequestError('No profile picture found', 404);
    }
    await saveProfilePicture(null);
    if (pictureUrl) {
      URL.revokeObjectURL(pictureUrl.url);
      pictureUrl = null;
    }
  },
};

export const sessionsApi = {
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
    return call(() => localBackend().getSessions(options));
  },

  async createSession(): Promise<Session> {
    return call(() => localBackend().createSession());
  },

  async getSession(sessionId: string): Promise<SessionDetail> {
    return call(() => localBackend().getSession(sessionId));
  },

  async getPersonalBests(): Promise<PersonalBests> {
    return call(() => localBackend().getPersonalBests());
  },

  async getHistory(
    options: { page?: number; limit?: number } = {}
  ): Promise<{ sessions: SessionSummary[]; pagination: PaginationInfo }> {
    return call(() => localBackend().getHistory(options));
  },

  async updateSession(
    sessionId: string,
    updates: UpdateSessionRequest
  ): Promise<Session> {
    return call(() => localBackend().updateSession(sessionId, updates));
  },

  async deleteSession(sessionId: string): Promise<void> {
    return call(() => localBackend().deleteSession(sessionId));
  },

  async createEnd(sessionId: string, end: CreateEndRequest): Promise<End> {
    return call(() => localBackend().createEnd(sessionId, end));
  },

  async updateEnd(
    sessionId: string,
    endId: string,
    updates: UpdateEndRequest
  ): Promise<End> {
    return call(() => localBackend().updateEnd(sessionId, endId, updates));
  },

  async finishEnd(sessionId: string, endId: string): Promise<End> {
    return call(() => localBackend().finishEnd(sessionId, endId));
  },

  async getMetrics(filters?: {
    bowType?: BowType | 'all';
    distance?: string | 'all';
    targetSize?: TargetSize | 'all';
    timeRangeType?: 'sessions' | 'days';
    timeRangeValue?: number;
  }) {
    return call(() => localBackend().getMetrics(filters));
  },
};

export const arrowsApi = {
  async addArrow(endId: string, arrow: CreateArrowRequest): Promise<ArrowHit> {
    return call(() => localBackend().addArrow(endId, arrow));
  },

  async removeArrow(arrowId: string): Promise<void> {
    return call(() => localBackend().removeArrow(arrowId));
  },
};

export const initApi = {
  async createInitialSession(options?: {
    targetSize?: TargetSize;
    bowType?: BowType;
    distance?: Distance;
    roundId?: string | null;
  }) {
    return call(() => localBackend().createInitialSession(options));
  },
};
