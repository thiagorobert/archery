import React, {
  useEffect,
  useLayoutEffect,
  useState,
  useCallback,
  useMemo,
  useRef,
} from 'react';
import styled from 'styled-components';
import type {
  TargetSize,
  EndType,
  BowType,
  Distance,
  End,
} from '../types/archery';
import { Target } from './Target';
import { ScoreDisplay } from './ScoreDisplay';
import { BowTypeSelector } from './BowTypeSelector';
import { TargetSizeSelector } from './TargetSizeSelector';
import { ProfileButton } from './ProfileButton';
import { UserProfileModal } from './UserProfileModal';
import { MetricsButton } from './MetricsButton';
import { assetUrl } from '../utils/assetUrl';
import { useSession } from '../hooks/useSession';
import { useBowType } from '../hooks/useBowType';
import { useDistance } from '../hooks/useDistance';
import { useUserProfile, useProfileDefaults } from '../hooks/useUserProfile';
import { RoundPanel } from './RoundPanel';
import {
  SHORT_LANDSCAPE,
  targetAreaWithSideColumnOn,
  viewportScreen,
} from './fitScreen';
import { LOCAL_NOTE_SPACE } from './LocalModeNote';
import { sessionsApi } from '../utils/api';
import { getRound } from '@shared/constants/rounds';
import type { RoundBest } from '@shared/utils/personalBests';

interface PracticeSessionProps {
  targetSize: TargetSize;
  endType: EndType;
}

const SessionContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 16px;
  margin: 0 auto;
  min-height: 100vh;
  background: #f8f9fa;
  width: 100%;

  @media (max-width: 768px) {
    padding: 8px;
    gap: 12px;
  }
`;

const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px 20px;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;

  @media (max-width: 768px) {
    padding: 12px 16px;
  }
`;

const SessionTitle = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const Title = styled.h1`
  font-size: 20px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`;

const Subtitle = styled.div`
  font-size: 14px;
  color: #6b7280;
`;

const Selectors = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  justify-content: space-between;
  flex: 1;
  width: 100%;

  @media (max-width: 768px) {
    justify-content: space-between;
    width: 100%;
  }
`;

const SelectorGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;

  @media (max-width: 768px) {
    gap: 8px;
  }
`;

// Landscape screens put the header, action bar and round panel in a side
// column beside the target (fitScreen.ts does the same on short landscape
// screens for the darts game screen): stacked above and below it, they
// would leave the target about half the height of a laptop or a tablet
// turned sideways, and a third of it on a short window. Near-square windows
// keep the stacked layout unless they are short (a small window, split
// screen), where the side column still gives the bigger target.
const SIDE_COLUMN = `${SHORT_LANDSCAPE}, (orientation: landscape) and (min-aspect-ratio: 6/5)`;

// The active practice screen fills exactly one viewport: header and action
// bar take their natural height and the target area gets whatever is left.
// While the local data note shows (first visit, local mode), the bottom
// padding keeps the target and the buttons clear of it.
const ActiveSessionContainer = styled(SessionContainer)`
  ${viewportScreen}
  --pad-y: 12px;
  --pad-bottom: max(var(--pad-y), var(${LOCAL_NOTE_SPACE}, 0px));
  gap: 12px;
  padding: var(--pad-y) 16px var(--pad-bottom);

  @media (max-width: 768px) {
    --pad-y: 8px;
    padding: var(--pad-y) 8px var(--pad-bottom);
    gap: 8px;
  }

  /* Side column: fitScreen's sideColumnOnShortLandscape grid, plus the round
     panel under the action bar, so a round's progress and notes never push
     the buttons down. The column stops at 400px (what a large phone turned
     sideways gives it): on wide screens the extra width goes to the
     target's area, which leaves room for a miss beside the face. */
  @media ${SIDE_COLUMN} {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(
        min(240px, 50%),
        min(42%, 400px)
      );
    grid-template-rows: auto minmax(0, 1fr) auto auto;
    grid-template-areas:
      'target header'
      'target .'
      'target controls'
      'target round';
  }
`;

const PracticeHeader = styled(Header)`
  flex: none;
  grid-area: header;
  position: relative;

  @media ${SHORT_LANDSCAPE} {
    padding: 8px 12px;
    gap: 8px;
  }
`;

