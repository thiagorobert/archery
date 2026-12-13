import React, { useEffect, useMemo, useRef, useState } from 'react';
import styled, { createGlobalStyle, keyframes } from 'styled-components';
import { Dartboard, type BoardDart } from './Dartboard';
import { CricketScoreboard } from './CricketScoreboard';
import { playerColor } from './players';
import { BedPicker } from './BedPicker';
import { DartsMenu } from './DartsMenu';
import { DartsStats } from './DartsStats';
import { GameSetup } from './GameSetup';
import { useDarts } from './useDarts';
import { useSoloBest } from './useSoloBest';
import { useMedia } from './useMedia';
import { useVisitPictures } from './useVisitPictures';
import { visitCaption, visitsWithPhotos } from './visitPhotos';
import { DARTS_PER_VISIT, bedOf, lastDart } from './visits';
import { gameName, gameView } from './game';
import { dartsStats } from './stats';
import { plural, soloBestText } from './history';
import { bedLabel, type Bed } from './board';
import type { DartArrow, DartsSession, Visit, VisitInfo } from './types';
import { CenteredMessage } from '../../components/CenteredMessage';
import { ProfileButton } from '../../components/ProfileButton';
import { UserProfileModal } from '../../components/UserProfileModal';
import { LOCAL_NOTE_SPACE } from '../../components/LocalModeNote';
import {
  SHORT_LANDSCAPE,
  sideColumnOnShortLandscape,
  targetArea,
  viewportScreen,
} from '../../components/fitScreen';
import { useEndPicture } from '../../hooks/useEndPicture';
import { PhotoStrip } from '../../components/photos/PhotoStrip';
import { PhotoViewer } from '../../components/photos/PhotoViewer';
import { galleryOf, indexOfPhoto } from '../../components/photos/gallery';
import {
  Button,
  Card,
  FullWidthRoot,
  GREEN,
  Page,
  Row,
  Slot,
  Subtitle,
  Title,
} from './ui';

const LastDart = styled.div`
  font-size: 32px;
  font-weight: 800;
  min-width: 90px;
  color: ${GREEN};

  @media ${SHORT_LANDSCAPE} {
    font-size: 24px;
    min-width: 50px;
  }
`;

const Strip = styled.div`
  display: flex;
  gap: 6px;
  align-items: center;
  font-size: 15px;
  color: #374151;
`;

const Remaining = styled.div`
  font-size: 44px;
  font-weight: 800;
  line-height: 1;
  color: #111827;

  @media ${SHORT_LANDSCAPE} {
    font-size: 30px;
  }
`;

const Hint = styled.div`
  font-size: 15px;
  font-weight: 600;
  color: ${GREEN};
`;

const Badge = styled.span<{ $tone: 'bust' | 'win' }>`
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 700;
  color: #ffffff;
  background: ${(p) => (p.$tone === 'bust' ? '#dc2626' : GREEN)};
`;

const Controls = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: center;
`;

// Phones turned sideways: the cards and buttons in a side column beside the
// board. Practice and x01: wider than archery's (three cards and four
// buttons), so the board's column is about the board's own square (one screen
// tall). Cricket: narrower, the board's column also holds the scoreboard.
// Written for <html> (the screen's horizontal padding is --darts-pad-x).
const CONTENT_WIDTH = '(100vw - 2 * var(--darts-pad-x))';
const SIDE_COLUMN = `max(min(240px, ${CONTENT_WIDTH} * 0.5), ${CONTENT_WIDTH} * 0.42, min(100vw - 100dvh - 20px, 520px))`;
const SIDE_COLUMN_CRICKET = 'clamp(200px, 30vw, 280px)';

// The side column's width, and the local data note's place: under the side
// column (as wide as it), not over the board, which keeps the whole height.
// On <html> while the game screen shows, so the note (rendered outside the
// screen) gets them too.
const SideColumnNote = createGlobalStyle<{ $cricket: boolean }>`
  @media ${SHORT_LANDSCAPE} {
    :root {
      --darts-pad-x: 16px;
      --darts-side: ${(p) => (p.$cricket ? SIDE_COLUMN_CRICKET : SIDE_COLUMN)};
      --local-note-left: auto;
      --local-note-right: var(--darts-pad-x);
      --local-note-transform: none;
      --local-note-width: var(--darts-side);
      --local-note-max-width: none;
    }
  }

  @media ${SHORT_LANDSCAPE} and (max-width: 768px) {
    :root {
      --darts-pad-x: 8px;
    }
  }
`;

// The game screen fits one viewport like the archery practice screen (see
// fitScreen.ts): the cards and the action bar take their natural height and
// the board gets the rest; on phones turned sideways the cards and action bar
// move to a side column. While the local data note shows (first visit, local
// mode), the bottom padding keeps the board and buttons clear of it; in the
// side column layout only the side column keeps clear of it (see ActionBar).
const GameScreen = styled.div`
  ${viewportScreen}
  --pad-y: 12px;
  --pad-bottom: max(var(--pad-y), var(${LOCAL_NOTE_SPACE}, 0px));
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: var(--pad-y) 16px var(--pad-bottom);
  background: #f8f9fa;

  @media (max-width: 768px) {
    --pad-y: 8px;
    padding: var(--pad-y) 8px var(--pad-bottom);
    gap: 8px;
  }

  ${sideColumnOnShortLandscape}

  @media ${SHORT_LANDSCAPE} {
    --pad-bottom: var(--pad-y);
    gap: 6px 8px;
    grid-template-columns: minmax(0, 1fr) var(--darts-side);
  }
