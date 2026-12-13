/**
 * Local mode backup: what goes into the file, and how a file is imported.
 * The storage is passed in (backup.ts gives this app's; the unit tests
 * their own), so this module needs no DOM.
 *
 * The file holds the local backend's rows (user, sessions, ends, arrows), the
 * user both apps share (its id and name, and its photo as the profile
 * picture) and the end pictures, images as data: URLs. A backup holds one
 * sport's sessions and imports only into that sport (backupFormat.ts).
 */
import type { LocalBackend } from '@shared/localBackend/localBackend';
import {
  BACKUP_FORMAT,
  BACKUP_VERSION,
  type LocalBackup,
  type WithDataUrl,
} from './backupFormat';
import type { StoredProfilePicture } from './indexedDbStore';
import type { OfflinePicture } from '../utils/offlineStorage';
import {
  applyProfileImport,
  profileImportKind,
  type ProfileFields,
  type SharedUser,
} from './sharedProfile';

export interface BackupStorage {
  backend: Pick<LocalBackend, 'exportData' | 'replaceData'>;
  readSharedUser: () => Promise<SharedUser>;
  updateSharedUser: (
    change: (current: SharedUser) => SharedUser | null
  ) => Promise<SharedUser>;
  /**
   * This sport's own photo from before sharing: the user's photo when the
   * shared user is unavailable
   */
  loadSportPicture: () => Promise<StoredProfilePicture | null>;
  /** The end pictures (the practice screen's offline store) */
  getEndPictures: () => Promise<OfflinePicture[]>;
  /** Replace them, and clear the practice screen's working copy */
  replaceEndPictures: (pictures: OfflinePicture[]) => Promise<void>;
  toDataUrl: (blob: Blob) => Promise<string>;
  toBlob: (dataUrl: string) => Promise<Blob>;
  newId: () => string;
  now: () => number;
}

/** Everything on this device for this sport, plus the shared user */
export async function buildBackup(
  storage: BackupStorage
): Promise<LocalBackup> {
  const [data, shared, endPictures] = await Promise.all([
    storage.backend.exportData(),
    // Without the shared user (its database failed), the backup still has
    // every session, the sport's row's name and the sport's own photo
    storage.readSharedUser().catch(async (error: unknown) => {
      console.warn('[backup] Shared user unavailable:', error);
      return { profile: null, picture: await storage.loadSportPicture() };
    }),
    storage.getEndPictures(),
  ]);
  const withDataUrl = async <T extends { blob: Blob }>(
    item: T
  ): Promise<WithDataUrl<T>> => {
    const { blob, ...rest } = item;
    return { ...rest, dataUrl: await storage.toDataUrl(blob) };
  };
  const profile = shared.profile;
  // The sport's row repeats the shared name (what older versions read)
  if (data.user && profile) data.user.display_name = profile.displayName;
  return {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    exportedAt: new Date(storage.now()).toISOString(),
    data,
    sharedUser: profile && {
      id: profile.id,
      displayName: profile.displayName,
      createdAt: profile.createdAt,
      updatedAt: profile.updatedAt,
    },
    profilePicture: shared.picture ? await withDataUrl(shared.picture) : null,
    endPictures: await Promise.all(endPictures.map(withDataUrl)),
  };
}

/**
 * The backup's name and photo: its shared user's name (an older backup: its
 * sport's user row's), and its profile picture
 */
function backupProfile(
  backup: LocalBackup
): ProfileFields<WithDataUrl<StoredProfilePicture>> {
  return {
    displayName:
      backup.sharedUser?.displayName ?? backup.data.user?.display_name ?? '',
    picture: backup.profilePicture,
  };
}

/**
 * How the backup's profile meets the one on this device (shared with the
 * other app): 'conflict' means it is another one, and the user chooses
 * whether to keep this device's (the default) or take the backup's.
 */
