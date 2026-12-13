import { useState, useEffect } from 'react';
import styled from 'styled-components';
import { adminApi } from '../utils/api';
import type { AdminDashboardData } from '../types/api';

const DashboardContainer = styled.div`
  min-height: 100vh;
  background: #f8f9fa;
  padding: 20px;

  @media (max-width: 768px) {
    padding: 10px;
  }
`;

const DataTablesSection = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  border: 1px solid #e5e7eb;
`;

const DataTablesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-top: 20px;
`;

const DataLink = styled.div`
  color: #3b82f6;
  cursor: pointer;
  padding: 12px 16px;
  border-radius: 8px;
  transition: all 0.2s ease;
  font-weight: 500;
  background: #f8f9fa;
  border: 1px solid #e5e7eb;
  font-size: 14px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  &:hover {
    background: #e5e7eb;
    color: #2563eb;
    border-color: #3b82f6;
  }
`;

const DangerButton = styled.button`
  color: white;
  background: #dc2626;
  cursor: pointer;
  padding: 12px 16px;
  border-radius: 8px;
  transition: all 0.2s ease;
  font-weight: 600;
  border: 2px solid #dc2626;
  font-size: 14px;
  width: 100%;
  text-align: center;
  grid-column: 1 / -1;

  &:hover {
    background: #b91c1c;
    border-color: #b91c1c;
    box-shadow: 0 4px 6px -1px rgba(220, 38, 38, 0.3);
  }

  &:active {
    transform: translateY(1px);
  }
`;

const LoadingSpinner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  font-size: 16px;
  color: #6b7280;
`;

const ErrorMessage = styled.div`
  background: #fecaca;
  color: #dc2626;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #f87171;
  margin-bottom: 20px;
`;

interface AdminDashboardProps {
  onNavigate: (section: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  onNavigate,
}) => {
  const [dashboardData, setDashboardData] = useState<AdminDashboardData | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadDashboardData();

    // Auto-refresh every 30 seconds
    const interval = setInterval(loadDashboardData, 30000);
    return () => clearInterval(interval);
  }, []);

  const loadDashboardData = async () => {
    try {
      setError(null);
      const data = await adminApi.getDashboard();
      setDashboardData(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to load dashboard data'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDatabaseReset = async () => {
    try {
      await adminApi.resetDatabase();
      alert('Database reset successfully');
      loadDashboardData();
    } catch (err) {
      alert(
        'Database reset failed: ' +
          (err instanceof Error ? err.message : 'Unknown error')
      );
    }
  };

  if (loading) {
    return (
      <DashboardContainer>
        <LoadingSpinner>Loading dashboard...</LoadingSpinner>
      </DashboardContainer>
    );
  }

  if (error) {
    return (
      <DashboardContainer>
        <ErrorMessage>
          Error: {error}
          <button onClick={loadDashboardData} style={{ marginLeft: '10px' }}>
            Retry
          </button>
        </ErrorMessage>
      </DashboardContainer>
    );
  }

  if (!dashboardData) {
    return null;
  }

  return (
    <DashboardContainer>
      <DataTablesSection>
        <DataTablesGrid>
          <DataLink
            onClick={() => onNavigate('users')}
            data-testid="admin-nav-users"
          >
            👥 Users ({dashboardData.statistics.totalUsers})
          </DataLink>
          <DataLink
            onClick={() => onNavigate('sessions')}
            data-testid="admin-nav-sessions"
          >
            📊 Sessions ({dashboardData.statistics.totalSessions})
          </DataLink>
          <DataLink
            onClick={() => onNavigate('arrows')}
            data-testid="admin-nav-arrows"
          >
            🎯 Arrow Hits ({dashboardData.statistics.totalArrows})
          </DataLink>
          <DataLink
            onClick={() => onNavigate('ends')}
            data-testid="admin-nav-ends"
          >
            🎪 Ends ({dashboardData.statistics.totalEnds})
          </DataLink>
          <DataLink
            onClick={() => onNavigate('end-pictures')}
            data-testid="admin-nav-end-pictures"
          >
            📷 End Pictures ({dashboardData.statistics.totalEndPictures})
          </DataLink>
          <DataLink
            onClick={() => onNavigate('profile-pictures')}
            data-testid="admin-nav-profile-pictures"
          >
            👤 User Pictures ({dashboardData.statistics.totalProfilePictures})
          </DataLink>
          <DataLink
            onClick={() => onNavigate('audit-logs')}
            data-testid="admin-nav-audit-logs"
          >
            📋 Audit Logs
          </DataLink>
          <DataLink
            onClick={() => onNavigate('offline-diagnostics')}
            data-testid="admin-nav-offline-diagnostics"
          >
            💾 Offline Storage
          </DataLink>
          <DangerButton
            onClick={handleDatabaseReset}
            data-testid="admin-database-reset"
          >
            ⚠️ Database Reset
          </DangerButton>
        </DataTablesGrid>
      </DataTablesSection>
    </DashboardContainer>
  );
};