`;

// Desktop sizes (not phones, not short landscape windows). In a window
// taller than wide the board is never taller than the window is wide, and
// the cards, board and buttons stay together as a centred group (auto
// margins, so nothing is clipped when it overflows) rather than leaving a
// wide empty band above and below the board. In a landscape window the board
// takes all the height and there is no spare space. Phones keep the archery
// layout: cards at the top, buttons at the bottom, board centred between.
const DESKTOP = '(min-width: 769px) and (min-height: 501px)';

const GameHeader = styled.div`
  grid-area: header;
  flex: none;
  width: 100%;
  max-width: 820px;
  display: flex;
  flex-direction: column;
  gap: inherit;

  @media ${DESKTOP} {
    margin-top: auto;
  }

  /* The smallest phones: room for the game's name beside three buttons */
  @media (max-width: 360px) {
    h1 {
      font-size: 18px;
    }
  }

  /* Side column: compact cards, so they and the buttons fit beside the
     board (and above the note) on the shortest phones */
  @media ${SHORT_LANDSCAPE} {
    gap: 6px;

    > * {
      padding: 6px 10px;
    }

    h1 {
      font-size: 17px;
    }

    [data-testid='visit-slot'] {
      min-width: 34px;
      padding: 3px 4px;
    }

    [data-testid='visit-total'] {
      white-space: nowrap;
    }
  }
`;

/** Free practice's hint (no room for it in the side column, or on the
    shortest phones) */
const PracticeHint = styled(Subtitle)`
  @media ${SHORT_LANDSCAPE}, (max-height: 600px) {
    display: none;
  }
`;

const TitleBlock = styled.div`
  min-width: 0;

  .nowrap {
    white-space: nowrap;
  }
`;

/** "Visit 3 · Round 2", under the game's name */
const VisitLine = styled(Subtitle)``;

/**
 * The header's card. In the side column its width decides the header's
 * layout (HeaderRow); elsewhere it is not a container, so the header keeps
 * its one line.
 */
const HEADER_CONTAINER = 'game-header';
const HeaderCard = styled(Card)`
  @media ${SHORT_LANDSCAPE} {
    container: ${HEADER_CONTAINER} / inline-size;
  }
`;

/** Stats, Menu and the profile button */
const HeaderButtonGroup = styled.div`
  display: flex;
  flex: none;
  gap: 6px;

  @media (max-width: 360px), ${SHORT_LANDSCAPE} {
    gap: 4px;
  }
`;

/**
 * The game's name (with the visit line under it), and Stats, Menu and the
 * profile button
 */
const HeaderRow = styled(Row)`
  /* One line, so the buttons never drop to a line of their own (40px more
     on the shortest phones). The visit line wraps instead, and a game name
     too long for the room left shrinks to an ellipsis. */
  flex-wrap: nowrap;

  @media (max-width: 360px), ${SHORT_LANDSCAPE} {
    gap: 6px;
  }

  /* A narrow side column (cricket's, 200px on the smallest phones, or
     practice's on small phones) has no room for the game's name beside the
     three buttons: the name has the first line to itself and the buttons sit
     beside the visit line under it (as tall as the name and visit line were
     beside Stats and Menu alone). Wider columns keep the one line. */
  @container ${HEADER_CONTAINER} (max-width: 279px) {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-areas: 'name name' 'visit buttons';
    gap: 0 6px;

    ${TitleBlock} {
      display: contents;
    }

    h1 {
      grid-area: name;
    }

    ${VisitLine} {
      grid-area: visit;
    }

    ${HeaderButtonGroup} {
      grid-area: buttons;
    }
  }
`;

// The board draws itself as the largest square that fits, centred
const BoardArea = styled.div`
  ${targetArea}
  width: 100%;

  @media ${DESKTOP} {
    max-height: calc(100vw - 32px);
  }

  /* One screen tall, less the screen's padding (the note is under the side
     column, not the board) */
  @media ${SHORT_LANDSCAPE} {
    height: calc(100dvh - 2 * var(--pad-y));
  }
`;

const ActionBar = styled.div`
  grid-area: controls;
  flex: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;

  @media ${DESKTOP} {
    margin-bottom: auto;
  }

  /* Phones: the four buttons on one row (the narrowest with short labels) */
  @media (max-width: 480px) {
    button {
      padding: 10px 12px;
      font-size: 14px;
    }
  }

  .short {
    display: none;
  }

  @media (max-width: 360px) {
    > div {
      gap: 6px;
    }

    .long {
      display: none;
    }

    .short {
      display: inline;
    }
  }

  /* Side column: smaller buttons, and clear of the local data note under
     the column (the screen's padding is part of its room) */
  @media ${SHORT_LANDSCAPE} {
    margin-bottom: max(0px, var(${LOCAL_NOTE_SPACE}, 0px) - var(--pad-y));

    button {
      padding: 9px 10px;
      font-size: 14px;
    }
  }
