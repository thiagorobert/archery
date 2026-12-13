/**
 * Build-time data mode (VITE_DATA_MODE).
 *
 * remote (default): the app talks to the backend, as always.
 * local: no backend; an in-browser backend (src/localMode) answers the same
 * API calls and keeps all data in IndexedDB. Used by the static GitHub Pages
 * build. Vite inlines the value, so the unused mode's code is dropped.
 */
export const IS_LOCAL_MODE = import.meta.env.VITE_DATA_MODE === 'local';
