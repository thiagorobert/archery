/**
 * Standard rounds, used as session presets.
 *
 * Every definition is checked against the World Archery rulebook, version
 * 2026-08-15 (effective 15 August 2026):
 * - Book 2 (Events), https://documents.worldarchery.sport/Rules/Rule_Book_versions/2026-08-15/EN/EN-Book_2_-_2026-08-15_Version.pdf
 *   - 4.5.1.1: rounds table (distance, face, number of arrows, divisions)
 *     and its footnotes 1 (single or triple 40 cm face is the organisers'
 *     choice outside International Events) and 2 (single or 6-ring 80 cm
 *     face likewise)
 *   - 7.2.3: face per distance and division (122 cm 10 rings for recurve and
 *     barebow at 70/60/50 m)
 *   - 7.2.2.3: compound scores only the inner 10 on 40 cm and 60 cm faces
 * - Book 3 (Target Archery), https://documents.worldarchery.sport/Rules/Rule_Book_versions/2026-08-15/EN/EN-Book_3_-_2026-08_15_Version.pdf
 *   - 10.1: ends of three or six arrows. The rulebook does not tie 6 to
 *     outdoor and 3 to indoor; that is the usual convention, and the one
 *     used here.
 *
 * Maximum scores are arrows x 10 (not stated in the rulebook).
 *
 * Not included:
 * - Vegas 300 (NFAA By-Laws Art. VI Part E; thevegasshoot.com/rules): it is
 *   shot at 20 yards (18.29 m), a distance the app does not have.
 * - WA 25 m (60 cm face): the app has no 60 cm face, and the 2026 rulebook
 *   does not pair 25 m with a face explicitly.
 */

import type { Distance, TargetSize } from '../types/archery';

export interface RoundDefinition {
  id: string;
  name: string;
  distance: Distance;
  targetSize: TargetSize;
  arrows: number;
  arrowsPerEnd: number;
  ends: number;
  maxScore: number;
  /** Who shoots it, per the rulebook */
  divisions: string;
  /** Standard round (rulebook) or a practice round derived from one */
  kind: 'standard' | 'practice';
  /** Rulebook reference */
  source: string;
  /** Caveats of the app's version of the round */
  note?: string;
}

function round(
  fields: Omit<RoundDefinition, 'ends' | 'maxScore'>
): RoundDefinition {
  return {
    ...fields,
    ends: fields.arrows / fields.arrowsPerEnd,
    maxScore: fields.arrows * 10,
  };
}

const WA_B2 = 'World Archery Rulebook Book 2 (2026-08-15)';

export const ROUNDS: RoundDefinition[] = [
  round({
    id: 'wa-18m',
    name: 'WA 18m (60 arrows)',
    distance: { value: 18, label: '18m' },
    targetSize: '40cm',
    arrows: 60,
    arrowsPerEnd: 3,
    divisions: 'All divisions (indoor)',
    kind: 'standard',
    source: `${WA_B2} 4.5.1.1 and footnote 1, 7.2.3`,
    note: 'Single 40 cm face (allowed outside International Events). Compound inner-10 scoring is not applied yet.',
  }),
  round({
    id: 'wa-70m-720',
    name: 'WA 720 at 70m',
    distance: { value: 70, label: '70m' },
    targetSize: '122cm',
    arrows: 72,
    arrowsPerEnd: 6,
    divisions: 'Recurve (senior, U21)',
    kind: 'standard',
    source: `${WA_B2} 4.5.1.1, 7.2.3`,
  }),
  round({
    id: 'wa-60m-720',
    name: 'WA 720 at 60m',
    distance: { value: 60, label: '60m' },
    targetSize: '122cm',
    arrows: 72,
    arrowsPerEnd: 6,
    divisions: 'Recurve U18 and 50+',
    kind: 'standard',
    source: `${WA_B2} 4.5.1.1, 7.2.3`,
  }),
  round({
    id: 'wa-50m-barebow-720',
    name: 'WA 720 at 50m (barebow)',
    distance: { value: 50, label: '50m' },
    targetSize: '122cm',
    arrows: 72,
    arrowsPerEnd: 6,
    divisions: 'Barebow',
    kind: 'standard',
    source: `${WA_B2} 4.5.1.1, 7.2.3`,
  }),
  round({
    id: 'wa-50m-compound-720',
    name: 'WA 720 at 50m (compound)',
    distance: { value: 50, label: '50m' },
    targetSize: '80cm',
    arrows: 72,
    arrowsPerEnd: 6,
    divisions: 'Compound',
    kind: 'standard',
    source: `${WA_B2} 4.5.1.1 and footnote 2`,
    note: 'Full 80 cm face (allowed outside International Events, which use the 6-ring face).',
  }),
  round({
    id: 'practice-18m-30',
    name: 'Practice: half 18m (30 arrows)',
    distance: { value: 18, label: '18m' },
    targetSize: '40cm',
    arrows: 30,
    arrowsPerEnd: 3,
    divisions: 'Practice',
    kind: 'practice',
    source: `Half of the WA 18m round (${WA_B2} 4.5.1.1)`,
  }),
  round({
    id: 'practice-70m-36',
    name: 'Practice: half 720 at 70m (36 arrows)',
    distance: { value: 70, label: '70m' },
    targetSize: '122cm',
    arrows: 36,
    arrowsPerEnd: 6,
    divisions: 'Practice',
    kind: 'practice',
    source: `Half of the WA 720 at 70m (${WA_B2} 4.5.1.1)`,
  }),
];

export const ROUND_IDS = ROUNDS.map((r) => r.id);

export function getRound(
  id: string | null | undefined
): RoundDefinition | null {
  if (!id) return null;
  return ROUNDS.find((r) => r.id === id) ?? null;
}
