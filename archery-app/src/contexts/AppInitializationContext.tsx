import type { ReactNode } from 'react';
import { useAppInitialization } from '../hooks/useAppInitialization';
import { AppInitializationContext } from './AppInitializationContextDefinition';

interface AppInitializationProviderProps {
  children: ReactNode;
}

export function AppInitializationProvider({
  children,
}: AppInitializationProviderProps) {
  const initState = useAppInitialization();

  return (
    <AppInitializationContext.Provider value={initState}>
      {children}
    </AppInitializationContext.Provider>
  );
}
