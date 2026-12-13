/**
 * Local mode backup file format, and its validation on import.
 *
 * Pure (no DOM or IndexedDB): parseBackup checks the whole file, every record
 * and every reference, before anything is written, and throws an Error whose
 * message can be shown to the user as is.
 */
import type {
  LocalArrowRow,
  LocalData,
  LocalEndRow,
  LocalSessionRow,
  LocalUserRow,
} from '@shared/localBackend/localBackend';
import { BOW_TYPES, TARGET_SIZES } from '@shared/constants/archery';
import { MAX_PLAYERS, PLAYER_NAME_MAX_LENGTH } from '@shared/constants/darts';
import type { StoredProfilePicture } from './indexedDbStore';
import type { OfflinePicture } from '../utils/offlineStorage';
import { IS_DARTS, STORAGE } from '../sport/sport';

/** Per sport: an archery backup never imports into darts, or the reverse */
export const BACKUP_FORMAT = STORAGE.backupFormat;
export const BACKUP_VERSION = 1;

export type WithDataUrl<T> = Omit<T, 'blob'> & { dataUrl: string };

/**
 * The user archery and darts share on the device (sharedProfile.ts): its id
 * and name. Its photo is the backup's profilePicture.
 */
interface BackupSharedUser {
  id: string;
  displayName: string;
  createdAt: number;
  updatedAt: number;
}

export interface LocalBackup {
  format: string;
  version: number;
  exportedAt: string;
  /** This sport's rows; data.user.display_name repeats the shared name */
  data: LocalData;
  /** Null in backups made before the user was shared by both apps */
  sharedUser: BackupSharedUser | null;
  /** The shared user's photo (before sharing: this sport's) */
  profilePicture: WithDataUrl<StoredProfilePicture> | null;
  endPictures: WithDataUrl<OfflinePicture>[];
}

/** Thrown for a file that is not a usable backup */
class BackupError extends Error {}

type Check = (value: unknown) => boolean;

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);
const string: Check = (v) => typeof v === 'string';
const id: Check = (v) => typeof v === 'string' && v.length > 0;
const number: Check = (v) => typeof v === 'number' && Number.isFinite(v);
const count: Check = (v) => Number.isInteger(v) && (v as number) >= 0;
const boolean: Check = (v) => typeof v === 'boolean';
const nullableNumber: Check = (v) => v === null || number(v);
const optionalNumber: Check = (v) => v === undefined || number(v);
// Absent in backups made before rounds existed
const optionalNullableString: Check = (v) =>
  v === undefined || v === null || string(v);
const oneOf =
  (values: readonly string[]): Check =>
  (v) =>
    typeof v === 'string' && values.includes(v);
const bowType = oneOf(BOW_TYPES);
const targetSize = oneOf(TARGET_SIZES);
const distance: Check = (v) => typeof v === 'string' && /\d/.test(v);
const score: Check = (v) =>
  Number.isInteger(v) && (v as number) >= 0 && (v as number) <= 10;
const optionalBoolean: Check = (v) => v === undefined || boolean(v);
const optionalCount: Check = (v) => v === undefined || count(v);

// Darts fields (shared/types/darts.ts), optional on every row
const SEGMENTS = new Set([...Array.from({ length: 21 }, (_, i) => i), 25]);
const bed = (
  v: unknown
): v is Record<string, unknown> & { segment: number; multiplier: number } =>
  isObject(v) &&
  SEGMENTS.has(v.segment as number) &&
  [0, 1, 2, 3].includes(v.multiplier as number) &&
  // A miss is segment 0 with multiplier 0, and the bull has no treble
  (v.segment === 0) === (v.multiplier === 0) &&
  !(v.segment === 25 && v.multiplier === 3);
const dartInfo: Check = (v) =>
  v === undefined ||
  (bed(v) &&
    (v.aim === undefined ||
      v.aim === null ||
      (bed(v.aim) && v.aim.multiplier > 0)) &&
    optionalBoolean((v as Record<string, unknown>).edited));
