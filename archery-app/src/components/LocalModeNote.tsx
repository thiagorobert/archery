import { useLayoutEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { LOCAL_DATA_NOTE } from '../localMode/persistence';
import { STORAGE } from '../sport/sport';

const DISMISSED_KEY = STORAGE.localNoteDismissedKey;

/**
 * CSS variable on <html>: the room the note takes at the bottom of the screen
 * while it is showing (its top to the bottom of the viewport, plus a gap), so
 * a screen can keep its controls clear of it. Unset when the note is hidden.
 */
export const LOCAL_NOTE_SPACE = '--local-note-space';
const NOTE_GAP_PX = 8;

// Centred at the bottom, as wide as its text up to 92vw / 420px (max-content:
// otherwise it wraps at half the screen, its room right of `left: 50%`). A
// screen can place it elsewhere with these CSS variables on <html> (darts
// puts it under its side column on phones turned sideways).
const Note = styled.div`
  position: fixed;
  left: var(--local-note-left, 50%);
  right: var(--local-note-right, auto);
  bottom: calc(8px + env(safe-area-inset-bottom, 0px));
  transform: var(--local-note-transform, translateX(-50%));
  z-index: 900;
  width: var(--local-note-width, max-content);
  max-width: var(--local-note-max-width, min(92vw, 420px));
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 8px 10px 8px 12px;
  border-radius: 10px;
  background: rgba(31, 41, 55, 0.92);
  color: #f9fafb;
  font-size: 12px;
  line-height: 1.4;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
`;

// A finger-sized (40px) tap area; the negative margins keep the note as
// small as the bare × made it
const Dismiss = styled.button`
  flex: none;
  border: none;
  background: transparent;
  color: inherit;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
  width: 40px;
  height: 40px;
  margin: -12px -10px -12px -12px;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
`;

function wasDismissed(): boolean {
  try {
    return localStorage.getItem(DISMISSED_KEY) === '1';
  } catch {
    return false;
  }
}

/**
 * Local mode only: tells the user where their data lives, until dismissed.
 * The same text stays in the profile screen next to Export / Import.
 */
export function LocalModeNote() {
  const [dismissed, setDismissed] = useState(wasDismissed);
  const noteRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const note = noteRef.current;
    if (!note) return;
    const root = document.documentElement;
    const measure = () => {
      const space =
        window.innerHeight - note.getBoundingClientRect().top + NOTE_GAP_PX;
      root.style.setProperty(
        LOCAL_NOTE_SPACE,
        `${Math.max(0, Math.ceil(space))}px`
      );
    };
    measure();
    window.addEventListener('resize', measure);
    const observer =
      typeof ResizeObserver === 'undefined'
        ? null
        : new ResizeObserver(measure);
    observer?.observe(note);
    return () => {
      window.removeEventListener('resize', measure);
      observer?.disconnect();
      root.style.removeProperty(LOCAL_NOTE_SPACE);
    };
  }, [dismissed]);

  if (dismissed) return null;

  const dismiss = () => {
    try {
      localStorage.setItem(DISMISSED_KEY, '1');
    } catch {
      // Not persisted: shown again next time
    }
    setDismissed(true);
  };

  return (
    <Note ref={noteRef} role="note" data-testid="local-mode-note">
      <span>{LOCAL_DATA_NOTE}</span>
      <Dismiss
        type="button"
        onClick={dismiss}
        aria-label="Dismiss note"
        data-testid="local-mode-note-dismiss"
      >
        ×
      </Dismiss>
    </Note>
  );
}