`;

const ErrorText = styled.div`
  color: #b91c1c;
  font-size: 13px;
`;

// Visit photos: as tall as this, uncropped (PhotoStrip)
const VisitList = styled.ol`
  --photo-h: 140px;
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;

  @media ${SHORT_LANDSCAPE} {
    --photo-h: 120px;
  }

  @media (max-width: 480px) {
    --photo-h: 150px;
  }
`;

const VisitRow = styled.li`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  padding: 6px 0;
  border-bottom: 1px solid #f3f4f6;
`;

// A visit's photos: beside its darts. Phones held upright have no room
// beside them, so the photos always go on their own line under the darts
// (and a little larger), rather than beside some visits and under others.
const VisitPhotos = styled(PhotoStrip)`
  margin-left: 6px;

  @media (max-width: 480px) {
    flex-basis: 100%;
    margin-left: 0;
  }
`;

// Narrow headers (phones, the side column of a phone turned sideways): the
// Stats and Menu buttons show their icon only
const NARROW = `(max-width: 480px), ${SHORT_LANDSCAPE}`;

const ButtonLabel = styled.span`
  @media ${NARROW} {
    display: none;
  }
`;

const IconButton = styled(Button)`
  @media ${NARROW} {
    padding: 10px 12px;
  }

  /* The smallest phones: room for the game's name beside three buttons */
  @media (max-width: 360px) {
    padding: 10px 8px;
  }

  @media ${SHORT_LANDSCAPE} {
    padding: 6px 8px;
  }
`;

/**
 * The profile button (archery's): as tall as Stats and Menu beside it, so
 * the header keeps its height
 */
const HeaderProfileButton = styled(ProfileButton)`
  && {
    flex: none;
    width: 40px;
    height: 40px;
    padding: 0;
  }

  @media ${SHORT_LANDSCAPE} {
    && {
      width: 32px;
      height: 32px;
    }
  }
`;

/** The game's name in the header: the control that changes the game */
const GameButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: calc(100% + 8px);
  margin: 0 0 2px -8px;
  padding: 2px 8px;
  border: 1px solid #bbf7d0;
  border-radius: 8px;
  background: #f0fdf4;
  cursor: pointer;
  font: inherit;
  color: inherit;

  &:hover {
    border-color: ${GREEN};
  }

  .chevron {
    font-size: 14px;
    color: ${GREEN};
  }

  .name {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  @media (max-width: 360px), ${SHORT_LANDSCAPE} {
    max-width: calc(100% + 6px);
    gap: 4px;
    margin-left: -6px;
    padding: 2px 6px;
  }
`;

const TurnName = styled.div`
  font-size: 20px;
  font-weight: 800;
  line-height: 1.2;

  @media ${SHORT_LANDSCAPE} {
    font-size: 17px;
  }
`;

// Cricket shows the visit's darts in its strip; the last dart is still
// there for screen readers (and the tests)
const HiddenLastDart = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`;

const AimChip = styled.button`
  padding: 6px 10px;
  border-radius: 999px;
  border: 1px solid #d1d5db;
  background: #ffffff;
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  cursor: pointer;
  white-space: nowrap;
`;

/** The previous player's visit in a line, faded, after play passes */
const PreviousVisit = styled.div`
  font-size: 15px;
  font-weight: 600;
  line-height: 1.6;
  color: #374151;
  opacity: 0.65;

  @media ${SHORT_LANDSCAPE} {
    font-size: 14px;
  }
`;

/** Cricket's turn card: a smaller aim chip in the side column */
const TurnCard = styled(Card)`
  @media ${SHORT_LANDSCAPE} {
    [data-testid='aim-button'] {
      padding: 4px 8px;
      font-size: 13px;
    }
  }
