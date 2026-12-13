import { useState, useEffect } from 'react';
import styled from 'styled-components';
import {
  getUnsyncedSessions,
  getSyncQueue,
  clearOfflineData,
  type OfflineSession,
  type SyncQueueItem,
} from '../utils/offlineStorage';
import { getAllStorageKeys } from '../utils/storage';
import { refreshSyncStatus } from '../utils/syncManager';

const Container = styled.div`
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
`;

const Title = styled.h2`
  font-size: 24px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;

const BackButton = styled.button`
  padding: 8px 16px;
  border-radius: 6px;
  background: #f9fafb;
  color: #374151;
  border: 1px solid #d1d5db;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s ease;

  &:hover {
    background: #f3f4f6;
  }
`;

const Card = styled.div`
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  border: 1px solid #e5e7eb;
`;

const CardTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 20px;
`;

const StatCard = styled.div`
  background: #f9fafb;
  border-radius: 8px;
  padding: 16px;
  border: 1px solid #e5e7eb;
`;

const StatLabel = styled.div`
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const StatValue = styled.div`
  font-size: 24px;
  font-weight: bold;
  color: #1f2937;
`;

const Button = styled.button<{ $variant?: 'primary' | 'danger' }>`
  padding: 10px 20px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  border: none;
  transition: all 0.2s ease;
  margin-right: 12px;

  ${(props) =>
    props.$variant === 'danger'
      ? `
    background: #ef4444;
    color: white;
    &:hover { background: #dc2626; }
  `
      : `
    background: #3b82f6;
    color: white;
    &:hover { background: #2563eb; }
  `}

  &:disabled {
    background: #d1d5db;
    cursor: not-allowed;
  }
`;

const SessionTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
`;

const TableHeader = styled.th`
  text-align: left;
  padding: 12px;
  background: #f9fafb;
  border-bottom: 2px solid #e5e7eb;
  color: #6b7280;
  font-weight: 600;
`;

const TableCell = styled.td`
  padding: 12px;
  border-bottom: 1px solid #e5e7eb;
  color: #1f2937;
`;

const Badge = styled.span<{ $variant: 'success' | 'warning' | 'error' }>`
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;

  ${(props) => {
    switch (props.$variant) {
      case 'success':
        return 'background: #d1fae5; color: #065f46;';
      case 'warning':
        return 'background: #fef3c7; color: #92400e;';
      case 'error':
        return 'background: #fee2e2; color: #991b1b;';
    }
  }}
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 40px;
  color: #6b7280;
`;

