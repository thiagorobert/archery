import React, { useState } from 'react';
import styled from 'styled-components';
import {
  MAX_PLAYERS,
  NAME_MAX_LENGTH,
  cleanNames,
  defaultName,
  loadPlayerNames,
  savePlayerNames,
} from './players';
import type { GameConfig } from './types';
import { Button, GREEN, Subtitle } from './ui';
import { useUserProfile } from '../../hooks/useUserProfile';

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 12px;
`;

const Panel = styled.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 14px 16px;
  width: min(460px, 100%);
  max-height: calc(100dvh - 24px);
  overflow: auto;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Title = styled.h2`
  margin: 0;
  font-size: 18px;
  color: ${GREEN};
`;

const Close = styled.button`
  border: none;
  background: none;
  font-size: 26px;
  line-height: 1;
  cursor: pointer;
  color: #6b7280;
`;

const Options = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin: 12px 0;

  @media (max-width: 360px) {
    grid-template-columns: 1fr;
  }
`;

const Option = styled.button<{ $active: boolean }>`
  text-align: left;
  padding: 10px 12px;
  border-radius: 10px;
  border: 2px solid ${(p) => (p.$active ? GREEN : '#e5e7eb')};
  background: ${(p) => (p.$active ? '#f0fdf4' : '#ffffff')};
  cursor: pointer;

  strong {
    display: block;
    font-size: 16px;
    color: #1f2937;
  }

  span {
    font-size: 12px;
    color: #6b7280;
  }
`;

const Toggle = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  margin: 4px 0 12px;
`;

const Rules = styled.p`
  margin: 0 0 10px;
  font-size: 13px;
  line-height: 1.4;
  color: #374151;
  background: #f9fafb;
  border-radius: 8px;
  padding: 8px 10px;
`;

const Players = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 12px;
`;

const Count = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: #374151;
`;

const CountButton = styled.button<{ $active: boolean }>`
  width: 38px;
  height: 36px;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  border: 1px solid ${(p) => (p.$active ? GREEN : '#d1d5db')};
  background: ${(p) => (p.$active ? GREEN : '#ffffff')};
  color: ${(p) => (p.$active ? '#ffffff' : '#1f2937')};
`;

const Names = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;

  input {
    width: 100%;
    box-sizing: border-box;
    padding: 8px 10px;
    border-radius: 8px;
    border: 1px solid #d1d5db;
    font-size: 15px;
  }
`;

const Note = styled.p`
  margin: 0 0 10px;
  font-size: 13px;
  color: #92400e;
`;

type Choice = 'practice' | '501' | '301' | 'cricket';

const GAMES: { id: Choice; name: string; about: string }[] = [
  {
    id: 'practice',
    name: 'Free practice',
    about: 'Throw at an aim point of your choice',
  },
  { id: '501', name: '501', about: 'Double-out' },
  { id: '301', name: '301', about: 'Double-out; double-in optional' },
  {
    id: 'cricket',
    name: 'Cricket',
    about: '20 to 15 and the bull; 1–4 players',
  },
];

/**
 * The game picker: free practice, 501, 301 (double-out; double-in
 * optional) or Cricket (1-4 players on this device). Starting a game
 * finishes the one in progress (it is kept) or drops it if it has no darts.
 */
export const GameSetup: React.FC<{
  onStart: (game: GameConfig) => void;
  onClose: () => void;
  /** The game in progress, to start the picker on it */
  current: GameConfig;
  /** Darts thrown in the session in progress (it is saved first) */
  dartsInProgress: number;
}> = ({ onStart, onClose, current, dartsInProgress }) => {
  const [choice, setChoice] = useState<Choice>(
    current.mode === 'x01'
      ? current.start === 501
        ? '501'
        : '301'
      : current.mode
  );
  const [doubleIn, setDoubleIn] = useState(
    current.mode === 'x01' && current.doubleIn
  );
  // Player 1 is the device owner: the profile's name (shared with archery)
  const owner = useUserProfile().profile?.displayName ?? '';
  const [names, setNames] = useState<string[]>(() => loadPlayerNames(owner));
  const [count, setCount] = useState(
    current.mode === 'cricket' ? current.players.length : 2
  );

  const start = () => {
    if (choice === 'practice') onStart({ mode: 'practice' });
    else if (choice === 'cricket') {
      const players = cleanNames(names, count, owner);
      savePlayerNames(players);
      onStart({ mode: 'cricket', players });
    } else
      onStart({
        mode: 'x01',
        start: choice === '501' ? 501 : 301,
        doubleIn: choice === '301' && doubleIn,
        doubleOut: true,
      });
  };

  return (
    <Overlay onClick={onClose}>
      <Panel
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Choose a game"
        data-testid="game-setup"
      >
        <Header>
          <Title>Choose a game</Title>
          <Close
            onClick={onClose}
            aria-label="Close"
            data-testid="game-setup-close"
          >
            ×
          </Close>
        </Header>
        <Options>
          {GAMES.map((game) => (
            <Option
              key={game.id}
              $active={choice === game.id}
              onClick={() => setChoice(game.id)}
              data-testid={`game-${game.id}`}
            >
              <strong>{game.name}</strong>
              <span>{game.about}</span>
            </Option>
          ))}
        </Options>
        {choice === '301' && (
          <Toggle>
            <input
              type="checkbox"
              checked={doubleIn}
              onChange={(e) => setDoubleIn(e.target.checked)}
              data-testid="game-double-in"
            />
            Double-in (points count from the first double)
          </Toggle>
        )}
        {choice === 'cricket' && (
          <>
            <Rules data-testid="cricket-rules">
              <strong>How to play:</strong> hit 20 to 15 and the bull three
              times each to close them (a double counts 2, a treble 3; the outer
              bull 1, the bullseye 2). Once you have closed a number, more hits
              on it score its value until everyone has closed it. Close
              everything with the most points to win. Solo: close everything in
              as few darts as you can.
            </Rules>
            <Players>
              <Count role="group" aria-label="Players">
                Players
                {Array.from({ length: MAX_PLAYERS }, (_, i) => i + 1).map(
                  (n) => (
                    <CountButton
                      key={n}
                      $active={count === n}
                      aria-pressed={count === n}
                      onClick={() => setCount(n)}
                      data-testid={`players-${n}`}
                    >
                      {n}
                    </CountButton>
                  )
                )}
              </Count>
              <Names>
                {Array.from({ length: count }, (_, i) => (
                  <input
                    key={i}
                    value={names[i] ?? ''}
                    placeholder={defaultName(i, owner)}
                    maxLength={NAME_MAX_LENGTH}
                    aria-label={`Player ${i + 1} name`}
                    onChange={(e) =>
                      setNames((all) =>
                        all.map((name, j) => (j === i ? e.target.value : name))
                      )
                    }
                    data-testid={`player-name-${i}`}
                  />
                ))}
              </Names>
              <Subtitle>
                Player 1 is you: only your darts count in your stats.
              </Subtitle>
            </Players>
          </>
        )}
        {dartsInProgress > 0 && (
          <Note data-testid="game-switch-note">
            The game in progress ({dartsInProgress} dart
            {dartsInProgress === 1 ? '' : 's'}) is saved and finished first.
          </Note>
        )}
        <Button
          $variant="primary"
          onClick={start}
          data-testid="game-start"
          style={{ width: '100%' }}
        >
          Start
        </Button>
      </Panel>
    </Overlay>
  );
};