`;

// Cricket: the board and its scoreboard. Portrait: the scoreboard above the
// board, which gets the rest of the height (phones and tablets: players as
// the scoreboard's rows, so it is short). Landscape: side by side, the board
// as tall as the space allows (container units), the pair centred.
// The scoreboard's width follows the number of players (--score-cols).
const SCORE_WIDTH = 'calc(52px + var(--score-cols) * 64px)';
const SCORE_WIDTH_NARROW = 'calc(60px + var(--score-cols) * 48px)';
const SCORE_WIDTH_LARGE = 'calc(68px + var(--score-cols) * 84px)';
const SCORE_WIDTH_XL = 'calc(84px + var(--score-cols) * 104px)';
// Screens with room for a bigger scoreboard: landscape laptops and desktops,
// big desktop screens, and desktop windows taller than wide
const LARGE_LANDSCAPE = '(orientation: landscape) and (min-height: 700px)';
const XL_LANDSCAPE = '(orientation: landscape) and (min-height: 950px)';
const LARGE_PORTRAIT = `${DESKTOP} and (orientation: portrait)`;
/** Phones and tablets held upright: the scoreboard's rows are the players */
const ROWS_SCOREBOARD = '(orientation: portrait) and (max-width: 768px)';

const PlayArea = styled.div`
  grid-area: target;
  --score-width: ${SCORE_WIDTH};
  width: 100%;
  min-width: 0;
  flex: 1 1 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;

  @media ${ROWS_SCOREBOARD} {
    --cs-row: 24px;
  }

  /* Desktop windows taller than wide: grouped with the cards and buttons */
  @media ${DESKTOP} and (orientation: portrait) {
    flex: 0 1 auto;
  }

  @media (orientation: landscape) {
    flex: 1 1 0;
    min-height: 240px;
    flex-direction: row;
    gap: 12px;
    container-type: size;
  }

  @media ${LARGE_LANDSCAPE}, ${LARGE_PORTRAIT} {
    --score-width: ${SCORE_WIDTH_LARGE};
    --cs-row: 30px;
    --cs-head: 34px;
    --cs-font: 17px;
    --cs-mark: 24px;
    gap: 20px;
  }

  @media ${XL_LANDSCAPE} {
    --score-width: ${SCORE_WIDTH_XL};
    --cs-row: 40px;
    --cs-head: 44px;
    --cs-font: 21px;
    --cs-mark: 30px;
    gap: 28px;
  }

  /* Side column layout: one screen tall (less the screen's padding; the
     local data note is under the side column), in view if the column
     scrolls; narrow player columns */
  @media ${SHORT_LANDSCAPE} {
    --score-width: ${SCORE_WIDTH_NARROW};
    --cs-font: 13px;
    align-self: start;
    position: sticky;
    top: 0;
    height: calc(100dvh - 2 * var(--pad-y));
    min-height: 0;
  }
`;

// The board draws itself as the largest square that fits, centred
const CricketBoard = styled.div`
  position: relative;
  width: 100%;
  min-width: 0;
  /* Below the scoreboard: the rest of the height, never less than this
     (then the screen scrolls) */
  flex: 1 1 0;
  min-height: min(240px, 40dvh);
  display: grid;
  grid-template: minmax(0, 1fr) / minmax(0, 1fr);
  overflow: hidden;

  /* Desktop windows taller than wide: as wide as the screen */
  @media ${DESKTOP} and (orientation: portrait) {
    flex: 0 1 auto;
    aspect-ratio: 1;
  }

  @media (orientation: landscape) {
    order: -1;
    flex: none;
    min-height: 0;
    aspect-ratio: auto;
    width: min(100cqh, 100cqw - var(--score-width) - 12px);
    height: min(100cqh, 100cqw - var(--score-width) - 12px);
  }
`;

const ScoreCard = styled(Card)`
  flex: none;
  width: 100%;
  max-width: 480px;
  padding: 6px 8px;

  @media ${ROWS_SCOREBOARD} {
    max-width: 560px;
  }

  @media (orientation: landscape) {
    width: var(--score-width);
    max-width: none;
  }
`;

const flash = keyframes`
  0% { opacity: 0; }
  12% { opacity: 1; }
  70% { opacity: 1; }
  100% { opacity: 0; }
`;

/** "Bob's turn" over the board when play passes; it fades out by itself */
const TurnFlash = styled.div`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  padding: 10px 22px;
  border-radius: 999px;
  color: #ffffff;
  font-size: 24px;
  font-weight: 800;
  white-space: nowrap;
  pointer-events: none;
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.35);
  animation: ${flash} 1.8s ease forwards;
`;

function labelOf(arrow: DartArrow): string {
  return bedLabel(bedOf(arrow));
}

const T20: Bed = { segment: 20, multiplier: 3 };

/** The session's 3-dart average (busts score 0) */
function fmtAverage(session: DartsSession): string {
  const average = dartsStats([session]).threeDartAverage;
  return average === null ? '–' : average.toFixed(2);
}

const HeaderButtons: React.FC<{
  onMenu: () => void;
  onStats: () => void;
  onProfile: () => void;
  profileRef: React.Ref<HTMLButtonElement>;
}> = ({ onMenu, onStats, onProfile, profileRef }) => (
  <HeaderButtonGroup>
    <IconButton
      onClick={onStats}
      aria-label="Stats"
      title="Stats"
      data-testid="darts-stats-button"
    >
      📊<ButtonLabel> Stats</ButtonLabel>
    </IconButton>
    <IconButton
      onClick={onMenu}
      aria-label="Menu"
      title="Menu"
      data-testid="darts-menu-button"
    >
      ☰<ButtonLabel> Menu</ButtonLabel>
    </IconButton>
    {/* The user archery and darts share: name and photo */}
    <HeaderProfileButton
      ref={profileRef}
      onClick={onProfile}
      data-testid="profile-button"
    />
  </HeaderButtonGroup>
);

/**
 * Player 1 is the device owner, whatever their name (the profile's, or
 * "You"): "Your turn", "You win!"
 */
const isYou = (index: number) => index === 0;

/** "Your turn" for player 1, else "Bob's turn" */
function turnText(name: string, index: number): string {
  return isYou(index) ? 'Your turn' : `${name}'s turn`;
}