// Discreet "About" link in the header's top-right corner, on the title row
// above the profile button. Positioned absolutely so it takes no height from
// the target; right-aligned with the profile button (same inset as the
// header's padding).
const AboutLink = styled.a`
  position: absolute;
  top: 14px;
  right: 20px;
  font-size: 12px;
  line-height: 16px;
  color: #6b7280;
  text-decoration: none;

  &:hover,
  &:focus-visible {
    color: #374151;
    text-decoration: underline;
  }

  @media (max-width: 768px) {
    top: 10px;
    right: 16px;
  }

  @media ${SHORT_LANDSCAPE} {
    top: 8px;
    right: 12px;
  }
`;

// Takes the space between the header and the action bar; the Target inside
// draws the largest square that fits it (see fitScreen.ts).
const TargetArea = styled.div`
  ${targetAreaWithSideColumnOn(SIDE_COLUMN)}

  @media ${SIDE_COLUMN} {
    height: calc(100dvh - var(--pad-y) - var(--pad-bottom));
  }
`;

const RoundArea = styled.div`
  grid-area: round;
  min-width: 0;
`;

const Controls = styled.div`
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    gap: 8px;
  }
`;

const ControlsContainer = styled.div`
  flex: none;
  grid-area: controls;
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;

  @media (max-width: 768px) {
    padding: 12px;
    border-radius: 8px;
  }
`;

const ControlButton = styled.button<{
  $variant?: 'primary' | 'secondary' | 'danger';
  $isConnected?: 'left' | 'right' | 'none';
}>`
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  min-height: 44px;
  border: 2px solid;

  @media (max-width: 768px) {
    font-size: 13px;
    padding: 8px 16px;
    min-height: 40px;
  }

  ${(props) => {
    if (props.$isConnected === 'left') {
      return `border-top-right-radius: 0; border-bottom-right-radius: 0; border-right: 1px solid;`;
    }
    if (props.$isConnected === 'right') {
      return `border-top-left-radius: 0; border-bottom-left-radius: 0; border-left: 1px solid;`;
    }
    return '';
  }}

  ${(props) => {
    switch (props.$variant) {
      case 'primary':
        return `
          background: #3b82f6;
          border-color: #2563eb;
          color: #ffffff;

          &:hover:not(:disabled) {
            background: #2563eb;
            border-color: #1d4ed8;
          }
        `;
      case 'danger':
        return `
          background: #ef4444;
          border-color: #dc2626;
          color: #ffffff;

          &:hover:not(:disabled) {
            background: #dc2626;
            border-color: #b91c1c;
          }
        `;
      default:
        return `
          background: #f9fafb;
          border-color: #d1d5db;
          color: #374151;

          &:hover:not(:disabled) {
            background: #f3f4f6;
            border-color: #9ca3af;
          }
        `;
    }
  }}

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }
`;

const FinishEndButtonContainer = styled.div`
  display: flex;
  align-items: center;
`;

const CameraButton = styled.button<{
  $variant?: 'primary' | 'secondary' | 'danger';
  $isConnected?: 'left' | 'right' | 'none';
}>`
  padding: 10px 16px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  min-height: 44px;
  border: 2px solid;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 768px) {
    font-size: 13px;
    padding: 8px 12px;
    min-height: 40px;
  }

  ${(props) => {
    if (props.$isConnected === 'left') {
      return `border-top-right-radius: 0; border-bottom-right-radius: 0; border-right: 1px solid;`;
    }
    if (props.$isConnected === 'right') {
      return `border-top-left-radius: 0; border-bottom-left-radius: 0; border-left: 1px solid;`;
    }
    return '';
  }}

  ${(props) => {
    switch (props.$variant) {
      case 'primary':
        return `
          background: #3b82f6;
          border-color: #2563eb;
          color: #ffffff;

          &:hover:not(:disabled) {
            background: #2563eb;
            border-color: #1d4ed8;
          }
        `;
      case 'danger':
        return `
          background: #ef4444;
          border-color: #dc2626;
          color: #ffffff;

          &:hover:not(:disabled) {
            background: #dc2626;
            border-color: #b91c1c;
          }
        `;
      default:
        return `
          background: #f9fafb;
          border-color: #d1d5db;
          color: #374151;

          &:hover:not(:disabled) {
            background: #f3f4f6;
            border-color: #9ca3af;
          }
        `;
    }
  }}

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }
`;

