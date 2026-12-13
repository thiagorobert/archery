/**
 * Backup validation (local mode import): a file is checked completely before
 * anything is written, and a bad file is rejected with a readable message.
 */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { BACKUP_FORMAT, BACKUP_VERSION, parseBackup } from './backupFormat';
import { storageNamesFor } from '../sport/sport';

const PNG = 'data:image/png;base64,iVBORw0KGgo=';

function validBackup() {
  return {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    exportedAt: '2026-12-09T10:00:00.000Z',
    data: {
      user: {
        id: 'u1',
        display_name: 'Kim',
        default_bow_type: 'recurve',
        default_distance: '18m',
        default_target_size: '40cm',
        created_at: 1,
        updated_at: 2,
      },
      sessions: [
        {
          id: 's1',
          start_time: 10,
          end_time: null,
          total_score: 9,
          arrow_count: 1,
          x_count: 0,
          ten_count: 0,
          average: 9,
          is_complete: false,
          created_at: 10,
          seq: 1,
        },
      ],
      ends: [
        {
          id: 'e1',
          session_id: 's1',
          end_number: 1,
          end_total: 9,
          num_arrows: 0,
          target_size: '40cm',
          distance: '18m',
          bow_type: 'recurve',
          created_at: 11,
          seq: 2,
        },
      ],
      arrows: [
        {
          id: 'a1',
          end_id: 'e1',
          x_coord: 0.1,
          y_coord: -0.2,
          score: 9,
          is_x_ring: false,
          is_miss: false,
          hit_timestamp: 12,
          created_at: 12,
          seq: 3,
        },
      ],
      seq: 4,
    },
    profilePicture: {
      id: 'current',
      dataUrl: PNG,
      mimeType: 'image/png',
      fileSize: 8,
      width: 1,
      height: 1,
      createdAt: 1,
      updatedAt: 1,
    },
    endPictures: [
      {
        id: 'p1',
        endId: 'e1',
        sessionId: 's1',
        dataUrl: PNG,
        mimeType: 'image/png',
        fileSize: 8,
        createdAt: 13,
        isSynced: true,
      },
    ],
  };
}

type Backup = ReturnType<typeof validBackup>;

function rejects(edit: (backup: Backup) => void, message: RegExp): void {
  const backup = validBackup();
  edit(backup);
  assert.throws(() => parseBackup(JSON.stringify(backup)), message);
}