/** "You win!", "Bob wins!" */
function winText(name: string, index: number): string {
  return isYou(index) ? 'You win!' : `${name} wins!`;
}

/** "your", "Bob's" */
function possessive(name: string, index: number): string {
  return isYou(index) ? 'your' : `${name}'s`;
}

/** Cricket: a visit's marks (and points): "1 mark", "4 marks +20" */
function cricketTotal(outcome: VisitInfo | undefined): string {
  const points = outcome?.scored ? ` +${outcome.scored}` : '';
  return `${plural(outcome?.marks ?? 0, 'mark')}${points}`;
}

/** What a visit counted: its score (0 on a bust), or Cricket's marks and points */
function visitResult(
  visit: Visit | undefined,
  outcome: VisitInfo | undefined,
  cricket: boolean
): string {
  if (cricket) return cricketTotal(outcome);
  const darts = visit?.arrows ?? [];
  return String(outcome?.scored ?? darts.reduce((sum, a) => sum + a.score, 0));
}

/** One visit: its darts, total and markers */
const VisitDarts: React.FC<{
  visit: Visit | undefined;
  /** The visit's outcome (a bust scores 0) */
  outcome?: VisitInfo;
  /** Cricket: the visit's marks (and points) instead of its score */
  cricket?: boolean;
}> = ({ visit, outcome, cricket = false }) => {
  const bust = outcome?.bust;
  const darts = visit?.arrows ?? [];
  return (
    <Strip data-testid="visit-strip">
      {Array.from({ length: DARTS_PER_VISIT }, (_, i) => {
        const arrow = darts[i];
        return (
          <Slot key={i} $empty={!arrow} data-testid="visit-slot">
            {arrow ? labelOf(arrow) : '·'}
          </Slot>
        );
      })}
      <strong data-testid="visit-total">
        {visitResult(visit, outcome, cricket)}
      </strong>
      {bust && (
        <Badge $tone="bust" data-testid="visit-bust">
          BUST
        </Badge>
      )}
    </Strip>
  );
};

/** Cricket: the winner (or the solo result) and the personal best */
const CricketHeadline: React.FC<{
  session: DartsSession;
  darts: number;
}> = ({ session, darts }) => {
  const view = gameView(session);
  const cricket = view.cricket!;
  const solo = cricket.players.length === 1;
  const best = useSoloBest(session.id, solo);
  const winner = cricket.state.winner;
  // Nothing until the best has loaded (never the wrong line first)
  const bestText = solo && winner !== null ? soloBestText(darts, best) : null;
  return (
    <>
      <Title data-testid="cricket-winner">
        {winner === null
          ? 'Game ended'
          : solo
            ? `Closed out in ${plural(darts, 'dart')}`
            : winText(cricket.players[winner]!, winner)}
      </Title>
      {bestText && <Subtitle data-testid="cricket-best">{bestText}</Subtitle>}
    </>
  );
};

const Summary: React.FC<{
  session: DartsSession;
  pictures: Map<string, string[]>;
  onUndo: () => void;
  onNew: () => void;
  menu: React.ReactNode;
}> = ({ session, pictures, onUndo, onNew, menu }) => {
  const view = gameView(session);
  const cricket = view.cricket;
  const visits = [...session.ends]
    .filter((v) => v.arrows.length > 0)
    .sort((a, b) => a.endNumber - b.endNumber);
  const darts = visits.reduce((n, v) => n + v.arrows.length, 0);
  const checkout = visits.find((v) => view.outcomes.get(v.id)?.checkout);
  const multiPlayer = !!cricket && cricket.players.length > 1;

  // Each visit's photos, captioned like its row; one gallery for the viewer
  const groups = visitsWithPhotos(visits, pictures, (visit) => {
    const outcome = view.outcomes.get(visit.id);
    return visitCaption({
      number: visit.endNumber,
      player: multiPlayer ? cricket.players[outcome?.player ?? 0] : undefined,
      darts: visit.arrows.map(labelOf),
      result: visitResult(visit, outcome, !!cricket),
      notes: [
        ...(outcome?.bust ? ['bust'] : []),
        ...(outcome?.checkout ? ['checkout'] : []),
      ],
    });
  });
  const gallery = galleryOf(groups);
  const [open, setOpen] = useState<number | null>(null);

  return (
    <Page>
      <Card data-testid="darts-summary">
        <Row>
          <div>
            {cricket ? (
              <CricketHeadline session={session} darts={darts} />
            ) : (
              <Title>
                {view.finished ? (
                  <span data-testid="leg-won">Leg won!</span>
                ) : (
                  'Session complete'
                )}
              </Title>
            )}
            <Subtitle data-testid="summary-game">
              {gameName(view.config)} · {plural(visits.length, 'visit')} ·{' '}
              {plural(darts, 'dart')}
              {checkout &&
                ` · checkout ${view.outcomes.get(checkout.id)!.scored}`}
            </Subtitle>
            {!cricket && (
              <Subtitle data-testid="summary-average">
                3-dart average {fmtAverage(session)}
              </Subtitle>
            )}
          </div>
          {menu}
        </Row>
      </Card>
      {cricket && (
        <Card style={{ maxWidth: 520 }}>
          <CricketScoreboard
            state={cricket.state}
            players={cricket.players}
            current={cricket.state.winner}
            totals
            testId="cricket-final"
          />
        </Card>
      )}
      <Card>
        <VisitList>
          {groups.map(({ visit, photos }) => {
            const outcome = view.outcomes.get(visit.id);
            const player = outcome?.player ?? 0;
            return (
              <VisitRow key={visit.id} data-testid="summary-visit">
                <Subtitle>Visit {visit.endNumber}</Subtitle>
                {multiPlayer && (
                  <strong style={{ color: playerColor(player) }}>
                    {cricket.players[player]}
                  </strong>
                )}
                <VisitDarts
                  visit={visit}
                  outcome={outcome}
                  cricket={!!cricket}
                />
                {outcome?.checkout && <Badge $tone="win">Checkout</Badge>}
                <VisitPhotos
                  photos={photos}
                  onOpen={(photo) => setOpen(indexOfPhoto(gallery, photo.key))}
                  testId="visit-picture"
                />
              </VisitRow>
            );
          })}
        </VisitList>
      </Card>
      {open !== null && gallery.length > 0 && (
        <PhotoViewer
          photos={gallery}
          index={Math.min(open, gallery.length - 1)}
          onIndexChange={setOpen}
          onClose={() => setOpen(null)}
        />
      )}
      <Controls>
        {view.finished && (
          <Button onClick={onUndo} data-testid="summary-undo">
            Undo last dart
          </Button>
        )}
        <Button $variant="primary" onClick={onNew} data-testid="darts-new-game">
          New game
        </Button>
      </Controls>
    </Page>
  );
};

