import { useContext } from 'react';
import {
  AppInitializationContext,
  type AppInitializationContextValue,
} from '../contexts/AppInitializationContextDefinition';

/** @public Re-exported type for use in components */
export type { AppInitializationContextValue };

export function useAppInit() {
  const context = useContext(AppInitializationContext);
  if (context === undefined) {
    throw new Error('useAppInit must be used within AppInitializationProvider');
  }
  return context;
}