export const AdminOfflineDiagnostics: React.FC<{ onBack: () => void }> = ({
  onBack,
}) => {
  const [unsyncedSessions, setUnsyncedSessions] = useState<OfflineSession[]>(
    []
  );
  const [syncQueue, setSyncQueue] = useState<SyncQueueItem[]>([]);
  const [authKeys, setAuthKeys] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [sessions, queue, keys] = await Promise.all([
        getUnsyncedSessions(),
        getSyncQueue(),
        getAllStorageKeys(),
      ]);

      setUnsyncedSessions(sessions);
      setSyncQueue(queue);
      setAuthKeys(keys);
    } catch (error) {
      console.error('Failed to load offline diagnostics:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleClearOfflineData = async () => {
    if (!showConfirm) {
      setShowConfirm(true);
      return;
    }

    try {
      await clearOfflineData();
      // Notify SyncManager to update its in-memory pending count
      await refreshSyncStatus();
      await loadData();
      setShowConfirm(false);
      alert('Offline data cleared successfully');
    } catch (error) {
      console.error('Failed to clear offline data:', error);
      alert('Failed to clear offline data: ' + (error as Error).message);
    }
  };

  if (isLoading) {
    return (
      <Container>
        <Header>
          <Title>Offline Storage Diagnostics</Title>
          <BackButton onClick={onBack}>← Back to Dashboard</BackButton>
        </Header>
        <EmptyState>Loading diagnostics...</EmptyState>
      </Container>
    );
  }

  const totalArrows = unsyncedSessions.reduce(
    (sum, session) => sum + session.arrowCount,
    0
  );

  return (
    <Container>
      <Header>
        <Title>Offline Storage Diagnostics</Title>
        <BackButton onClick={onBack}>← Back to Dashboard</BackButton>
      </Header>

      <Card>
        <CardTitle>Storage Statistics</CardTitle>
        <StatsGrid>
          <StatCard>
            <StatLabel>Unsynced Sessions</StatLabel>
            <StatValue>{unsyncedSessions.length}</StatValue>
          </StatCard>
          <StatCard>
            <StatLabel>Total Arrows (Offline)</StatLabel>
            <StatValue>{totalArrows}</StatValue>
          </StatCard>
          <StatCard>
            <StatLabel>Sync Queue Items</StatLabel>
            <StatValue>{syncQueue.length}</StatValue>
          </StatCard>
          <StatCard>
            <StatLabel>Auth Storage Keys</StatLabel>
            <StatValue>{authKeys.length}</StatValue>
          </StatCard>
        </StatsGrid>
      </Card>

      <Card>
        <CardTitle>Unsynced Offline Sessions</CardTitle>
        {unsyncedSessions.length === 0 ? (
          <EmptyState>No unsynced sessions found</EmptyState>
        ) : (
          <SessionTable>
            <thead>
              <tr>
                <TableHeader>Session ID</TableHeader>
                <TableHeader>Arrows</TableHeader>
                <TableHeader>Score</TableHeader>
                <TableHeader>Settings</TableHeader>
                <TableHeader>Last Modified</TableHeader>
                <TableHeader>Status</TableHeader>
              </tr>
            </thead>
            <tbody>
              {unsyncedSessions.map((session) => (
                <tr key={session.id}>
                  <TableCell>
                    <code style={{ fontSize: '12px' }}>
                      {session.id.substring(0, 20)}...
                    </code>
                  </TableCell>
                  <TableCell>{session.arrowCount}</TableCell>
                  <TableCell>
                    {session.totalScore} (avg: {session.average.toFixed(1)})
                  </TableCell>
                  <TableCell>
                    {session.settings.bowType} / {session.settings.distance} /{' '}
                    {session.settings.targetSize}
                  </TableCell>
                  <TableCell>
                    {new Date(session.lastModified).toLocaleString()}
                  </TableCell>
                  <TableCell>
                    <Badge $variant={session.isSynced ? 'success' : 'warning'}>
                      {session.isSynced ? 'Synced' : 'Pending'}
                    </Badge>
                  </TableCell>
                </tr>
              ))}
            </tbody>
          </SessionTable>
        )}
      </Card>

      <Card>
        <CardTitle>Sync Queue</CardTitle>
        {syncQueue.length === 0 ? (
          <EmptyState>No items in sync queue</EmptyState>
        ) : (
          <SessionTable>
            <thead>
              <tr>
                <TableHeader>Type</TableHeader>
                <TableHeader>Endpoint</TableHeader>
                <TableHeader>Retries</TableHeader>
                <TableHeader>Timestamp</TableHeader>
                <TableHeader>Status</TableHeader>
              </tr>
            </thead>
            <tbody>
              {syncQueue.map((item) => (
                <tr key={item.id}>
                  <TableCell>
                    <Badge
                      $variant={
                        item.type === 'add-arrow'
                          ? 'success'
                          : item.type === 'create-session'
                            ? 'warning'
                            : 'error'
                      }
                    >
                      {item.type}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <code style={{ fontSize: '12px' }}>{item.endpoint}</code>
                  </TableCell>
                  <TableCell>
                    {item.retryCount} / 5
                    {item.lastError && (
                      <div style={{ fontSize: '11px', color: '#dc2626' }}>
                        {item.lastError}
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
                    {new Date(item.timestamp).toLocaleString()}
                  </TableCell>
                  <TableCell>
                    <Badge
                      $variant={
                        item.retryCount >= 5
                          ? 'error'
                          : item.retryCount > 0
                            ? 'warning'
                            : 'success'
                      }
                    >
                      {item.retryCount >= 5
                        ? 'Failed'
                        : item.retryCount > 0
                          ? 'Retrying'
                          : 'Pending'}
                    </Badge>
                  </TableCell>
                </tr>
              ))}
            </tbody>
          </SessionTable>
        )}
      </Card>

      <Card>
        <CardTitle>Danger Zone</CardTitle>
        <p style={{ color: '#6b7280', marginBottom: '16px' }}>
          Clear all offline data including unsynced sessions, arrows, and sync
          queue. This action cannot be undone. Auth tokens will be preserved.
        </p>
        <Button
          $variant="danger"
          onClick={handleClearOfflineData}
          disabled={unsyncedSessions.length === 0 && syncQueue.length === 0}
        >
          {showConfirm ? 'Click Again to Confirm' : 'Clear Offline Data'}
        </Button>
        {showConfirm && (
          <Button onClick={() => setShowConfirm(false)}>Cancel</Button>
        )}
      </Card>
    </Container>
  );
};