export const DartsApp: React.FC = () => (
  <>
    <FullWidthRoot />
    <DartsScreens />
  </>
);

const DartsScreens: React.FC = () => {
  const {
    session,
    isLoading,
    error,
    startGame,
    throwDart,
    undo,
    editLastDart,
    finishSession,
    newSession,
  } = useDarts();
  const [editing, setEditing] = useState(false);
  const [choosingAim, setChoosingAim] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [statsOpen, setStatsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileButton = useRef<HTMLButtonElement>(null);
  const [picking, setPicking] = useState(false);
  const [aim, setAim] = useState<Bed>(T20);
  // Cricket: an aim the player chose, for this visit and suggestion only
  const [chosen, setChosen] = useState<{ key: string; bed: Bed } | null>(null);
  const [uploading, setUploading] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  const view = useMemo(() => gameView(session), [session]);
  const last = lastDart(session);
  // The latest visit stays on screen until the next dart starts a new one
  const visit = last?.end;
  const cricket = view.cricket;
  const solo = cricket?.players.length === 1;
  const visitNumber = cricket
    ? cricket.turn + 1
    : view.next
      ? view.next.endNumber
      : (visit?.endNumber ?? 0) + 1;

  // Resume a practice session with the aim of its last dart
  const sessionId = session?.id ?? null;
  const resumedAim = last?.arrow.dart?.aim;
  useEffect(() => {
    if (resumedAim && session?.game?.mode !== 'cricket') setAim(resumedAim);
    // Only when another session is opened
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId]);

  const soloBest = useSoloBest(sessionId, solo && !session?.isComplete);
  const scoreRows = useMedia(ROWS_SCOREBOARD);

  const { pictures, refresh } = useVisitPictures(sessionId);
  const { uploadEndPicture } = useEndPicture(sessionId ?? '', visit?.id ?? '');

  // Cricket with friends: play just passed to the next player. The previous
  // player's visit stays on screen (faded, with their name) until the next
  // dart lands, so everyone sees what was just thrown.
  const passed =
    !!cricket && !solo && !!last && view.dartsLeft === DARTS_PER_VISIT;
  const boardDarts: BoardDart[] = useMemo(
    () =>
      (visit?.arrows ?? []).map((a) => ({
        id: a.id,
        x: a.x,
        y: a.y,
        label: labelOf(a),
      })),
    [visit]
  );

  const menu = (
    <HeaderButtons
      onMenu={() => setMenuOpen(true)}
      onStats={() => setStatsOpen(true)}
      onProfile={() => setProfileOpen(true)}
      profileRef={profileButton}
    />
  );
  const inProgress = session && !session.isComplete ? session.arrowCount : 0;
  const menuModal = (
    <>
      {menuOpen && <DartsMenu onClose={() => setMenuOpen(false)} />}
      {statsOpen && <DartsStats onClose={() => setStatsOpen(false)} />}
      <UserProfileModal
        isOpen={profileOpen}
        onClose={() => setProfileOpen(false)}
        triggerElementRef={profileButton as React.RefObject<HTMLElement>}
      />
      {picking && (
        <GameSetup
          current={session?.isComplete ? { mode: 'practice' } : view.config}
          dartsInProgress={inProgress}
          onClose={() => setPicking(false)}
          onStart={(game) => {
            setPicking(false);
            startGame(game);
          }}
        />
      )}
    </>
  );

  if (isLoading) {
    return <CenteredMessage title="Loading Darts..." showSpinner />;
  }

  if (session?.isComplete) {
    return (
      <>
        <Summary
          session={session}
          pictures={pictures}
          onUndo={undo}
          onNew={newSession}
          menu={menu}
        />
        {menuModal}
      </>
    );
  }

  const isPractice = view.config.mode === 'practice';
  const arrowCount = session?.arrowCount ?? 0;
  // Cricket: the player's chosen aim holds for the visit while the suggested
  // one stays the same (the store checks it again when the dart is stored)
  const aimKey = cricket?.aimKey ?? '';
  const chosenAim = chosen && chosen.key === aimKey ? chosen.bed : null;
  const boardAim = view.x01
    ? view.x01.aim
    : cricket
      ? (chosenAim ?? cricket.aim)
      : aim;
  const visitPictures = visit ? (pictures.get(visit.id)?.length ?? 0) : 0;
  const player = cricket?.current ?? 0;
  const playerName = cricket?.players[player] ?? '';
  // Who threw the latest visit: Edit last dart and the picture act on it
  const lastPlayer = visit ? (view.outcomes.get(visit.id)?.player ?? 0) : 0;
  const lastName = cricket?.players[lastPlayer] ?? '';
  const whose = cricket && !solo ? possessive(lastName, lastPlayer) : null;

  const handlePhoto = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file || !visit) return;
    setUploading(true);
    try {
      await uploadEndPicture(file);
      await refresh();
    } finally {
      setUploading(false);
    }
  };

  const board = (
    <Dartboard
      darts={boardDarts}
      aim={boardAim}
      dartsDimmed={passed}
      onThrow={(x, y) =>
        throwDart(
          x,
          y,
          isPractice
            ? { bed: aim }
            : chosenAim
              ? { bed: chosenAim, key: aimKey }
              : null
        )
      }
    />
  );

  const aimButton = (
    <Button onClick={() => setChoosingAim(true)} data-testid="aim-button">
      Aiming at <span data-testid="aim-label">{bedLabel(boardAim)}</span> ▾
    </Button>
  );

  return (
    <GameScreen>
      <SideColumnNote $cricket={!!cricket} />
      <GameHeader data-testid="game-header">
        <HeaderCard>
          <HeaderRow>
            <TitleBlock>
              <Title>
                <GameButton
                  onClick={() => setPicking(true)}
                  title="Change game"
                  aria-label={`Change game (${gameName(view.config)})`}
                  data-testid="darts-game-button"
                >
                  <span className="name" data-testid="game-name">
                    {gameName(view.config)}
                  </span>
                  <span className="chevron" aria-hidden>
                    ▾
                  </span>
                </GameButton>
              </Title>
              <VisitLine data-testid="visit-line">
                <span className="nowrap">
                  Visit <span data-testid="visit-number">{visitNumber}</span>
                </span>
                {cricket && !solo && (
                  <>
                    {' · '}
                    <span className="nowrap">
                      Round{' '}
                      {Math.floor(cricket.turn / cricket.players.length) + 1}
                    </span>
                  </>
                )}
              </VisitLine>
            </TitleBlock>
            {menu}
          </HeaderRow>
        </HeaderCard>

        {view.x01 ? (
          <Card data-testid="scoreboard">
            <Row>
              <div>
                <Subtitle>Remaining</Subtitle>
                <Remaining data-testid="remaining">
                  {view.x01.remaining}
                </Remaining>
              </div>
              <div style={{ textAlign: 'right' }}>
                {!view.x01.state.opened ? (
                  <Hint data-testid="double-in-note">
                    Double in: hit a double to start
                  </Hint>
                ) : view.x01.checkout ? (
                  <Hint data-testid="checkout-hint">
                    Checkout: {view.x01.checkout.map(bedLabel).join(' ')}
                  </Hint>
                ) : null}
                <Subtitle>
                  Aiming at{' '}
                  <span data-testid="x01-aim">{bedLabel(view.x01.aim)}</span>
                </Subtitle>
              </div>
            </Row>
          </Card>
        ) : cricket ? (
          <TurnCard
            data-testid="cricket-turn-card"
            style={{ borderColor: playerColor(player) }}
          >
            <Row>
              {solo ? (
                <TurnName style={{ color: GREEN }}>
                  <span data-testid="cricket-solo-darts">
                    {plural(arrowCount, 'dart')}
                  </span>
                  {typeof soloBest === 'number' && (
                    <Subtitle as="span" data-testid="cricket-solo-best">
                      {' '}
                      Best {soloBest}
                    </Subtitle>
                  )}
                </TurnName>
              ) : (
                <TurnName
                  data-testid="cricket-turn"
                  style={{ color: playerColor(player) }}
                >
                  {turnText(playerName, player)}
                </TurnName>
              )}
              <AimChip
                onClick={() => setChoosingAim(true)}
                title="Where you are aiming"
                data-testid="aim-button"
              >
                Aim <span data-testid="aim-label">{bedLabel(boardAim)}</span> ▾
              </AimChip>
            </Row>
            <Row style={{ marginTop: 6 }}>
              <HiddenLastDart data-testid="last-dart">
                {last ? labelOf(last.arrow) : '–'}
              </HiddenLastDart>
              {passed && visit ? (
                // The previous player's visit, until the next dart lands
                <PreviousVisit
                  data-testid="previous-visit"
                  data-player={lastPlayer}
                >
                  <strong
                    data-testid="previous-visit-player"
                    style={{ color: playerColor(lastPlayer) }}
                  >
                    {lastName}:
                  </strong>{' '}
                  <span data-testid="previous-visit-darts">
                    {visit.arrows.map(labelOf).join(' · ')}
                  </span>
                  {' · '}
                  {cricketTotal(view.outcomes.get(visit.id))}
                </PreviousVisit>
              ) : (
                <VisitDarts
                  visit={visit}
                  outcome={visit ? view.outcomes.get(visit.id) : undefined}
                  cricket
                />
              )}
            </Row>
          </TurnCard>
        ) : (
          <Card>
            <Row>
              <PracticeHint>
                Free practice: tap where each dart landed
              </PracticeHint>
              {aimButton}
            </Row>
          </Card>
        )}

        {!cricket && (
          <Card>
            <Row>
              <LastDart data-testid="last-dart">
                {last ? labelOf(last.arrow) : '–'}
              </LastDart>
              <VisitDarts
                visit={visit}
                outcome={visit ? view.outcomes.get(visit.id) : undefined}
              />
            </Row>
          </Card>
        )}
      </GameHeader>

      {cricket ? (
        <PlayArea
          style={
            { '--score-cols': cricket.players.length } as React.CSSProperties
          }
        >
          <ScoreCard data-testid="cricket-scoreboard-card">
            <CricketScoreboard
              state={cricket.state}
              players={cricket.players}
              current={player}
              rows={scoreRows}
            />
          </ScoreCard>
          <CricketBoard data-testid="dartboard-area">
            {board}
            {passed && (
              <TurnFlash
                key={`${player}:${visitNumber}`}
                style={{ background: playerColor(player) }}
                data-testid="turn-flash"
              >
                {turnText(playerName, player)}
              </TurnFlash>
            )}
          </CricketBoard>
        </PlayArea>
      ) : (
        <BoardArea data-testid="dartboard-area">{board}</BoardArea>
      )}
      {/* Darts stored so far (tests wait on it) */}
      <span
        hidden
        data-testid="darts-thrown"
        data-count={arrowCount}
        data-session={sessionId ?? ''}
      />

      <ActionBar data-testid="action-bar">
        {error && <ErrorText role="alert">{error}</ErrorText>}
        <Controls>
          <Button onClick={undo} disabled={!last} data-testid="darts-undo">
            Undo
          </Button>
          <Button
            onClick={() => setEditing(true)}
            disabled={!last}
            title={`Correct ${whose ?? 'the'} last dart`}
            aria-label="Edit last dart"
            data-testid="darts-edit-last"
          >
            <span className="long">Edit last dart</span>
            <span className="short">Edit dart</span>
          </Button>
          <Button
            onClick={() => fileInput.current?.click()}
            disabled={!visit || uploading}
            title={`Take a picture of ${whose ?? 'this'} visit`}
            aria-label={`Take a picture of ${whose ?? 'this'} visit`}
            data-testid="visit-photo-button"
          >
            📷
            {visitPictures > 0 && (
              <span data-testid="visit-photo-count"> {visitPictures}</span>
            )}
          </Button>
          <Button
            $variant="danger"
            onClick={finishSession}
            disabled={arrowCount === 0}
            aria-label={isPractice ? 'Finish session' : 'End game'}
            data-testid="darts-finish-session"
          >
            {isPractice ? (
              <>
                <span className="long">Finish session</span>
                <span className="short">Finish</span>
              </>
            ) : (
              'End game'
            )}
          </Button>
        </Controls>
      </ActionBar>
      <input
        ref={fileInput}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        capture="environment"
        style={{ display: 'none' }}
        onChange={handlePhoto}
        data-testid="visit-photo-input"
      />

      {menuModal}
      {editing && last && (
        <BedPicker
          title={`Correct ${whose ?? 'the'} last dart (${labelOf(last.arrow)})`}
          initial={bedOf(last.arrow)}
          allowMiss
          testId="edit-dart-picker"
          onClose={() => setEditing(false)}
          onPick={(bed) => {
            setEditing(false);
            editLastDart(bed);
          }}
        />
      )}
      {choosingAim && (
        <BedPicker
          title="Aiming at"
          initial={boardAim}
          testId="aim-picker"
          onClose={() => setChoosingAim(false)}
          onPick={(bed) => {
            setChoosingAim(false);
            if (cricket) setChosen({ key: aimKey, bed });
            else setAim(bed);
          }}
        />
      )}
    </GameScreen>
  );
};
