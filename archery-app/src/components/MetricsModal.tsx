import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { useMetrics } from '../hooks/useMetrics';
import { MetricsFilters } from './MetricsFilters';
import { SummaryStatsCards } from './SummaryStatsCards';
import { ConsistencyChart } from './ConsistencyChart';
import { GroupingAnalysis } from './GroupingAnalysis';
import { ScoreBreakdownPanel } from './ScoreBreakdownPanel';
import { SessionHistoryList } from './SessionHistoryList';
import { SessionDetailView } from './SessionDetailView';
import { PersonalBestsPanel } from './PersonalBestsPanel';

interface MetricsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const Overlay = styled.div<{ $isOpen: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: ${(props) => (props.$isOpen ? 'flex' : 'none')};
  justify-content: center;
  align-items: center;
  z-index: 1000;
  padding: 20px;

  @media (max-width: 768px) {
    padding: 0;
    align-items: flex-start;
  }
`;

const ModalContainer = styled.div`
  background: #ffffff;
  border-radius: 16px;
  width: 100%;
  max-width: 1200px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  box-shadow:
    0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04);

  @media (max-width: 768px) {
    max-height: 100vh;
    border-radius: 0;
    height: 100vh;
  }
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px;
  border-bottom: 2px solid #e5e7eb;

  @media (max-width: 768px) {
    padding: 16px;
  }
`;

const ModalTitle = styled.h2`
  font-size: 24px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`;

const CloseButton = styled.button`
  background: transparent;
  border: none;
  font-size: 28px;
  color: #6b7280;
  cursor: pointer;
  padding: 4px 8px;
  line-height: 1;
  transition: all 0.2s ease;
  border-radius: 8px;

  &:hover {
    background: #f3f4f6;
    color: #1f2937;
  }

  &:active {
    transform: scale(0.95);
  }
`;

const ModalBody = styled.div`
  overflow-y: auto;
  padding: 24px;
  flex: 1;

  @media (max-width: 768px) {
    padding: 16px;
  }

  /* Custom scrollbar */
  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-track {
    background: #f3f4f6;
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: #d1d5db;
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: #9ca3af;
  }
`;

const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 80px 20px;
  color: #6b7280;
  font-size: 16px;
`;

const ErrorContainer = styled.div`
  padding: 40px 20px;
  text-align: center;
`;

const ErrorTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: #ef4444;
  margin: 0 0 12px 0;
`;

const ErrorMessage = styled.p`
  font-size: 14px;
  color: #6b7280;
  margin: 0;
`;

const RetryButton = styled.button`
  margin-top: 16px;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 600;
  color: #ffffff;
  background: #3b82f6;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #2563eb;
  }

  &:active {
    transform: scale(0.98);
  }
`;

const Tabs = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
  border-bottom: 2px solid #e5e7eb;
`;

const Tab = styled.button<{ $active: boolean }>`
  background: transparent;
  border: none;
  border-bottom: 3px solid
    ${(props) => (props.$active ? '#3b82f6' : 'transparent')};
  margin-bottom: -2px;
  padding: 8px 16px;
  font-size: 14px;
  font-weight: 600;
  color: ${(props) => (props.$active ? '#1f2937' : '#6b7280')};
  cursor: pointer;
`;

type MetricsTab = 'overview' | 'history';

/**
 * MetricsModal - Main performance metrics dashboard
 *
 * Features:
 * - Full-screen modal overlay
 * - Metrics filters
 * - Summary statistics cards
 * - Session consistency chart
 * - Score breakdown (rings, misses, average by arrow position)
 * - Grouping analysis visualization
 * - Session history; a row or a chart point opens the session detail
 * - ESC key to close
 * - Click outside to close
 * - Loading and error states
 */
export const MetricsModal: React.FC<MetricsModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [tab, setTab] = useState<MetricsTab>('overview');
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(
    null
  );
  // The list or overview stays mounted (hidden) under a session's detail, so
  // going back keeps the pages loaded with "Show more"; and its scroll position
  const bodyRef = useRef<HTMLDivElement>(null);
  const listScrollTop = useRef(0);
  const openSession = (id: string) => {
    listScrollTop.current = bodyRef.current?.scrollTop ?? 0;
    setSelectedSessionId(id);
  };
  useLayoutEffect(() => {
    if (!bodyRef.current) return;
    bodyRef.current.scrollTop = selectedSessionId ? 0 : listScrollTop.current;
  }, [selectedSessionId]);
  const { data, loading, error, filters, setFilters, refetch } = useMetrics(
    undefined,
    isOpen && tab === 'overview'
  );

  // Reopening starts from the overview
  useEffect(() => {
    if (!isOpen) {
      setSelectedSessionId(null);
      setTab('overview');
    }
  }, [isOpen]);

  // Handle ESC key to close modal
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        // From a session's detail, Esc goes back to where it was opened
        if (selectedSessionId) setSelectedSessionId(null);
        else onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose, selectedSessionId]);

  // Handle click outside modal
  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) {
    return null;
  }

  return (
    <Overlay $isOpen={isOpen} onClick={handleOverlayClick}>
      <ModalContainer>
        <ModalHeader>
          <ModalTitle>Performance Metrics</ModalTitle>
          <CloseButton onClick={onClose} aria-label="Close modal">
            ×
          </CloseButton>
        </ModalHeader>

        <ModalBody ref={bodyRef}>
          {selectedSessionId && (
            <SessionDetailView
              sessionId={selectedSessionId}
              onBack={() => setSelectedSessionId(null)}
            />
          )}
          <div hidden={selectedSessionId !== null}>
            <Tabs role="tablist">
              <Tab
                role="tab"
                aria-selected={tab === 'overview'}
                $active={tab === 'overview'}
                data-testid="metrics-tab-overview"
                onClick={() => setTab('overview')}
              >
                Overview
              </Tab>
              <Tab
                role="tab"
                aria-selected={tab === 'history'}
                $active={tab === 'history'}
                data-testid="metrics-tab-history"
                onClick={() => setTab('history')}
              >
                History
              </Tab>
            </Tabs>

            {tab === 'history' ? (
              <SessionHistoryList onSessionClick={openSession} />
            ) : (
              <>
                <MetricsFilters
                  filters={filters}
                  onFiltersChange={setFilters}
                />

                {loading && (
                  <LoadingContainer>Loading metrics...</LoadingContainer>
                )}

                {error && (
                  <ErrorContainer>
                    <ErrorTitle>Error Loading Metrics</ErrorTitle>
                    <ErrorMessage>{error}</ErrorMessage>
                    <RetryButton onClick={refetch}>Retry</RetryButton>
                  </ErrorContainer>
                )}

                {!loading && !error && data && (
                  <>
                    <SummaryStatsCards summary={data.summary} />
                    <ConsistencyChart
                      sessions={data.sessions}
                      onSessionClick={openSession}
                    />
                    <ScoreBreakdownPanel breakdown={data.breakdown} />
                    <PersonalBestsPanel onSessionClick={openSession} />
                    <GroupingAnalysis data={data} />
                  </>
                )}
              </>
            )}
          </div>
        </ModalBody>
      </ModalContainer>
    </Overlay>
  );
};
