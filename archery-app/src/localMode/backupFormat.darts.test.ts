/**
 * The darts build's backups (VITE_SPORT=darts): their own format id, darts
 * scores (up to 60) and the darts fields. Each test file runs in its own
 * process, so this one can be the darts build.
 */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

(globalThis as { __SPORT__?: string }).__SPORT__ = 'darts';
const { BACKUP_FORMAT, BACKUP_VERSION, parseBackup } = await import(
  './backupFormat'
);
const { SPORT, storageNamesFor } = await import('../sport/sport');

function dartsBackup() {
  return {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    exportedAt: '2026-12-09T10:00:00.000Z',
    data: {
      user: null,
      sessions: [
        {
          id: 's1',
          start_time: 10,
          end_time: null,
          total_score: 0,
          arrow_count: 0,
          x_count: 0,
          ten_count: 0,
          average: 0,
          is_complete: false,
          created_at: 10,
          seq: 1,
          game: { mode: 'x01', start: 501, doubleIn: false, doubleOut: true },
        },
      ],
      ends: [
        {
          id: 'e1',
          session_id: 's1',
          end_number: 1,
          end_total: 0,
          num_arrows: 0,
          target_size: '40cm',
          distance: '18m',
          bow_type: 'recurve',
          created_at: 11,
          seq: 2,
          visit: {
            scored: 110,
            remainingBefore: 501,
            remainingAfter: 391,
            bust: false,
            checkout: false,
          },
        },
      ],
      arrows: [
        {
          id: 'a1',
          end_id: 'e1',
          x_coord: 0.1,
          y_coord: -10.3,
          score: 60,
          is_x_ring: false,
          is_miss: false,
          hit_timestamp: 12,
          created_at: 12,
          seq: 3,
          dart: {
            segment: 20,
            multiplier: 3,
            aim: { segment: 20, multiplier: 3 },
          },
        },
        {
          id: 'a2',
          end_id: 'e1',
          x_coord: 0,
          y_coord: 0,
          score: 50,
          is_x_ring: false,
          is_miss: false,
          hit_timestamp: 13,
          created_at: 13,
          seq: 4,
          dart: { segment: 25, multiplier: 2, aim: null, edited: true },
        },
      ],
      seq: 5,
    },
    profilePicture: null,
    endPictures: [],
  };
}

type Backup = ReturnType<typeof dartsBackup>;

function rejects(change: (b: Backup) => void, message: RegExp) {
  const backup = dartsBackup();
  change(backup);
  assert.throws(() => parseBackup(JSON.stringify(backup)), message);
}

describe('parseBackup (darts build)', () => {
  it('is the darts build, with its own format id', () => {
    assert.equal(SPORT, 'darts');
    assert.equal(BACKUP_FORMAT, 'aircherlog-darts-local-backup');
    assert.equal(BACKUP_FORMAT, storageNamesFor('darts').backupFormat);
  });

  it('accepts a darts backup with games, visits and darts', () => {
    const parsed = parseBackup(JSON.stringify(dartsBackup()));
    assert.deepEqual(parsed.data, dartsBackup().data);
    assert.equal(parsed.format, BACKUP_FORMAT);
  });

  it('accepts darts without the darts fields (older darts data)', () => {
    const backup = dartsBackup() as unknown as {
      data: {
        sessions: Record<string, unknown>[];
        ends: Record<string, unknown>[];
        arrows: Record<string, unknown>[];
      };
    };
    delete backup.data.sessions[0]!.game;
    delete backup.data.ends[0]!.visit;
    delete backup.data.arrows[0]!.dart;
    assert.doesNotThrow(() => parseBackup(JSON.stringify(backup)));
  });

  it("accepts a cricket game: its players and each visit's player and marks", () => {
    const backup = dartsBackup() as unknown as {
      data: {
        sessions: Record<string, unknown>[];
        ends: Record<string, unknown>[];
      };
    };
    backup.data.sessions[0]!.game = {
      mode: 'cricket',
      players: ['You', 'Bob'],
    };
    backup.data.ends[0]!.visit = { player: 1, scored: 20, marks: 4 };
    // The longest name the app keeps
    const longest = dartsBackup() as typeof backup;
    longest.data.sessions[0]!.game = {
      mode: 'cricket',
      players: ['x'.repeat(20), 'Bob'],
    };
    assert.doesNotThrow(() => parseBackup(JSON.stringify(longest)));
    const parsed = parseBackup(JSON.stringify(backup));
    assert.deepEqual(parsed.data.sessions[0]!.game, {
      mode: 'cricket',
      players: ['You', 'Bob'],
    });
    assert.deepEqual(parsed.data.ends[0]!.visit, {
      player: 1,
      scored: 20,
      marks: 4,
    });
  });

  it('rejects a cricket game without 1-4 named players, or a bad visit player', () => {
    for (const players of [
      [],
      ['A', 'B', 'C', 'D', 'E'],
      [7],
      undefined,
      // Names: 1-20 characters, like the app's
      ['You', ''],
      ['You', '   '],
      ['x'.repeat(21)],
    ]) {
      rejects((b) => {
        b.data.sessions[0]!.game = { mode: 'cricket', players } as never;
      }, /sessions\[0\]\.game is missing or invalid/);
    }
    for (const player of [-1, 4, 1.5, '1']) {
      rejects((b) => {
        b.data.ends[0]!.visit = { scored: 0, player } as never;
      }, /ends\[0\]\.visit is missing or invalid/);
    }
  });

  it("rejects archery backups (the other sport's data)", () => {
    rejects((b) => {
      b.format = storageNamesFor('archery').backupFormat;
    }, /not a Darts backup/);
  });

  it('checks darts scores and fields', () => {
    rejects((b) => {
      b.data.arrows[0]!.score = 61;
    }, /arrows\[0\]\.score is missing or invalid/);
    rejects((b) => {
      b.data.arrows[0]!.score = 57;
    }, /arrows\[0\]\.score does not match its dart/);
    rejects((b) => {
      b.data.arrows[1]!.dart = { segment: 25, multiplier: 3 } as never;
    }, /arrows\[1\]\.dart is missing or invalid/);
    rejects((b) => {
      b.data.arrows[0]!.dart = { segment: 0, multiplier: 1 } as never;
    }, /arrows\[0\]\.dart is missing or invalid/);
    rejects((b) => {
      b.data.arrows[0]!.dart!.aim = { segment: 21, multiplier: 1 };
    }, /arrows\[0\]\.dart is missing or invalid/);
    rejects((b) => {
      b.data.sessions[0]!.game = { mode: 'x01', start: 401 } as never;
    }, /sessions\[0\]\.game is missing or invalid/);
    rejects((b) => {
      b.data.ends[0]!.visit = { scored: 'lots' } as never;
    }, /ends\[0\]\.visit is missing or invalid/);
  });
});
