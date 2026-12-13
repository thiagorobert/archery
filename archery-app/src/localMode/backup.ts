/**
 * Local mode backup for this app: export all data on this device to a JSON
 * file, and import such a file (replacing this sport's data on this device).
 * What the file holds and the import rules are in backupCore.ts.
 */
import { localBackend, newId } from './backendInstance';
import type { LocalBackup } from './backupFormat';
import * as core from './backupCore';
import { loadProfilePicture } from './indexedDbStore';
import { readSharedUser, updateSharedUser } from './sharedUser';
import {
  getAllPicturesOffline,
  replaceOfflineData,
} from '../utils/offlineStorage';
import { STORAGE } from '../sport/sport';

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

async function dataUrlToBlob(dataUrl: string): Promise<Blob> {
  return (await fetch(dataUrl)).blob();
}

/** This app's storage, for backupCore */
function storage(): core.BackupStorage {
  return {
    backend: localBackend(),
    readSharedUser,
    updateSharedUser,
    loadSportPicture: loadProfilePicture,
    getEndPictures: getAllPicturesOffline,
    replaceEndPictures: replaceOfflineData,
    toDataUrl: blobToDataUrl,
    toBlob: dataUrlToBlob,
    newId,
    now: () => Date.now(),
  };
}

/** Download the backup as aircherlog-backup-YYYY-MM-DD.json (darts-backup-… for darts) */
export async function exportBackupFile(): Promise<void> {
  const backup = await core.buildBackup(storage());
  const blob = new Blob([JSON.stringify(backup)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${STORAGE.backupFilePrefix}-${backup.exportedAt.slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

/** How the backup's profile meets this device's (backupCore) */
export function backupProfileKind(backup: LocalBackup) {
  return core.backupProfileKind(storage(), backup);
}

/** Import the backup (backupCore.importBackup) */
export function importBackup(
  backup: LocalBackup,
  options: { profile?: 'keep' | 'backup' } = {}
): Promise<void> {
  return core.importBackup(storage(), backup, options);
}
