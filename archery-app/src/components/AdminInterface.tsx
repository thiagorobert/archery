import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { RefreshCw, Target, LogOut } from 'lucide-react';
import { AdminDashboard } from './AdminDashboard';
import { AdminDataTables } from './AdminDataTables';
import { AdminAuditLogsTable } from './AdminAuditLogsTable';
import { AdminOfflineDiagnostics } from './AdminOfflineDiagnostics';
import { CenteredMessage } from './CenteredMessage';
import { adminApi } from '../utils/api';

const Container = styled.div`
  min-height: 100vh;
  background: #f8f9fa;
  padding-bottom: 60px;
`;

const DebugPanel = styled.div`
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: #1f2937;
  color: #e5e7eb;
  padding: 8px 16px;
  font-family: 'Courier New', monospace;
  font-size: 11px;
  border-top: 2px solid #374151;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const DebugLine = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const StatusLight = styled.div<{ $status: 'online' | 'offline' | 'checking' }>`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${(props) => {
    switch (props.$status) {
      case 'online':
        return '#10b981';
      case 'offline':
        return '#ef4444';
      case 'checking':
        return '#f59e0b';
    }
  }};
  box-shadow: 0 0 8px
    ${(props) => {
      switch (props.$status) {
        case 'online':
          return 'rgba(16, 185, 129, 0.6)';
        case 'offline':
          return 'rgba(239, 68, 68, 0.6)';
        case 'checking':
          return 'rgba(245, 158, 11, 0.6)';
      }
    }};
`;

const Navigation = styled.nav`
  background: white;
  border-bottom: 1px solid #e5e7eb;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 64px;

  @media (max-width: 768px) {
    padding: 0 10px;
    flex-direction: column;
    height: auto;
    padding: 10px;
    gap: 10px;
  }
`;

const NavBrand = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const Logo = styled.h1`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 18px;
  }
`;

const AdminBadge = styled.span`
  background: #ef4444;
  color: white;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
`;

const AdminTitle = styled.h1`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 18px;
  }
`;

const NavActions = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  @media (max-width: 768px) {
    width: 100%;
    justify-content: space-between;
  }
`;

