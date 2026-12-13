import { createContext } from 'react';
import type { UserProfile } from '../types/archery';

interface ProfilePictureMetadata {
  id: string;
  mimeType: string;
  fileSize: number;
  width: number;
  height: number;
  createdAt: number;
  updatedAt: number;
  url: string;
}

export interface AppInitializationContextValue {
  isInitialized: boolean;
  isLoading: boolean;
  profile: UserProfile | null;
  profilePictureUrl: string | null;
  profilePictureMetadata: ProfilePictureMetadata | null;
  sessionToken: string | null;
  refreshProfile: () => Promise<void>;
  refreshProfilePicture: () => Promise<void>;
}

export const AppInitializationContext = createContext<
  AppInitializationContextValue | undefined
>(undefined);
