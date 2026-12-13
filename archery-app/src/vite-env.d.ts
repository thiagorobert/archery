/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Backend origin for remote mode (empty: same origin /api) */
  readonly VITE_API_URL?: string;
  /**
   * 'remote' (default): talk to the backend.
   * 'local': no backend; all data lives in this browser (see src/localMode).
   */
  readonly VITE_DATA_MODE?: 'remote' | 'local';
}
