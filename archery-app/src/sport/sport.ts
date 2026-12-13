/**
 * Build-time sport (VITE_SPORT): 'archery' (default) or 'darts'.
 *
 * vite.config.ts inlines __SPORT__ (and refuses darts without
 * VITE_DATA_MODE=local), so the other sport's branches are dropped from the
 * bundle. Outside Vite (node unit tests) __SPORT__ is not defined and the
 * sport is archery.
 */
declare const __SPORT__: string | undefined;

type Sport = 'archery' | 'darts';

export const SPORT: Sport =
  typeof __SPORT__ !== 'undefined' && __SPORT__ === 'darts'
    ? 'darts'
    : 'archery';

export const IS_DARTS = SPORT === 'darts';

/** The other app on this origin, which shares the user (UI text) */
export const OTHER_APP = IS_DARTS ? 'the Archery app' : 'the Darts app';

/**
 * Names of everything this app stores in the browser.
 *
 * /archery/ and /darts/ are served from the same origin (blog.thiago.pub),
 * and IndexedDB, localStorage and Cache Storage are per origin, not per
 * path: each sport needs its own names. Archery keeps its historical names
 * (existing users keep their data); darts uses the "aircherlog-darts" prefix.
 */
interface StorageNames {
  /** Local mode backend database (sessions, ends, arrows, profile) */
  localDb: string;
  /** Offline working copy and end pictures */
  offlineDb: string;
  /** Session / admin token store */
  pwaDb: string;
  /** localStorage keys */
  localNoteDismissedKey: string;
  offlineIdMappingsKey: string;
  /** Darts: the player names used last (archery never stores it) */
  playerNamesKey: string;
  /** Backup file "format" id: a backup only imports into the same sport */
  backupFormat: string;
  /** Backup download file name prefix (…-YYYY-MM-DD.json) */
  backupFilePrefix: string;
}

const ARCHERY_STORAGE: StorageNames = {
  localDb: 'aircherlog-local',
  offlineDb: 'aIrcherlog-offline-data',
  pwaDb: 'aIrcherlog-pwa-storage',
  localNoteDismissedKey: 'aircherlog.localNoteDismissed',
  offlineIdMappingsKey: 'aircherlog-offline-id-mappings',
  playerNamesKey: 'aircherlog.playerNames',
  backupFormat: 'aircherlog-local-backup',
  backupFilePrefix: 'aircherlog-backup',
};

const DARTS_STORAGE: StorageNames = {
  localDb: 'aircherlog-darts-local',
  offlineDb: 'aircherlog-darts-offline-data',
  pwaDb: 'aircherlog-darts-pwa-storage',
  localNoteDismissedKey: 'aircherlog-darts.localNoteDismissed',
  offlineIdMappingsKey: 'aircherlog-darts-offline-id-mappings',
  playerNamesKey: 'aircherlog-darts.playerNames',
  backupFormat: 'aircherlog-darts-local-backup',
  backupFilePrefix: 'darts-backup',
};

export const STORAGE: StorageNames = IS_DARTS ? DARTS_STORAGE : ARCHERY_STORAGE;

/**
 * What both sports share on the origin: one user per device.
 *
 * The user's identity (id, name, photo) lives once, in a database both apps
 * read and write (localMode/sharedUser.ts); each sport's sessions stay in
 * its own database. The device id is the same in both apps too: archery's
 * historical key (the server-mode app sends it as X-Device-Id), which the
 * darts app (local mode only) never wrote under its own name.
 */
export const SHARED_STORAGE = {
  /** IndexedDB database of the shared user (local mode) */
  userDb: 'aircherlog-user',
  /** localStorage key of the device id */
  deviceIdKey: 'aircherlog.deviceId',
} as const;

/** Storage names for a sport (tests check both; the app uses STORAGE) */
export function storageNamesFor(sport: Sport): StorageNames {
  return sport === 'darts' ? DARTS_STORAGE : ARCHERY_STORAGE;
}