describe('parseBackup', () => {
  it('accepts a valid backup, with or without pictures and user', () => {
    const parsed = parseBackup(JSON.stringify(validBackup()));
    assert.equal(parsed.data.arrows[0]!.score, 9);
    assert.equal(parsed.endPictures.length, 1);

    const bare = validBackup() as Partial<Backup> & {
      data: { user: unknown };
      profilePicture: unknown;
    };
    bare.data.user = null;
    bare.profilePicture = null;
    delete bare.endPictures;
    const parsedBare = parseBackup(JSON.stringify(bare));
    assert.equal(parsedBare.data.user, null);
    assert.equal(parsedBare.profilePicture, null);
    assert.deepEqual(parsedBare.endPictures, []);
  });

  it('keeps the shared user; older backups have none', () => {
    // validBackup is a backup from before the user was shared
    assert.equal(parseBackup(JSON.stringify(validBackup())).sharedUser, null);
    const shared = {
      id: 'u1',
      displayName: 'Kim',
      createdAt: 1,
      updatedAt: 2,
    };
    const withUser = { ...validBackup(), sharedUser: shared };
    assert.deepEqual(parseBackup(JSON.stringify(withUser)).sharedUser, shared);
    assert.equal(
      parseBackup(JSON.stringify({ ...validBackup(), sharedUser: null }))
        .sharedUser,
      null
    );
    for (const [field, value] of [
      ['id', ''],
      ['displayName', 5],
      ['updatedAt', 'now'],
    ] as const) {
      assert.throws(
        () =>
          parseBackup(
            JSON.stringify({
              ...validBackup(),
              sharedUser: { ...shared, [field]: value },
            })
          ),
        new RegExp(`sharedUser\\.${field}`)
      );
    }
  });

  it('keeps the round of a session; older backups have none', () => {
    // validBackup's session has no round_id, like a backup from before rounds
    assert.equal(
      parseBackup(JSON.stringify(validBackup())).data.sessions[0]!.round_id,
      undefined
    );
    const withRound = validBackup();
    (withRound.data.sessions[0] as Record<string, unknown>).round_id = 'wa-18m';
    assert.equal(
      parseBackup(JSON.stringify(withRound)).data.sessions[0]!.round_id,
      'wa-18m'
    );
    rejects((b) => {
      (b.data.sessions[0] as Record<string, unknown>).round_id = 7;
    }, /sessions\[0\]\.round_id/);
  });

  it('rejects files that are not backups', () => {
    assert.throws(() => parseBackup('not json'), /not valid JSON/);
    assert.throws(() => parseBackup('null'), /not an AIrcherlog backup/);
    assert.throws(() => parseBackup('[]'), /not an AIrcherlog backup/);
    rejects((b) => {
      (b as { format: string }).format = 'something-else';
    }, /not an AIrcherlog backup/);
  });

  it("rejects the other sport's backups (shared origin, separate data)", () => {
    assert.equal(BACKUP_FORMAT, storageNamesFor('archery').backupFormat);
    rejects((b) => {
      (b as { format: string }).format = storageNamesFor('darts').backupFormat;
    }, /not an AIrcherlog backup/);
  });

  it('checks the version', () => {
    rejects((b) => {
      b.version = BACKUP_VERSION + 1;
    }, /newer version of the app/);
    rejects((b) => {
      b.version = 0;
    }, /damaged \(version is missing or invalid\)/);
    rejects((b) => {
      (b as { version: unknown }).version = '1';
    }, /damaged \(version is missing or invalid\)/);
  });

  it('checks the required fields of every record type', () => {
    rejects((b) => {
      delete (b.data as Partial<Backup['data']>).sessions;
    }, /damaged \(sessions is missing\)/);
    rejects((b) => {
      delete (b.data.arrows[0] as Partial<Backup['data']['arrows'][0]>).score;
    }, /damaged \(arrows\[0\]\.score is missing or invalid\)/);
    rejects((b) => {
      b.data.arrows[0]!.score = 11;
    }, /arrows\[0\]\.score/);
    rejects((b) => {
      (b.data.arrows[0] as { created_at: unknown }).created_at = '2026';
    }, /arrows\[0\]\.created_at/);
    rejects((b) => {
      (b.data.ends[0] as { bow_type: string }).bow_type = 'crossbow';
    }, /ends\[0\]\.bow_type/);
    rejects((b) => {
      (b.data.sessions[0] as { is_complete: unknown }).is_complete = 1;
    }, /sessions\[0\]\.is_complete/);
    rejects((b) => {
      (b.data.user as { default_target_size: string }).default_target_size =
        '60cm';
    }, /user\.default_target_size/);
    rejects((b) => {
      (b.data as { seq: unknown }).seq = null;
    }, /seq is missing or invalid/);
    rejects((b) => {
      b.profilePicture.dataUrl = 'https://example.com/x.png';
    }, /profilePicture\.dataUrl/);
    rejects((b) => {
      delete (b.endPictures[0] as Partial<Backup['endPictures'][0]>).endId;
    }, /endPictures\[0\]\.endId/);
  });

  it('checks ids and references', () => {
    rejects((b) => {
      b.data.arrows.push({ ...b.data.arrows[0]! });
    }, /arrows\[1\]\.id is a duplicate/);
    rejects((b) => {
      b.data.ends[0]!.session_id = 'nope';
    }, /ends\[0\] refers to a missing session/);
    rejects((b) => {
      b.data.arrows[0]!.end_id = 'nope';
    }, /arrows\[0\] refers to a missing end/);
  });
});
