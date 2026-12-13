import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import styled from 'styled-components';
import { PhotoImage } from './PhotoImage';
import {
  aspectRatioOf,
  counterText,
  stepIndex,
  swipeAction,
  trapFocusIndex,
  type GalleryPhoto,
} from './gallery';

/**
 * Full-screen photo viewer for the session summaries (archery end pictures,
 * darts visit pictures): the whole photo, uncropped and as large as the
 * screen allows, on a dark backdrop with its caption.
 * - Previous / next across all the session's photos: the ‹ › buttons, the
 *   arrow keys, or a swipe left / right.
 * - Close: ×, Esc, a tap beside the photo, a swipe down, or the browser's
 *   (phone's) back.
 * - A modal dialog named by the caption: focus moves to it (Tab reaches its
 *   buttons), stays in it, and goes back where it was on close.
 */

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  flex-direction: column;
  background: rgba(10, 10, 12, 0.97);
  color: #f9fafb;
  outline: none;
  padding: env(safe-area-inset-top) env(safe-area-inset-right)
    env(safe-area-inset-bottom) env(safe-area-inset-left);
`;

const TopBar = styled.div`
  flex: none;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 6px 8px 6px 16px;
`;

const Caption = styled.h2`
  flex: 1 1 auto;
  min-width: 0;
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.3;
  overflow-wrap: anywhere;
`;

const Counter = styled.span`
  flex: none;
  font-size: 14px;
  color: #d1d5db;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`;

const RoundButton = styled.button`
  flex: none;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.14);
  color: #ffffff;
  font-size: 28px;
  line-height: 1;
  cursor: pointer;

  &:hover {
    background: rgba(255, 255, 255, 0.26);
  }

  &:focus-visible {
    outline: 3px solid #93c5fd;
    outline-offset: 2px;
  }
`;

// The photo's area: everything under the top bar. One finger swipes (the
// viewer's own gestures), two zoom; once zoomed, one finger pans.
const Stage = styled.div<{ $zoomed: boolean }>`
  position: relative;
  flex: 1 1 0;
  min-height: 0;
  touch-action: ${(p) => (p.$zoomed ? 'auto' : 'pinch-zoom')};
`;

// The largest box of the photo's shape that fits (container units)
const ImageBox = styled.div`
  position: absolute;
  inset: 4px 8px 8px;
  display: grid;
  place-items: center;
  container-type: size;
`;

const FullImage = styled(PhotoImage)`
  display: block;
  max-width: 100cqw;
  max-height: 100cqh;
  object-fit: contain;
  user-select: none;
  -webkit-user-drag: none;
`;

/** Once the photo's shape is known: the largest box of that shape that fits */
function fitted(ratio: number | null): React.CSSProperties | undefined {
  if (!ratio) return undefined;
  return {
    width: `min(100cqw, ${100 * ratio}cqh)`,
    height: 'auto',
    aspectRatio: String(ratio),
  };
}

const NavButton = styled(RoundButton)<{ $side: 'left' | 'right' }>`
  position: absolute;
  top: 50%;
  ${(p) => p.$side}: 8px;
  transform: translateY(-50%);
  width: 48px;
  height: 48px;
  font-size: 34px;
  background: rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.35);

  &:hover {
    background: rgba(0, 0, 0, 0.7);
  }

  &:disabled {
    visibility: hidden;
  }
`;

/** The page is pinch-zoomed (phones) */
const isZoomed = () => (window.visualViewport?.scale ?? 1) > 1.01;

function useZoomed(): boolean {
  const [zoomed, setZoomed] = useState(isZoomed);
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;
    const onResize = () => setZoomed(isZoomed());
    viewport.addEventListener('resize', onResize);
    return () => viewport.removeEventListener('resize', onResize);
  }, []);
  return zoomed;
}

const FOCUSABLE =
  'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])';

// The viewer adds a history entry so the browser's (phone's) back closes it;
// closing it any other way goes back over that entry. React's StrictMode
// unmounts and remounts it once in development: the remount cancels the
// pending back and keeps the entry.
let pendingBack: ReturnType<typeof setTimeout> | null = null;
const HISTORY_KEY = 'photoViewer';

function useCloseOnBack(onClose: () => void) {
  const id = useId();
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (pendingBack !== null) {
      clearTimeout(pendingBack);
      pendingBack = null;
    }
    const ours = () => window.history.state?.[HISTORY_KEY] === id;
    if (!ours()) {
      window.history.pushState(
        { ...window.history.state, [HISTORY_KEY]: id },
        ''
      );
    }
    let poppedOff = false;
    const onPop = () => {
      if (ours()) return;
      poppedOff = true;
      onCloseRef.current();
    };
    window.addEventListener('popstate', onPop);
    return () => {
      window.removeEventListener('popstate', onPop);
      if (poppedOff) return;
      pendingBack = setTimeout(() => {
        pendingBack = null;
        if (ours()) window.history.back();
      }, 0);
    };
  }, [id]);
}

