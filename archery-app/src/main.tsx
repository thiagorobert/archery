import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App.tsx';
import { getSessionToken } from './utils/api';
import { syncManager } from './utils/syncManager';
import { IS_LOCAL_MODE } from './utils/dataMode';
import { requestPersistentStorage } from './localMode/persistence';

// '/' for the backend build, '/archery/' for the GitHub Pages build
const BASE_URL = import.meta.env.BASE_URL;

// Initialize persistent storage on app load
// This ensures session tokens are loaded from IndexedDB before any API calls
getSessionToken().catch((error) => {
  console.error('Failed to initialize session token:', error);
});

if (IS_LOCAL_MODE) {
  // All data lives in this browser: ask it not to evict our storage
  requestPersistentStorage();
} else {
  // Initialize sync manager for offline support
  // The sync manager will automatically sync queued items when online
  // Defer initial sync check to avoid blocking app initialization
  setTimeout(() => {
    syncManager.triggerSync().catch(() => {
      // Silently handle - sync will retry automatically
    });
  }, 5000); // Wait 5 seconds after app load
}

// Register service worker for PWA
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register(`${BASE_URL}sw.js`, { scope: BASE_URL })
      .then((registration) => {
        console.log('SW registered:', registration);
      })
      .catch((error) => {
        console.log('SW registration failed:', error);
      });
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={BASE_URL.replace(/\/$/, '') || undefined}>
      <App />
    </BrowserRouter>
  </StrictMode>
);
