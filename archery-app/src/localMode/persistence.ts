/**
 * Ask the browser to keep this site's storage (IndexedDB holds all local mode
 * data). Browsers may grant it silently, prompt, or refuse; the answer is only
 * logged. Safe to call on every start.
 */
export function requestPersistentStorage(): void {
  if (!navigator.storage?.persist) return;
  navigator.storage
    .persisted()
    .then((persisted) => (persisted ? true : navigator.storage.persist()))
    .then((granted) => {
      console.log('[localMode] Persistent storage:', granted);
    })
    .catch((error) => {
      console.warn('[localMode] Persistent storage request failed:', error);
    });
}

/** The note shown to local mode users (banner and profile screen) */
export const LOCAL_DATA_NOTE =
  'Data is stored on this device — export to back up; on iPhone, add to Home Screen to keep it.';