const NavButton = styled.button<{
  $variant?: 'primary' | 'secondary' | 'danger';
}>`
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  border: none;
  transition: all 0.2s ease;

  ${(props) => {
    switch (props.$variant) {
      case 'primary':
        return `
          background: #3b82f6;
          color: white;
          &:hover { background: #2563eb; }
        `;
      case 'danger':
        return `
          background: #ef4444;
          color: white;
          &:hover { background: #dc2626; }
        `;
      default:
        return `
          background: #f9fafb;
          color: #374151;
          border: 1px solid #d1d5db;
          &:hover { background: #f3f4f6; }
        `;
    }
  }}

  @media (max-width: 768px) {
    padding: 6px 12px;
    font-size: 12px;
  }
`;

const IconButton = styled.button<{
  $variant?: 'primary' | 'secondary' | 'danger';
}>`
  position: relative;
  padding: 8px;
  border-radius: 6px;
  cursor: pointer;
  border: none;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  ${(props) => {
    switch (props.$variant) {
      case 'primary':
        return `
          background: #3b82f6;
          color: white;
          &:hover { background: #2563eb; }
        `;
      case 'danger':
        return `
          background: #ef4444;
          color: white;
          &:hover { background: #dc2626; }
        `;
      default:
        return `
          background: #f9fafb;
          color: #374151;
          border: 1px solid #d1d5db;
          &:hover { background: #f3f4f6; }
        `;
    }
  }}

  &::after {
    content: attr(data-tooltip);
    position: absolute;
    bottom: -35px;
    left: 50%;
    transform: translateX(-50%);
    background: #1f2937;
    color: white;
    padding: 6px 12px;
    border-radius: 6px;
    font-size: 12px;
    white-space: nowrap;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.2s ease;
    z-index: 1000;
  }

  &:hover::after {
    opacity: 1;
  }

  @media (max-width: 768px) {
    padding: 6px;
  }
`;

const MobileNavToggle = styled.button`
  display: none;
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
  color: #374151;

  @media (max-width: 768px) {
    display: block;
  }
`;

const MobileNavMenu = styled.div<{ $isOpen: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  display: ${(props) => (props.$isOpen ? 'flex' : 'none')};
  justify-content: flex-end;

  @media (min-width: 769px) {
    display: none;
  }
`;

const MobileNavPanel = styled.div`
  width: 280px;
  height: 100%;
  background: white;
  padding: 20px;
  box-shadow: -4px 0 12px rgba(0, 0, 0, 0.15);
  overflow-y: auto;
`;

const MobileNavHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;

const MobileNavTitle = styled.h2`
  font-size: 16px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;

const MobileNavClose = styled.button`
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
  color: #6b7280;
`;

const MobileNavItem = styled.button<{ $active?: boolean }>`
  width: 100%;
  padding: 12px 16px;
  text-align: left;
  background: ${(props) => (props.$active ? '#f0f9ff' : 'transparent')};
  border: 1px solid ${(props) => (props.$active ? '#bfdbfe' : 'transparent')};
  border-radius: 8px;
  color: ${(props) => (props.$active ? '#1d4ed8' : '#374151')};
  cursor: pointer;
  margin-bottom: 8px;
  font-size: 14px;
  transition: all 0.2s ease;

  &:hover {
    background: #f9fafb;
  }
`;

const ErrorMessage = styled.div`
  background: #fecaca;
  color: #dc2626;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #f87171;
  margin: 20px;
`;

const AdminTokenModal = styled.div<{ $isOpen: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: ${(props) => (props.$isOpen ? 'flex' : 'none')};
  justify-content: center;
  align-items: center;
  z-index: 1001;
`;

const ModalContent = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 400px;
  width: 90%;
  margin: 20px;
`;

const ModalTitle = styled.h3`
  font-size: 18px;
  font-weight: bold;
  color: #1f2937;
  margin: 0 0 16px 0;
`;

const ModalInput = styled.input`
  width: 100%;
  padding: 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  margin-bottom: 16px;
  background: white;
  color: #1f2937;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;

const ModalActions = styled.div`
  display: flex;
  gap: 8px;
  justify-content: flex-end;
`;

type AdminSection =
  | 'dashboard'
  | 'users'
  | 'sessions'
  | 'arrows'
  | 'ends'
  | 'end-pictures'
  | 'profile-pictures'
  | 'audit-logs'
  | 'offline-diagnostics';

export const AdminInterface: React.FC = () => {
  const navigate = useNavigate();
  const [currentSection, setCurrentSection] =
    useState<AdminSection>('dashboard');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showTokenModal, setShowTokenModal] = useState(false);
  const [adminToken, setAdminToken] = useState('');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [backendStatus, setBackendStatus] = useState<
    'online' | 'offline' | 'checking'
  >('checking');
  const [backendUrl, setBackendUrl] = useState<string>('');
  const [databaseFile, setDatabaseFile] = useState<string>('');

  useEffect(() => {
    checkAdminAccess();
  }, []);

  useEffect(() => {
    // Only start checking when authenticated
    if (!isAuthenticated) {
      return;
    }

    const checkBackendStatus = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/health`);
        if (response.ok) {
          const data = await response.json();
          setBackendStatus('online');
          setBackendUrl(import.meta.env.VITE_API_URL || 'Not configured');
          setDatabaseFile(data.database || 'Unknown');
        } else {
          setBackendStatus('offline');
        }
      } catch {
        setBackendStatus('offline');
        setBackendUrl(import.meta.env.VITE_API_URL || 'Not configured');
        setDatabaseFile('Unable to connect');
      }
    };

    // Check immediately and then every 5 seconds
    checkBackendStatus();
    const interval = setInterval(checkBackendStatus, 5000);

    return () => clearInterval(interval);
  }, [isAuthenticated]);

  const checkAdminAccess = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Try to access admin dashboard
      await adminApi.getDashboard();
      setIsAuthenticated(true);
    } catch {
      // Check if we have an admin token saved
      const savedToken = await adminApi.getAdminToken();
      if (savedToken) {
        // Try with saved token
        try {
          await adminApi.getDashboard();
          setIsAuthenticated(true);
        } catch {
          // Saved token is invalid
          await adminApi.clearAdminToken();
          setShowTokenModal(true);
        }
      } else {
        // No token, need authentication
        setShowTokenModal(true);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleTokenSubmit = async () => {
    if (!adminToken.trim()) {
      alert('Please enter an admin token');
      return;
    }

    try {
      await adminApi.setAdminToken(adminToken.trim());
      await adminApi.getDashboard();
      setIsAuthenticated(true);
      setShowTokenModal(false);
      setAdminToken(''); // Clear token from state immediately
      setError(null);
    } catch {
      setError('Invalid admin token. Please check your credentials.');
      await adminApi.clearAdminToken();
      setAdminToken(''); // Clear token on failure as well
    }
  };

  const handleLogout = async () => {
    await adminApi.clearAdminToken();
    setIsAuthenticated(false);
    navigate('/');
  };

  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1);
  };

  const navigationItems = [
    { key: 'users' as AdminSection, label: '👥 Users', count: null },
    { key: 'sessions' as AdminSection, label: '🎯 Sessions', count: null },
    { key: 'arrows' as AdminSection, label: '🏹 Arrow Hits', count: null },
    { key: 'ends' as AdminSection, label: '🎯 Ends', count: null },
    {
      key: 'end-pictures' as AdminSection,
      label: '📸 End Pictures',
      count: null,
    },
    {
      key: 'profile-pictures' as AdminSection,
      label: '👤 Profile Pictures',
      count: null,
    },
    { key: 'audit-logs' as AdminSection, label: '📋 Audit Logs', count: null },
    {
      key: 'offline-diagnostics' as AdminSection,
      label: '💾 Offline Storage',
      count: null,
    },
  ];

  if (isLoading) {
    return <CenteredMessage title="Checking admin access..." showSpinner />;
  }

  if (!isAuthenticated) {
    return (
      <Container>
        <Navigation>
          <NavBrand>
            <Logo>AIrcherlog</Logo>
            <AdminBadge>Admin Access Required</AdminBadge>
          </NavBrand>
          <NavActions>
            <NavButton onClick={() => navigate('/')}>
              ← Back to Practice
            </NavButton>
          </NavActions>
        </Navigation>

        {error && <ErrorMessage>{error}</ErrorMessage>}

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '60vh',
          }}
        >
          <div
            style={{ textAlign: 'center', maxWidth: '400px', padding: '20px' }}
          >
            <h2 style={{ color: '#1f2937', marginBottom: '16px' }}>
              Admin Authentication Required
            </h2>
            <p style={{ color: '#6b7280', marginBottom: '24px' }}>
              You need admin privileges to access this interface. Please provide
              your admin token or ensure your user account has admin rights.
            </p>
            <NavButton
              $variant="primary"
              onClick={() => setShowTokenModal(true)}
            >
              Enter Admin Token
            </NavButton>
          </div>
        </div>

        <AdminTokenModal $isOpen={showTokenModal}>
          <ModalContent role="dialog" aria-labelledby="admin-modal-title">
            <ModalTitle id="admin-modal-title">Admin Authentication</ModalTitle>
            <p
              style={{
                color: '#6b7280',
                marginBottom: '16px',
                fontSize: '14px',
              }}
            >
              Enter your admin token to access the admin interface.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleTokenSubmit();
              }}
            >
              <ModalInput
                type="password"
                placeholder="Admin token..."
                value={adminToken}
                onChange={(e) => setAdminToken(e.target.value)}
              />
              <ModalActions>
                <NavButton
                  type="button"
                  onClick={() => setShowTokenModal(false)}
                >
                  Cancel
                </NavButton>
                <NavButton type="submit" $variant="primary">
                  Authenticate
                </NavButton>
              </ModalActions>
            </form>
          </ModalContent>
        </AdminTokenModal>
      </Container>
    );
  }

  return (
    <Container>
      <Navigation>
        <NavBrand>
          <MobileNavToggle onClick={() => setMobileNavOpen(true)}>
            ☰
          </MobileNavToggle>
          <AdminTitle>AIrcherlog Admin</AdminTitle>
        </NavBrand>

        {/* Desktop Navigation */}
        <NavActions
          style={{ display: window.innerWidth <= 768 ? 'none' : 'flex' }}
        >
          <IconButton
            onClick={handleRefresh}
            data-tooltip="Refresh"
            aria-label="Refresh"
          >
            <RefreshCw size={18} />
          </IconButton>
          <IconButton
            onClick={() => navigate('/')}
            data-tooltip="Practice"
            aria-label="Practice"
          >
            <Target size={18} />
          </IconButton>
          <IconButton
            $variant="danger"
            onClick={handleLogout}
            data-tooltip="Logout"
            aria-label="Logout"
          >
            <LogOut size={18} />
          </IconButton>
        </NavActions>

        {/* Mobile Navigation Toggle */}
        <NavActions
          style={{ display: window.innerWidth > 768 ? 'none' : 'flex' }}
        >
          <IconButton
            onClick={handleRefresh}
            data-tooltip="Refresh"
            aria-label="Refresh"
          >
            <RefreshCw size={16} />
          </IconButton>
          <IconButton
            onClick={() => navigate('/')}
            data-tooltip="Practice"
            aria-label="Practice"
          >
            <Target size={16} />
          </IconButton>
          <IconButton
            $variant="danger"
            onClick={handleLogout}
            data-tooltip="Logout"
            aria-label="Logout"
          >
            <LogOut size={16} />
          </IconButton>
        </NavActions>
      </Navigation>

      {/* Mobile Navigation Menu */}
      <MobileNavMenu $isOpen={mobileNavOpen}>
        <MobileNavPanel>
          <MobileNavHeader>
            <MobileNavTitle>Admin Menu</MobileNavTitle>
            <MobileNavClose onClick={() => setMobileNavOpen(false)}>
              ×
            </MobileNavClose>
          </MobileNavHeader>

          {navigationItems.map((item) => (
            <MobileNavItem
              key={item.key}
              $active={currentSection === item.key}
              onClick={() => {
                setCurrentSection(item.key);
                setMobileNavOpen(false);
              }}
            >
              {item.label}
            </MobileNavItem>
          ))}

          <div
            style={{
              marginTop: '24px',
              paddingTop: '16px',
              borderTop: '1px solid #e5e7eb',
            }}
          >
            <MobileNavItem
              onClick={() => {
                handleRefresh();
                setMobileNavOpen(false);
              }}
            >
              🔄 Refresh
            </MobileNavItem>
            <MobileNavItem
              onClick={() => {
                navigate('/');
                setMobileNavOpen(false);
              }}
            >
              🎯 Practice Session
            </MobileNavItem>
            <MobileNavItem
              onClick={() => {
                handleLogout();
                setMobileNavOpen(false);
              }}
            >
              🚪 Logout Admin
            </MobileNavItem>
          </div>
        </MobileNavPanel>
      </MobileNavMenu>

      {/* Main Content */}
      {currentSection === 'dashboard' && (
        <AdminDashboard
          key={refreshKey}
          onNavigate={(section: string) =>
            setCurrentSection(section as AdminSection)
          }
        />
      )}

      {[
        'users',
        'sessions',
        'arrows',
        'ends',
        'end-pictures',
        'profile-pictures',
      ].includes(currentSection) && (
        <AdminDataTables
          key={refreshKey}
          table={
            currentSection as
              | 'users'
              | 'sessions'
              | 'arrows'
              | 'ends'
              | 'end-pictures'
              | 'profile-pictures'
          }
          onBack={() => setCurrentSection('dashboard')}
        />
      )}

      {currentSection === 'audit-logs' && (
        <AdminAuditLogsTable
          key={refreshKey}
          onBack={() => setCurrentSection('dashboard')}
        />
      )}

      {currentSection === 'offline-diagnostics' && (
        <AdminOfflineDiagnostics
          key={refreshKey}
          onBack={() => setCurrentSection('dashboard')}
        />
      )}

      {/* Debug Panel */}
      <DebugPanel>
        <DebugLine>
          <StatusLight $status={backendStatus} />
          <span>Backend: {backendUrl}</span>
        </DebugLine>
        <DebugLine>
          <span>Database: {databaseFile}</span>
        </DebugLine>
      </DebugPanel>
    </Container>
  );
};