export async function backupProfileKind(
  storage: Pick<BackupStorage, 'readSharedUser'>,
  backup: LocalBackup
): Promise<{
  kind: 'none' | 'fill' | 'conflict';
  current: ProfileFields;
  incoming: ProfileFields;
}> {
  const shared = await storage.readSharedUser().catch((error: unknown) => {
    console.warn('[backup] Shared user unavailable:', error);
    return null;
  });
  const incoming = backupProfile(backup);
  if (!shared) {
    // Nothing to compare with: the import keeps the backup's name in the
    // sport's row, and fills the shared user if it can
    return {
      kind: 'none',
      current: { displayName: '', picture: null },
      incoming,
    };
  }
  const current = {
    displayName: shared.profile?.displayName ?? '',
    picture: shared.picture,
  };
  return { kind: profileImportKind(current, incoming), current, incoming };
}

/**
 * Replace all of this sport's data on this device with the backup. The
 * caller should reload the app afterwards so every screen starts from the
 * imported data.
 *
 * The profile is the user both apps share, so it is not simply replaced:
 * `profile: 'keep'` (the default) keeps this device's name and photo and
 * only fills what it has not set (a new device gets the backup's);
 * 'backup' takes the backup's. A backup without a name or a photo (older
 * backups have no shared user) never removes this device's, and the user
 * keeps this device's id.
 *
 * Three writes, each atomic: the sessions; the end pictures together with
 * clearing the practice screen's working copy (one transaction in the
 * offline database); then the shared user. Throws a readable Error that
 * says what was changed. The shared user's write is not fatal: the sport's
 * row has the name, and without the shared user the app shows that.
 */
export async function importBackup(
  storage: BackupStorage,
  backup: LocalBackup,
  options: { profile?: 'keep' | 'backup' } = {}
): Promise<void> {
  const choice = options.profile ?? 'keep';
  const withBlob = async <T extends { dataUrl: string }>(
    item: T
  ): Promise<Omit<T, 'dataUrl'> & { blob: Blob }> => {
    const { dataUrl, ...rest } = item;
    return { ...rest, blob: await storage.toBlob(dataUrl) };
  };

  // Decode images first: a bad image must not leave half-imported data
  let profilePicture: StoredProfilePicture | null;
  let endPictures: OfflinePicture[];
  try {
    profilePicture = backup.profilePicture
      ? await withBlob(backup.profilePicture)
      : null;
    endPictures = (await Promise.all(backup.endPictures.map(withBlob))).map(
      (picture) => ({ ...picture, isSynced: true })
    );
  } catch (error) {
    console.error('[backup] Could not decode the pictures:', error);
    throw new Error(
      'Import failed: the pictures in this backup are damaged. Nothing was changed.'
    );
  }

  const incoming = {
    displayName: backupProfile(backup).displayName,
    picture: profilePicture,
  };
  const importProfile = (current: SharedUser) =>
    applyProfileImport(current, incoming, choice, storage.newId, storage.now());

  try {
    // The sport's user row keeps a copy of the name the device will have
    // (without the shared user: the backup's)
    const shared = importProfile(
      await storage
        .readSharedUser()
        .catch(() => ({ profile: null, picture: null }))
    );
    const user = backup.data.user && {
      ...backup.data.user,
      display_name: shared.profile!.displayName,
    };
    await storage.backend.replaceData({ ...backup.data, user });
  } catch (error) {
    console.error('[backup] Could not store the imported data:', error);
    throw new Error(
      'Import failed (storage error). The data on this device is unchanged.'
    );
  }

  try {
    // The practice screen's working copy refers to the old sessions: replace
    // it with the imported end pictures
    await storage.replaceEndPictures(endPictures);
  } catch (error) {
    console.error('[backup] Could not store the end pictures:', error);
    throw new Error(
      'Sessions were imported, but the end pictures could not be saved. Import the same file again to finish.'
    );
  }

  // Last, and not fatal: the sessions and pictures are in, and the sport's
  // row has the name (shown if the shared user stays unavailable)
  await storage.updateSharedUser(importProfile).catch((error: unknown) => {
    console.warn('[backup] Could not store the shared name and photo:', error);
  });
}