export const PhotoViewer: React.FC<{
  photos: GalleryPhoto[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}> = ({ photos, index, onIndexChange, onClose }) => {
  const captionId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const imageBoxRef = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<{ x: number; y: number; id: number } | null>(null);
  // Fingers on the photo: two or more is a pinch, never a swipe
  const fingers = useRef(new Set<number>());
  const swiped = useRef(false);
  const [loadedRatios, setLoadedRatios] = useState<Record<string, number>>({});
  const zoomed = useZoomed();

  const count = photos.length;
  const current = photos[Math.min(Math.max(index, 0), count - 1)];
  const go = useCallback(
    (step: number) => {
      const next = stepIndex(index, step, count);
      if (next !== index) onIndexChange(next);
    },
    [index, count, onIndexChange]
  );

  useCloseOnBack(onClose);

  // Focus moves into the dialog and back where it was on close; the page
  // behind doesn't scroll
  useEffect(() => {
    const opener =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    dialogRef.current?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = overflow;
      if (opener?.isConnected) opener.focus();
    };
  }, []);

  // At the first or last photo ‹ or › goes away: keep focus in the dialog
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.contains(document.activeElement)) dialog.focus();
  }, [index]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        onClose();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        go(1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        go(-1);
      } else if (event.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)
        ).filter((el) => el.getClientRects().length > 0);
        const at = focusable.indexOf(document.activeElement as HTMLElement);
        const to = trapFocusIndex(at, focusable.length, event.shiftKey);
        event.preventDefault();
        focusable[to]?.focus();
      }
    };
    // Capture: the dialog answers first, other modals' keys stay quiet
    document.addEventListener('keydown', onKey, true);
    return () => document.removeEventListener('keydown', onKey, true);
  }, [go, onClose]);

  if (!current) return null;

  // The loaded photo's own shape wins over its stored size, which can be
  // wrong (the server's sizes of EXIF-rotated photos)
  const ratio = loadedRatios[current.key] ?? aspectRatioOf(current) ?? null;

  const onBackdropClick = (event: React.MouseEvent) => {
    if (swiped.current) {
      swiped.current = false;
      return;
    }
    const target = event.target;
    if (
      target === dialogRef.current ||
      target === stageRef.current ||
      target === imageBoxRef.current
    ) {
      onClose();
    }
  };

  // Swipes: one finger only (not a mouse, not a pinch), and not while
  // zoomed in (a drag looks around the photo)
  const onPointerDown = (event: React.PointerEvent) => {
    swiped.current = false;
    if (event.pointerType === 'mouse') return;
    fingers.current.add(event.pointerId);
    swipeStart.current =
      fingers.current.size > 1 || isZoomed()
        ? null
        : { x: event.clientX, y: event.clientY, id: event.pointerId };
  };

  const onPointerCancel = (event: React.PointerEvent) => {
    fingers.current.delete(event.pointerId);
    if (swipeStart.current?.id === event.pointerId) swipeStart.current = null;
  };

  const onPointerUp = (event: React.PointerEvent) => {
    fingers.current.delete(event.pointerId);
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start || start.id !== event.pointerId || isZoomed()) return;
    const action = swipeAction(
      event.clientX - start.x,
      event.clientY - start.y
    );
    if (!action) return;
    swiped.current = true;
    // After the touch's own events (touchend comes after pointerup): closing
    // or changing the photo now would take the touch's element away under
    // it, and Chromium then drops the click of the next tap
    setTimeout(() => {
      if (action === 'close') onClose();
      else go(action === 'next' ? 1 : -1);
    }, 0);
  };

  return createPortal(
    <Backdrop
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={captionId}
      tabIndex={-1}
      onClick={onBackdropClick}
      data-testid="photo-viewer"
    >
      <TopBar>
        <Caption id={captionId} data-testid="photo-viewer-caption">
          {current.caption}
        </Caption>
        {count > 1 && (
          <Counter data-testid="photo-viewer-counter">
            {counterText(index, count)}
          </Counter>
        )}
        <RoundButton
          type="button"
          onClick={onClose}
          aria-label="Close"
          title="Close (Esc)"
          data-testid="photo-viewer-close"
        >
          ×
        </RoundButton>
      </TopBar>
      <Stage
        ref={stageRef}
        $zoomed={zoomed}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
      >
        <ImageBox ref={imageBoxRef} data-testid="photo-viewer-stage">
          <FullImage
            key={current.key}
            src={current.url}
            alt={current.alt}
            style={fitted(ratio)}
            onLoad={(event) => {
              const img = event.currentTarget;
              if (!img.naturalWidth || !img.naturalHeight) return;
              const loaded = img.naturalWidth / img.naturalHeight;
              setLoadedRatios((prev) =>
                prev[current.key] === loaded
                  ? prev
                  : { ...prev, [current.key]: loaded }
              );
            }}
            data-testid="photo-viewer-image"
          />
        </ImageBox>
        {count > 1 && (
          <>
            <NavButton
              type="button"
              $side="left"
              onClick={() => go(-1)}
              disabled={index <= 0}
              aria-label="Previous photo"
              title="Previous (←)"
              data-testid="photo-viewer-prev"
            >
              ‹
            </NavButton>
            <NavButton
              type="button"
              $side="right"
              onClick={() => go(1)}
              disabled={index >= count - 1}
              aria-label="Next photo"
              title="Next (→)"
              data-testid="photo-viewer-next"
            >
              ›
            </NavButton>
          </>
        )}
      </Stage>
    </Backdrop>,
    document.body
  );
};
