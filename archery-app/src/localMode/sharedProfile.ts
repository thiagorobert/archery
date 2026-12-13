/**
 * One user for both apps on a device: the rules, pure (no IndexedDB; the
 * store is sharedUser.ts).
 *
 * Archery (/archery/) and darts (/darts/) are served from one origin. The
 * user's identity (an id, a name and a photo) is stored once and both apps
 * read and write it; each sport keeps its own sessions, and its own user row
 * (archery's defaults live there), whose id is the shared one.
 *
 * Before, each sport had its own user row: archery's with a name and a
 * photo, darts' nameless (darts had no profile screen). Each app merges its
 * own sport's row into the shared user once, on its first start with this
 * version (an app never opens the other sport's database):
 * - id: archery's wins, whichever app starts first (archery is the app
 *   people named themselves in). Without one, the first id merged (darts',
 *   or a new one) stays. Nothing else stores the user id, so moving a user
 *   row to the shared id keeps every session with it.
 * - name and photo fill what the shared user does not have yet. They never
 *   replace one it has: that one was set in the other app since.
 */
import type { LocalUserRow } from '@shared/localBackend/localBackend';
import type { StoredProfilePicture } from './indexedDbStore';

type Sport = 'archery' | 'darts';

export interface SharedProfile {
  /** The user's id on this device: both sports' user rows have it */
  id: string;
  displayName: string;
  createdAt: number;
  /** When the name last changed (0: never set) */
  updatedAt: number;
  /** Where the id came from: archery's replaces any other, once */
  idFrom: Sport | 'new';
  /** The sports whose own profile has been merged in (once each) */
  merged: Sport[];
}

export interface SharedUser {
  /** Null until the first app has merged its sport's profile */
  profile: SharedProfile | null;
  picture: StoredProfilePicture | null;
}

/** A sport's own profile (its user row and photo), from before sharing */
export interface SportProfile {
  sport: Sport;
  user: Pick<
    LocalUserRow,
    'id' | 'display_name' | 'created_at' | 'updated_at'
  > | null;
  picture: StoredProfilePicture | null;
}

/**
 * The shared user with a sport's own profile merged in, or null when there
 * is nothing to change (that sport was merged already)
 */
export function mergeSportProfile(
  current: SharedUser,
  own: SportProfile,
  newId: () => string,
  now: number
): SharedUser | null {
  if (current.profile?.merged.includes(own.sport)) return null;
  const { sport, user } = own;
  const profile: SharedProfile = current.profile
    ? { ...current.profile, merged: [...current.profile.merged] }
    : {
        id: user?.id ?? newId(),
        displayName: '',
        createdAt: user?.created_at ?? now,
        updatedAt: 0,
        idFrom: user ? sport : 'new',
        merged: [],
      };

  if (sport === 'archery' && user && profile.idFrom !== 'archery') {
    profile.id = user.id;
    profile.idFrom = 'archery';
    profile.createdAt = Math.min(profile.createdAt, user.created_at);
  }
  const name = user?.display_name.trim() ?? '';
  if (!profile.displayName.trim() && name) {
    profile.displayName = name;
    profile.updatedAt = user!.updated_at;
  }
  profile.merged.push(sport);

  return {
    profile,
    picture: current.picture ?? own.picture,
  };
}

// ---------------------------------------------------------------------------
// Importing a backup
// ---------------------------------------------------------------------------

/** What identifies a photo (a backup's carries its data as a data: URL) */
type PictureId = Pick<StoredProfilePicture, 'id' | 'updatedAt' | 'fileSize'>;

/** The name and photo on this device, or in a backup */
export interface ProfileFields<P extends PictureId = PictureId> {
  displayName: string;
  picture: P | null;
}

export function samePicture(a: PictureId, b: PictureId): boolean {
  return (
    a.id === b.id && a.updatedAt === b.updatedAt && a.fileSize === b.fileSize
  );
}

/**
 * How a backup's profile meets this device's:
 * - 'none': it adds nothing (none in the backup, or the same one);
 * - 'fill': it only fills what this device has not set (e.g. a new device);
 * - 'conflict': it has another name or photo than this device's, so the
 *   user chooses (keeping this device's is the default).
 */
export function profileImportKind(
  current: ProfileFields,
  incoming: ProfileFields
): 'none' | 'fill' | 'conflict' {
  const name = current.displayName.trim();
  const otherName = incoming.displayName.trim();
  if (
    (name && otherName && name !== otherName) ||
    (current.picture &&
      incoming.picture &&
      !samePicture(current.picture, incoming.picture))
  ) {
    return 'conflict';
  }
  if ((!name && otherName) || (!current.picture && incoming.picture)) {
    return 'fill';
  }
  return 'none';
}

/**
 * The shared user after importing a backup's profile. 'keep': the backup
 * fills only what this device has not set; 'backup': every field the backup
 * has replaces this device's. Either way a field the backup lacks (an older
 * backup, or no photo) never removes this device's, and the id stays this
 * device's.
 */
export function applyProfileImport(
  current: SharedUser,
  incoming: ProfileFields<StoredProfilePicture>,
  choice: 'keep' | 'backup',
  newId: () => string,
  now: number
): SharedUser {
  const profile: SharedProfile = current.profile
    ? { ...current.profile }
    : {
        id: newId(),
        displayName: '',
        createdAt: now,
        updatedAt: 0,
        idFrom: 'new',
        merged: [],
      };
  const name = incoming.displayName.trim();
  if (name && (choice === 'backup' || !profile.displayName.trim())) {
    if (name !== profile.displayName) profile.updatedAt = now;
    profile.displayName = name;
  }
  const picture =
    incoming.picture && (choice === 'backup' || !current.picture)
      ? incoming.picture
      : current.picture;
  return { profile, picture };
}