const HiddenFileInput = styled.input`
  display: none;
`;

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.75);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;

  @media (max-height: 500px) {
    padding: 8px;
  }
`;

const ModalContent = styled.div`
  background: #f9fafb;
  border-radius: 8px;
  padding: 0;
  max-width: 600px;
  width: 100%;
  max-height: 90vh;
  max-height: 90dvh;
  overflow: auto;
  display: flex;
  flex-direction: column;
  border: 1px solid #e5e7eb;
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`;

const ModalTitle = styled.h2`
  font-size: 15px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
`;

const ModalCloseButton = styled.button`
  background: none;
  border: none;
  font-size: 28px;
  color: #6b7280;
  cursor: pointer;
  padding: 0;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;

  &:hover {
    background: #f3f4f6;
    color: #1f2937;
  }
`;

const ModalVisualizationContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f9fafb;
  padding: 20px;
`;

// The end's target as large as fits: the modal's width, or the screen's
// height less the modal's header, footer and padding
const ModalTargetBox = styled.div`
  width: min(100%, calc(90dvh - 150px));
`;

const ModalFooter = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  font-size: 11px;
  color: #6b7280;
  background: #ffffff;
  border-top: 1px solid #e5e7eb;

  span {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .distance {
    color: #10b981;
    font-weight: 600;
  }

  .bow-type {
    color: #3b82f6;
    font-weight: 600;
  }

  .target-size {
    color: #8b5cf6;
    font-weight: 600;
  }
`;

// The session summary fills one screen: the statistics and the buttons take
// their natural height and the end targets and pictures share the rest, each
// scrolling inside its box (side by side on landscape screens). When
// even that doesn't fit, the screen scrolls rather than cutting anything off.
// The bottom padding keeps the buttons clear of the local data note while it
// shows, and of the home indicator in an installed app.
const SummaryScreen = styled.div`
  position: fixed;
  inset: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px 8px
    max(8px, env(safe-area-inset-bottom, 0px), var(${LOCAL_NOTE_SPACE}, 0px));
  overflow-y: auto;
  background: #f8f9fa;
`;

// The ends, each with its pictures beside its target (SummaryEnds), take
// their natural height up to what the statistics and the buttons leave, and
// scroll inside their box beyond that (never shorter than this, else the
// screen itself scrolls). No box bigger than what it holds.
const SummaryEndsBox = styled(SummaryEnds)`
  flex: 0 1 auto;
  min-height: min(160px, 40dvh);
`;

// The buttons stay at the bottom of the screen
const SummaryButtons = styled.div`
  flex: none;
  display: flex;
  justify-content: center;
  margin-top: auto;
`;

import { DistanceSelector } from './DistanceSelector';
import { useSessionPictures, useEndPicture } from '../hooks/useEndPicture';
import { SummaryEnds } from './SummaryEnds';
import { CenteredMessage } from './CenteredMessage';
import { TargetVisualization } from './TargetVisualization';

export const PracticeSession: React.FC<PracticeSessionProps> = ({
  targetSize: propTargetSize,
  endType,
}) => {
  // Get profile defaults for session initialization
  const {
    defaultBowType,
    defaultDistance,
    defaultTargetSize,
    profileUpdatedAt,
  } = useProfileDefaults();

  // Memoize session options to prevent unnecessary re-renders and session recreation
  const sessionOptions = useMemo(
    () => ({
      targetSize: propTargetSize,
      endType,
      bowType: defaultBowType,
      distance: defaultDistance,
    }),
    [propTargetSize, endType, defaultBowType, defaultDistance]
  );

  const {
    session,
    currentEnd,
    isLoading,
    isSessionComplete,
    canAddArrow,
    canFinishEnd,
    addArrow,
    removeLastArrow,
    isUndoing,
    finishCurrentEnd,
    finishSession,
    resetSession,
    updateCurrentEndSettings,
    round,
    canSetRound,
    setRound,
  } = useSession(sessionOptions);

  // Choosing a round sets the face and distance of the session's first end
  const handleRoundSelect = useCallback(
    (roundId: string | null) => {
      if (!setRound(roundId)) return;
      const chosen = getRound(roundId);
      // Free practice goes back to the profile's face and distance
      if (currentEnd) {
        updateCurrentEndSettings(
          currentEnd.bowType || defaultBowType,
          chosen?.distance ?? defaultDistance,
          chosen?.targetSize ?? defaultTargetSize
        );
      }
    },
    [
      setRound,
      updateCurrentEndSettings,
      currentEnd,
      defaultBowType,
      defaultDistance,
      defaultTargetSize,
    ]
  );

  // A round fixes the face and distance: every end of the session starts on
  // them (the first one, ends opened by Finish End, and the first end of a
  // next session that keeps the round). Changed while the end is empty, the
  // selectors snap back to the round.
  useEffect(() => {
    if (!round || !currentEnd || currentEnd.arrows.length > 0) return;
    if (
      currentEnd.targetSize === round.targetSize &&
      currentEnd.distance?.label === round.distance.label
    ) {
      return;
    }
    updateCurrentEndSettings(
      currentEnd.bowType || defaultBowType,
      round.distance,
      round.targetSize
    );
    // updateCurrentEndSettings is left out like in the profile effect below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    round,
    currentEnd?.id,
    currentEnd?.arrows.length,
    currentEnd?.targetSize,
    currentEnd?.distance?.label,
  ]);

  // Personal bests of the rounds, for the PB pace (refreshed when a session
  // is finished, as it may have set a new one)
  const [roundBests, setRoundBests] = useState<RoundBest[]>([]);
  useEffect(() => {
    if (!round) return;
    let cancelled = false;
    sessionsApi
      .getPersonalBests()
      .then((bests) => {
        if (!cancelled) setRoundBests(bests.rounds);
      })
      .catch(() => {
        // Offline or not reachable: progress shows without the PB pace
      });
    return () => {
      cancelled = true;
    };
  }, [round, isSessionComplete]);
  const roundBest = round
    ? (roundBests.find((b) => b.roundId === round.id) ?? null)
    : null;

  // Create callbacks to update the current end settings when selectors change
  // Note: We don't include the other selector values in dependencies to avoid circular updates
  const handleBowTypeSelect = useCallback(
    (bowType: BowType) => {
      if (currentEnd) {
        updateCurrentEndSettings(
          bowType,
          currentEnd.distance || { value: 18, label: '18m' },
          currentEnd.targetSize || propTargetSize
        );
      }
    },
    [updateCurrentEndSettings, currentEnd, propTargetSize]
  );

  const handleDistanceSelect = useCallback(
    (distance: Distance) => {
      if (currentEnd) {
        updateCurrentEndSettings(
          currentEnd.bowType || 'compound',
          distance,
          currentEnd.targetSize || propTargetSize
        );
      }
    },
    [updateCurrentEndSettings, currentEnd, propTargetSize]
  );

  const handleTargetSizeSelect = useCallback(
    (targetSize: TargetSize) => {
      if (currentEnd) {
        updateCurrentEndSettings(
          currentEnd.bowType || 'compound',
          currentEnd.distance || { value: 18, label: '18m' },
          targetSize
        );
      }
    },
    [updateCurrentEndSettings, currentEnd]
  );

  useBowType(currentEnd, handleBowTypeSelect);
  const { selectedDistance } = useDistance(
    currentEnd,
    handleDistanceSelect,
    round?.distance
  );
  useUserProfile();
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  // Update current end settings when profile defaults change (e.g., after profile creation)
  // Only update if no arrows have been shot yet
  useEffect(() => {
    if (
      currentEnd &&
      (!currentEnd.arrows || currentEnd.arrows.length === 0) &&
      profileUpdatedAt > 0
    ) {
      // During a round its face and distance win over the profile defaults
      // (otherwise every end opened by Finish End would leave the round)
      updateCurrentEndSettings(
        defaultBowType,
        round?.distance ?? defaultDistance,
        round?.targetSize ?? defaultTargetSize
      );
    }
    // Don't include updateCurrentEndSettings in deps to avoid infinite loops
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    defaultBowType,
    defaultDistance,
    defaultTargetSize,
    profileUpdatedAt,
    currentEnd?.id,
    currentEnd?.arrows?.length,
  ]);

  // Ref for profile button (for focus return from modal)
  const profileButtonRef = useRef<HTMLButtonElement>(null);

  // File input ref for camera attachment
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);

  // Hook for picture upload functionality (only when current end exists)
  const { uploadEndPicture } = useEndPicture(
    session?.id || '',
    currentEnd?.id || ''
  );

  // Draw the same target face that the current end uses to score arrows.
  const effectiveTargetSize = currentEnd?.targetSize ?? propTargetSize;

  // Calculate responsive target size
  const getResponsiveTargetSize = () => {
    const viewportWidth = window.innerWidth;
    const isMobile = viewportWidth <= 768;
    const isSmallMobile = viewportWidth <= 480;

    if (isSmallMobile) {
      // For very small screens, use 95% of viewport width
      const targetSize = viewportWidth * 0.95;
      return { width: targetSize, height: targetSize };
    } else if (isMobile) {
      // For mobile screens, use 95% of viewport width
      const targetSize = viewportWidth * 0.95;
      return { width: targetSize, height: targetSize };
    }
    return { width: 800, height: 800 };
  };

  const [responsiveTargetSize, setResponsiveTargetSize] = useState(
    getResponsiveTargetSize()
  );

  // Update target size on window resize
  useEffect(() => {
    const handleResize = () => {
      setResponsiveTargetSize(getResponsiveTargetSize());
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleTargetClick = (pixelX: number, pixelY: number) => {
    if (!canAddArrow) return;

    // Target component uses different expansion factors for mobile vs desktop
    const originalTargetWidth = responsiveTargetSize.width;
    const originalTargetHeight = responsiveTargetSize.height;
    const expansionFactor = isMobile ? 1.3 : 1.8;
    const expandedWidth = originalTargetWidth * expansionFactor;
    const expandedHeight = originalTargetHeight * expansionFactor;

    // Convert expanded coordinates back to original target coordinate system
    // The target is centered in the expanded area
    const offsetX = (expandedWidth - originalTargetWidth) / 2;
    const offsetY = (expandedHeight - originalTargetHeight) / 2;
    const adjustedX = pixelX - offsetX;
    const adjustedY = pixelY - offsetY;

    addArrow(adjustedX, adjustedY, originalTargetWidth, originalTargetHeight);
  };

  const handleFinishEnd = () => {
    if (canFinishEnd) {
      finishCurrentEnd();
    }
  };

  const handleFinishSession = () => {
    finishSession();
  };

  const handleNewSession = () => {
    resetSession();
  };

  const handleProfileClick = () => {
    setIsProfileModalOpen(true);
  };

  const handleProfileModalClose = () => {
    setIsProfileModalOpen(false);
  };

  // Handle camera attachment click
  const handleCameraClick = () => {
    console.log('[PracticeSession] Camera button clicked', {
      canFinishEnd,
      hasCurrentEnd: !!currentEnd?.id,
      hasSession: !!session?.id,
      currentEndId: currentEnd?.id,
      sessionId: session?.id,
      fileInputRef: fileInputRef.current,
    });

    if (!canFinishEnd) {
      console.error(
        '[PracticeSession] Cannot finish end - canFinishEnd is false'
      );
      return;
    }
    if (!currentEnd?.id) {
      console.error('[PracticeSession] Cannot finish end - no current end ID');
      return;
    }
    if (!session?.id) {
      console.error('[PracticeSession] Cannot finish end - no session ID');
      return;
    }

    console.log('[PracticeSession] Triggering file input click');
    fileInputRef.current?.click();
  };

  // Handle file upload and finish end
  const handleFileUploadAndFinishEnd = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    console.log('[PracticeSession] File input changed', {
      hasFiles: !!event.target.files,
      fileCount: event.target.files?.length,
      fileName: event.target.files?.[0]?.name,
      fileSize: event.target.files?.[0]?.size,
      fileType: event.target.files?.[0]?.type,
    });

    const file = event.target.files?.[0];
    if (!file) {
      console.error('[PracticeSession] No file selected');
      return;
    }
    if (!canFinishEnd) {
      console.error('[PracticeSession] Cannot finish end');
      return;
    }

    console.log('[PracticeSession] Starting upload', {
      fileName: file.name,
      fileSize: file.size,
    });
    setIsUploading(true);

    try {
      // Upload the picture first
      console.log('[PracticeSession] Calling uploadEndPicture');
      const success = await uploadEndPicture(file);
      console.log('[PracticeSession] Upload result:', success);

      if (success) {
        // If upload succeeds, finish the end
        console.log('[PracticeSession] Upload successful, finishing end');
        finishCurrentEnd();
      } else {
        console.error('[PracticeSession] Upload failed');
      }
    } catch (error) {
      console.error('[PracticeSession] Error uploading picture:', error);
    } finally {
      setIsUploading(false);
      // Clear the input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  // Detect if we're on mobile for camera capture and UI adjustments
  // Use state to ensure stable value before first paint
  // Start with user agent only (reliable), then check width in useLayoutEffect
  const [isMobile, setIsMobile] = useState(() => {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );
  });

  // Update isMobile with accurate width check - use useLayoutEffect to prevent flicker
  useLayoutEffect(() => {
    const checkMobile = () => {
      return (
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
          navigator.userAgent
        ) || window.innerWidth <= 768
      );
    };

    // Set immediately on mount with accurate width
    setIsMobile(checkMobile());

    const handleResize = () => {
      setIsMobile(checkMobile());
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Session now auto-starts via the hook, no manual triggering needed

  // Hook for session pictures (only used when session is complete)
  // Must be called before any conditional returns to follow React Hook rules
  const { pictures: sessionPictures } = useSessionPictures(
    isSessionComplete && session ? session.id : ''
  );

  // Prevent flicker on session complete screen by delaying render until CSS is injected
  const [sessionCompleteReady, setSessionCompleteReady] = useState(false);

  // State for end visualization modal
  const [selectedEnd, setSelectedEnd] = useState<End | null>(null);

  useEffect(() => {
    if (isSessionComplete && !sessionCompleteReady) {
      // Delay rendering to allow styled-components CSS injection to complete
      const timeout = setTimeout(() => {
        setSessionCompleteReady(true);
      }, 300); // 300ms delay to prevent CSS injection flicker
      return () => clearTimeout(timeout);
    } else if (!isSessionComplete && sessionCompleteReady) {
      // Reset when session is no longer complete
      setSessionCompleteReady(false);
    }
  }, [isSessionComplete, sessionCompleteReady]);

  // Handle loading state
  if (isLoading || !session) {
    return (
      <CenteredMessage
        title="Loading Session..."
        subtitle="Setting up your practice session"
      />
    );
  }

  // If session is complete
  if (isSessionComplete) {
    // Don't render session complete content until ready (prevents CSS injection flicker)
    if (!sessionCompleteReady) {
      return (
        <CenteredMessage
          title="Session Complete!"
          subtitle="Preparing your results..."
        />
      );
    }

    return (
      <SummaryScreen>
        <div style={{ flex: 'none' }}>
          <ScoreDisplay session={session} />
        </div>

        {/* Each end's target with that end's pictures beside it */}
        <SummaryEndsBox
          ends={session.ends}
          pictures={sessionPictures}
          onSelectEnd={setSelectedEnd}
        />

        <SummaryButtons>
          <Controls
            style={{
              padding: '8px',
              background: '#ffffff',
              borderTop: '1px solid #e5e7eb',
            }}
          >
            <MetricsButton />
            <ControlButton $variant="primary" onClick={handleNewSession}>
              Start New Session
            </ControlButton>
          </Controls>
        </SummaryButtons>

        {/* End Visualization Modal */}
        {selectedEnd && (
          <ModalOverlay onClick={() => setSelectedEnd(null)}>
            <ModalContent onClick={(e) => e.stopPropagation()}>
              <ModalHeader>
                <ModalTitle>
                  End {selectedEnd.endNumber} - {selectedEnd.endTotal} points
                </ModalTitle>
                <ModalCloseButton onClick={() => setSelectedEnd(null)}>
                  ×
                </ModalCloseButton>
              </ModalHeader>

              <ModalVisualizationContainer>
                <ModalTargetBox>
                  <TargetVisualization
                    size={selectedEnd.targetSize || '122cm'}
                    arrows={selectedEnd.arrows}
                    width={500}
                    height={500}
                    showNumbers={false}
                    showArrowScores={true}
                    expansionFactor={1.3}
                  />
                </ModalTargetBox>
              </ModalVisualizationContainer>

              <ModalFooter>
                <span>
                  <span className="distance">
                    {selectedEnd.distance?.label || '18m'}
                  </span>
                </span>
                <span>•</span>
                <span>
                  <span className="bow-type">
                    {selectedEnd.bowType || 'recurve'}
                  </span>
                </span>
                <span>•</span>
                <span>
                  <span className="target-size">
                    {selectedEnd.targetSize || '122cm'}
                  </span>
                </span>
              </ModalFooter>
            </ModalContent>
          </ModalOverlay>
        )}
      </SummaryScreen>
    );
  }

  return (
    <ActiveSessionContainer>
      <PracticeHeader>
        <AboutLink href={assetUrl('about/')} data-testid="about-link">
          About
        </AboutLink>
        <SessionTitle>
          <Title>Practice Session</Title>
          <Subtitle>
            <span data-testid="session-target-size">{effectiveTargetSize}</span>{' '}
            target -{' '}
            <span data-testid="session-distance">{selectedDistance.label}</span>{' '}
            -{' '}
            <span data-testid="session-arrow-count">
              {currentEnd?.arrows.length || 0}
            </span>{' '}
            arrows - end #
            <span data-testid="session-end-number">
              {currentEnd?.endNumber || 1}
            </span>
          </Subtitle>
        </SessionTitle>
        <Selectors>
          <SelectorGroup>
            <TargetSizeSelector
              currentEnd={currentEnd}
              onSelect={handleTargetSizeSelect}
              data-testid="target-size-selector"
            />
            <BowTypeSelector data-testid="bow-type-selector" />
            <DistanceSelector
              currentEnd={currentEnd}
              onSelect={handleDistanceSelect}
              fixedDistance={round?.distance}
              data-testid="distance-selector"
            />
          </SelectorGroup>
          <SelectorGroup>
            <MetricsButton />
            <ProfileButton
              ref={profileButtonRef}
              onClick={handleProfileClick}
              data-testid="profile-button"
            />
          </SelectorGroup>
        </Selectors>
      </PracticeHeader>

      <TargetArea data-testid="target-container">
        <Target
          size={effectiveTargetSize}
          arrows={currentEnd?.arrows || []}
          onTargetClick={handleTargetClick}
          width={responsiveTargetSize.width}
          height={responsiveTargetSize.height}
          showNumbers={!isMobile}
          expansionFactor={isMobile ? 1.3 : 1.8}
          data-testid="target"
        />

        {/* Hidden file input for camera attachment */}
        <HiddenFileInput
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFileUploadAndFinishEnd}
          capture={isMobile ? 'environment' : undefined}
        />
      </TargetArea>

      <ControlsContainer>
        <Controls>
          <ControlButton
            onClick={removeLastArrow}
            disabled={
              !currentEnd || currentEnd.arrows.length === 0 || isUndoing
            }
          >
            Undo
          </ControlButton>

          <FinishEndButtonContainer>
            <ControlButton
              $variant="primary"
              $isConnected="left"
              onClick={handleFinishEnd}
              disabled={!canFinishEnd || isUploading}
            >
              {isUploading ? 'Uploading...' : 'Finish End'}
            </ControlButton>

            <CameraButton
              $variant="primary"
              $isConnected="right"
              onClick={handleCameraClick}
              disabled={!canFinishEnd || isUploading}
              title="Take picture and finish end"
              data-testid="camera-finish-end-button"
            >
              📷
            </CameraButton>
          </FinishEndButtonContainer>

          <ControlButton $variant="danger" onClick={handleFinishSession}>
            Finish Session
          </ControlButton>
        </Controls>
      </ControlsContainer>

      {/* Below the target, so the target keeps its place on small screens */}
      <RoundArea>
        <RoundPanel
          round={round}
          ends={session?.ends ?? []}
          canChange={canSetRound}
          onSelect={handleRoundSelect}
          best={roundBest}
        />
      </RoundArea>

      <UserProfileModal
        isOpen={isProfileModalOpen}
        onClose={handleProfileModalClose}
        triggerElementRef={profileButtonRef as React.RefObject<HTMLElement>}
      />
    </ActiveSessionContainer>
  );
};
