import { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import styled, { createGlobalStyle } from 'styled-components';
import type { TargetSize, EndType } from './types/archery';
import { PracticeSession } from './components/PracticeSession';
import { AdminInterface } from './components/AdminInterface';
import { ToastNotification } from './components/ToastNotification';
import { OfflineIndicator } from './components/OfflineIndicator';
import { CenteredMessage } from './components/CenteredMessage';
import { DEFAULT_SESSION_SETTINGS } from './constants/targets';
import { AppInitializationProvider } from './contexts/AppInitializationContext';
import { useAppInit } from './hooks/useAppInit';
import { IS_LOCAL_MODE } from './utils/dataMode';
import { LocalModeNote } from './components/LocalModeNote';
import { IS_DARTS } from './sport/sport';
import { DartsApp } from './sport/darts/DartsApp';

// Global styles for the application
const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
      sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background: #f8f9fa;
    color: #1f2937;
    line-height: 1.5;
  }

  html {
    height: 100%;
  }

  #root {
    min-height: 100vh;
  }
`;

const AppContainer = styled.div`
  min-height: 100vh;
  background: #f8f9fa;
`;

function AppContent() {
  const { isInitialized, isLoading } = useAppInit();

  // Streamlined: Only target screen, no navigation needed
  const selectedTargetSize: TargetSize = DEFAULT_SESSION_SETTINGS.targetSize;
  const selectedEndType: EndType = DEFAULT_SESSION_SETTINGS.endType;

  // Toast notification state
  const [toast, setToast] = useState<{ message: string; isVisible: boolean }>({
    message: '',
    isVisible: false,
  });

  // Listen for profile save success events
  useEffect(() => {
    const handleProfileSaveSuccess = (event: CustomEvent) => {
      setToast({
        message: event.detail.message,
        isVisible: true,
      });
    };

    window.addEventListener(
      'profileSaveSuccess',
      handleProfileSaveSuccess as EventListener
    );
    return () =>
      window.removeEventListener(
        'profileSaveSuccess',
        handleProfileSaveSuccess as EventListener
      );
  }, []);

  const handleToastClose = () => {
    setToast((prev) => ({ ...prev, isVisible: false }));
  };

  // Show loading screen until initialization is complete
  if (!isInitialized || isLoading) {
    return (
      <>
        <GlobalStyle />
        <CenteredMessage
          title={IS_DARTS ? 'Loading Darts...' : 'Loading AIrcherlog...'}
          showSpinner
        />
      </>
    );
  }

  return (
    <AppContainer>
      <GlobalStyle />
      <OfflineIndicator />
      {IS_LOCAL_MODE && <LocalModeNote />}

      <Routes>
        <Route
          path="/"
          element={
            IS_DARTS ? (
              <DartsApp />
            ) : (
              <PracticeSession
                targetSize={selectedTargetSize}
                endType={selectedEndType}
              />
            )
          }
        />
        {/* Local mode has no backend to administer: no admin screens, and
            any other path (e.g. an old /admin link) goes to the practice */}
        {IS_LOCAL_MODE ? (
          <Route path="*" element={<Navigate to="/" replace />} />
        ) : (
          <Route path="/admin" element={<AdminInterface />} />
        )}
      </Routes>

      <ToastNotification
        message={toast.message}
        isVisible={toast.isVisible}
        onClose={handleToastClose}
        duration={1000}
      />
    </AppContainer>
  );
}

function App() {
  return (
    <AppInitializationProvider>
      <AppContent />
    </AppInitializationProvider>
  );
}

export default App;