// Cricket: 1-4 named players (pass-and-play); a visit records its player
const visitInfo: Check = (v) =>
  v === undefined ||
  (isObject(v) &&
    number(v.scored) &&
    optionalCount(v.remainingBefore) &&
    optionalCount(v.remainingAfter) &&
    optionalBoolean(v.bust) &&
    optionalBoolean(v.checkout) &&
    (v.player === undefined ||
      (count(v.player) && (v.player as number) < MAX_PLAYERS)) &&
    optionalCount(v.marks));
const players: Check = (v) =>
  Array.isArray(v) &&
  v.length >= 1 &&
  v.length <= MAX_PLAYERS &&
  v.every(
    (name) =>
      typeof name === 'string' &&
      name.trim() !== '' &&
      name.length <= PLAYER_NAME_MAX_LENGTH
  );
const gameConfig: Check = (v) =>
  v === undefined ||
  (isObject(v) &&
    (v.mode === 'practice' ||
      (v.mode === 'x01' &&
        (v.start === 301 || v.start === 501) &&
        boolean(v.doubleIn) &&
        boolean(v.doubleOut)) ||
      (v.mode === 'cricket' && players(v.players))));
// FileReader's data: URL (the type is whatever the picture's blob had)
const dataUrl: Check = (v) =>
  typeof v === 'string' && /^data:[^,]*;base64,/.test(v);

type Shape<T> = Record<keyof T, Check>;

const USER: Shape<LocalUserRow> = {
  id,
  display_name: string,
  default_bow_type: bowType,
  default_distance: distance,
  default_target_size: targetSize,
  created_at: number,
  updated_at: number,
};

const SESSION: Shape<Omit<LocalSessionRow, 'game'>> = {
  id,
  start_time: number,
  end_time: nullableNumber,
  total_score: number,
  arrow_count: count,
  x_count: count,
  ten_count: count,
  average: number,
  is_complete: boolean,
  round_id: optionalNullableString,
  created_at: number,
  seq: number,
};

const END: Shape<Omit<LocalEndRow, 'visit'>> = {
  id,
  session_id: id,
  end_number: count,
  end_total: number,
  num_arrows: count,
  target_size: targetSize,
  distance,
  bow_type: bowType,
  created_at: number,
  seq: number,
};

const ARROW: Shape<Omit<LocalArrowRow, 'dart'>> = {
  id,
  end_id: id,
  x_coord: number,
  y_coord: number,
  score,
  is_x_ring: boolean,
  is_miss: boolean,
  hit_timestamp: number,
  created_at: number,
  seq: number,
};

/**
 * Darts rows: scores up to 60 (T20), a dart's score must match its bed, and
 * the darts fields are checked when present
 */
const DARTS_SESSION: Shape<LocalSessionRow> = { ...SESSION, game: gameConfig };
const DARTS_END: Shape<LocalEndRow> = { ...END, visit: visitInfo };
const DARTS_ARROW: Shape<LocalArrowRow> = {
  ...ARROW,
  score: (v) =>
    Number.isInteger(v) && (v as number) >= 0 && (v as number) <= 60,
  dart: dartInfo,
};

const SHARED_USER: Shape<BackupSharedUser> = {
  id,
  displayName: string,
  createdAt: number,
  updatedAt: number,
};

const PROFILE_PICTURE: Shape<WithDataUrl<StoredProfilePicture>> = {
  id,
  dataUrl,
  mimeType: string,
  fileSize: number,
  width: number,
  height: number,
  createdAt: number,
  updatedAt: number,
};

const END_PICTURE: Shape<WithDataUrl<OfflinePicture>> = {
  id,
  endId: id,
  sessionId: id,
  dataUrl,
  mimeType: string,
  fileSize: number,
  width: optionalNumber,
  height: optionalNumber,
  createdAt: number,
  isSynced: (v) => v === undefined || boolean(v),
};

function damaged(where: string): never {
  throw new BackupError(`This backup is damaged (${where}).`);
}

