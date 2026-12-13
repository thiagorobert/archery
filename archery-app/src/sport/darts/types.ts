/**
 * The darts view of the local backend's sessions: the same objects, with the
 * optional darts fields (shared/types/darts.ts) the backend keeps on them.
 */
import type { ArrowHit, End, Session } from '../../types/api';
import type { DartInfo, GameConfig, VisitInfo } from '@shared/types/darts';

export type { DartInfo, GameConfig, VisitInfo };

export type DartArrow = ArrowHit & { dart?: DartInfo };

export type Visit = Omit<End, 'arrows'> & {
  arrows: DartArrow[];
  visit?: VisitInfo;
};

export type DartsSession = Omit<Session, 'ends'> & {
  ends: Visit[];
  game?: GameConfig;
};
