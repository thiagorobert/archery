import { useRef, useState } from 'react';
import styled from 'styled-components';
import { LOCAL_DATA_NOTE } from '../localMode/persistence';
import {
  backupProfileKind,
  exportBackupFile,
  importBackup,
} from '../localMode/backup';
import { parseBackup } from '../localMode/backupFormat';
import { samePicture, type ProfileFields } from '../localMode/sharedProfile';
import { OTHER_APP } from '../sport/sport';

const Section = styled.div`
  padding: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: #f9fafb;
`;

const Title = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 8px 0;
`;

const Note = styled.p`
  margin: 0 0 12px 0;
  font-size: 13px;
  color: #4b5563;
`;

const Actions = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`;

const ActionButton = styled.button`
  padding: 8px 14px;
  border-radius: 6px;
  border: 1px solid #d1d5db;
  background: #ffffff;
  color: #1f2937;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: #f3f4f6;
  }

  &:disabled {
    opacity: 0.6;
    cursor: default;
  }
`;

const Status = styled.p<{ $error?: boolean }>`
  margin: 8px 0 0 0;
  font-size: 13px;
  color: ${(props) => (props.$error ? '#dc2626' : '#047857')};
`;

/**
 * Asked when a backup's profile is not the one on this device: which one
 * to keep (both apps use it)
 */
function profileQuestion(current: ProfileFields, incoming: ProfileFields) {
  const name = current.displayName.trim();
  const otherName = incoming.displayName.trim();
  const otherPhoto =
    !!current.picture &&
    !!incoming.picture &&
    !samePicture(current.picture, incoming.picture);
  const what =
    name && otherName && name !== otherName
      ? `the name “${otherName}” instead of “${name}”${otherPhoto ? ', and another photo' : ''}`
      : 'another photo';
  return `This backup's profile has ${what}. The name and photo are also used by ${OTHER_APP}.\n\nUse the backup's profile? Cancel keeps the one on this device.`;
}

/**
 * Local mode only (profile screen, and the darts menu): where the data
 * lives, and Export / Import of all of it as a JSON file.
 */
export function LocalDataSection() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<{
    message: string;
    error: boolean;
  } | null>(null);

  const handleExport = async () => {
    setBusy(true);
    setStatus(null);
    try {
      await exportBackupFile();
      setStatus({ message: 'Backup file downloaded.', error: false });
    } catch (error) {
      console.error('[LocalDataSection] Export failed:', error);
      setStatus({ message: 'Export failed.', error: true });
    } finally {
      setBusy(false);
    }
  };

  const handleFile = async (file: File) => {
    setStatus(null);
    let backup;
    try {
      backup = parseBackup(await file.text());
    } catch (error) {
      setStatus({
        message: error instanceof Error ? error.message : 'Invalid file.',
        error: true,
      });
      return;
    }
    const sessions = backup.data.sessions.length;
    if (
      !window.confirm(
        `Replace all data on this device with this backup (${sessions} session${sessions === 1 ? '' : 's'})? Data not in the backup will be lost.`
      )
    ) {
      return;
    }
    setBusy(true);
    try {
      // The name and photo are shared with the other app: keep this
      // device's unless the user picks the backup's
      const { kind, current, incoming } = await backupProfileKind(backup);
      const profile =
        kind === 'conflict' &&
        window.confirm(profileQuestion(current, incoming))
          ? 'backup'
          : 'keep';
      await importBackup(backup, { profile });
      // Start over from the imported data
      window.location.reload();
    } catch (error) {
      console.error('[LocalDataSection] Import failed:', error);
      setStatus({
        message: error instanceof Error ? error.message : 'Import failed.',
        error: true,
      });
      setBusy(false);
    }
  };

  return (
    <Section data-testid="local-data-section">
      <Title>Your data</Title>
      <Note>{LOCAL_DATA_NOTE}</Note>
      <Actions>
        <ActionButton
          type="button"
          onClick={handleExport}
          disabled={busy}
          data-testid="export-data-button"
        >
          Export data
        </ActionButton>
        <ActionButton
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={busy}
          data-testid="import-data-button"
        >
          Import data
        </ActionButton>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          style={{ display: 'none' }}
          data-testid="import-data-input"
          onChange={(event) => {
            const file = event.target.files?.[0];
            event.target.value = '';
            if (file) void handleFile(file);
          }}
        />
      </Actions>
      {status && (
        <Status $error={status.error} role="status">
          {status.message}
        </Status>
      )}
    </Section>
  );
}