function checkRecord<T>(value: unknown, shape: Shape<T>, where: string): T {
  if (!isObject(value)) damaged(`${where} is not a record`);
  for (const [field, check] of Object.entries(shape) as [string, Check][]) {
    if (!check(value[field]))
      damaged(`${where}.${field} is missing or invalid`);
  }
  return value as T;
}

function checkRows<T extends { id: string }>(
  value: unknown,
  shape: Shape<T>,
  name: string
): T[] {
  if (!Array.isArray(value)) damaged(`${name} is missing`);
  const seen = new Set<string>();
  return value.map((row, i) => {
    const checked = checkRecord(row, shape, `${name}[${i}]`);
    if (seen.has(checked.id)) damaged(`${name}[${i}].id is a duplicate`);
    seen.add(checked.id);
    return checked;
  });
}

function checkData(value: unknown): LocalData {
  if (!isObject(value)) damaged('data is missing');
  // Build-time constant: the other sport's checks are dropped
  const darts = IS_DARTS;
  const user =
    value.user === null || value.user === undefined
      ? null
      : checkRecord(value.user, USER, 'user');
  const sessions = checkRows(
    value.sessions,
    (darts ? DARTS_SESSION : SESSION) as Shape<LocalSessionRow>,
    'sessions'
  );
  const ends = checkRows(
    value.ends,
    (darts ? DARTS_END : END) as Shape<LocalEndRow>,
    'ends'
  );
  const arrows = checkRows(
    value.arrows,
    (darts ? DARTS_ARROW : ARROW) as Shape<LocalArrowRow>,
    'arrows'
  );
  if (darts) {
    arrows.forEach((arrow, i) => {
      if (
        arrow.dart &&
        arrow.dart.segment * arrow.dart.multiplier !== arrow.score
      ) {
        damaged(`arrows[${i}].score does not match its dart`);
      }
    });
  }
  if (!Number.isInteger(value.seq) || (value.seq as number) < 1) {
    damaged('seq is missing or invalid');
  }

  // Every end belongs to a session, every arrow to an end
  const sessionIds = new Set(sessions.map((s) => s.id));
  ends.forEach((end, i) => {
    if (!sessionIds.has(end.session_id)) {
      damaged(`ends[${i}] refers to a missing session`);
    }
  });
  const endIds = new Set(ends.map((e) => e.id));
  arrows.forEach((arrow, i) => {
    if (!endIds.has(arrow.end_id)) {
      damaged(`arrows[${i}] refers to a missing end`);
    }
  });

  return { user, sessions, ends, arrows, seq: value.seq as number };
}

/**
 * Parse and check a backup file; throws a readable Error if it is not one.
 * Only this build's sport's backups are accepted.
 */
export function parseBackup(text: string): LocalBackup {
  const format = BACKUP_FORMAT;
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new BackupError('This file is not valid JSON.');
  }
  if (!isObject(parsed) || parsed.format !== format) {
    throw new BackupError(
      IS_DARTS
        ? 'This file is not a Darts backup.'
        : 'This file is not an AIrcherlog backup.'
    );
  }
  const { version } = parsed;
  if (
    typeof version !== 'number' ||
    !Number.isInteger(version) ||
    version < 1
  ) {
    damaged('version is missing or invalid');
  }
  if (version > BACKUP_VERSION) {
    throw new BackupError(
      'This backup was made by a newer version of the app. Update the app and try again.'
    );
  }

  const data = checkData(parsed.data);
  const sharedUser =
    parsed.sharedUser === null || parsed.sharedUser === undefined
      ? null
      : checkRecord(parsed.sharedUser, SHARED_USER, 'sharedUser');
  const profilePicture =
    parsed.profilePicture === null || parsed.profilePicture === undefined
      ? null
      : checkRecord(parsed.profilePicture, PROFILE_PICTURE, 'profilePicture');
  const endPictures =
    parsed.endPictures === undefined
      ? []
      : checkRows(parsed.endPictures, END_PICTURE, 'endPictures');

  return {
    format,
    version,
    exportedAt: String(parsed.exportedAt ?? ''),
    data,
    sharedUser,
    profilePicture,
    endPictures,
  };
}
