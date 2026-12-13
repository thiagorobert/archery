import { useState, useEffect, useCallback } from 'react';
import styled from 'styled-components';
import { adminApi } from '../utils/api';
import { AdminUserDetailModal } from './AdminUserDetailModal';
import { AdminSessionDetailModal } from './AdminSessionDetailModal';
import { AdminArrowDetailModal } from './AdminArrowDetailModal';
import { AdminEndDetailModal } from './AdminEndDetailModal';
import { AdminProfilePictureDetailModal } from './AdminProfilePictureDetailModal';
import { AdminEndPictureDetailModal } from './AdminEndPictureDetailModal';
import { MiniTargetButton } from './MiniTargetButton';
import { TargetVisualization } from './TargetVisualization';
import type {
  AdminUser,
  AdminSession,
  AdminArrow,
  AdminEnd,
  AdminProfilePicture,
  AdminEndPicture,
  PaginationInfo,
  TargetSize,
  ArrowHit,
} from '../types/api';

const Container = styled.div`
  min-height: 100vh;
  background: #f8f9fa;
  padding: 20px;

  @media (max-width: 768px) {
    padding: 10px;
  }
`;

const Header = styled.div`
  background: white;
  border-radius: 12px;
  padding: 20px 40px;
  margin-bottom: 20px;
  border: 1px solid #e5e7eb;
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 768px) {
    padding: 15px 20px;
    flex-direction: column;
    gap: 15px;
    align-items: stretch;
  }
`;

const BackButton = styled.button`
  padding: 8px 16px;
  background: #f9fafb;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  color: #374151;
  cursor: pointer;
  font-size: 14px;

  &:hover {
    background: #f3f4f6;
  }
`;

const Title = styled.h1`
  font-size: 24px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
  flex: 1;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`;

const ExportButton = styled.button`
  padding: 8px 16px;
  background: #10b981;
  border: none;
  border-radius: 6px;
  color: white;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;

  &:hover {
    background: #059669;
  }
`;

const FiltersContainer = styled.div`
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  border: 1px solid #e5e7eb;
`;

const FiltersTitle = styled.h3`
  font-size: 16px;
  font-weight: bold;
  color: #1f2937;
  margin: 0 0 16px 0;
`;

const FiltersGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 16px;
`;

const FilterInput = styled.input`
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  background: white;
  color: #1f2937;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;

const FilterSelect = styled.select`
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  background: white;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;

const FilterActions = styled.div`
  display: flex;
  gap: 8px;
  justify-content: flex-end;

  @media (max-width: 768px) {
    justify-content: stretch;
  }
`;

const FilterButton = styled.button<{ $variant?: 'primary' | 'secondary' }>`
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;

  ${(props) =>
    props.$variant === 'primary'
      ? `
    background: #3b82f6;
    color: white;
    border: 1px solid #3b82f6;
    &:hover { background: #2563eb; }
  `
      : `
    background: #f9fafb;
    color: #374151;
    border: 1px solid #d1d5db;
    &:hover { background: #f3f4f6; }
  `}

  @media (max-width: 768px) {
    flex: 1;
  }
`;

const TableContainer = styled.div`
  background: white;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  overflow: hidden;
`;

const TableHeader = styled.div`
  background: #f9fafb;
  padding: 16px 20px;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const TableTitle = styled.h3`
  font-size: 16px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;

const ResultsCount = styled.span`
  font-size: 14px;
  color: #6b7280;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const TableHead = styled.thead`
  background: #f9fafb;
`;

const TableBody = styled.tbody``;

const TableRow = styled.tr`
  border-bottom: 1px solid #f3f4f6;

  &:hover {
    background: #f9fafb;
  }
`;

const TableHeaderCell = styled.th`
  padding: 12px 16px;
  text-align: left;
  font-size: 14px;
  font-weight: bold;
  color: #374151;
  border-bottom: 1px solid #e5e7eb;
`;

const TableCell = styled.td`
  padding: 12px 16px;
  font-size: 12px;
  color: #4b5563;
  max-width: 150px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const StatusBadge = styled.span<{
  $status: 'active' | 'complete' | 'incomplete';
}>`
  padding: 4px 8px;
  border-radius: 10px;
  font-size: 10px;
  font-weight: 500;

  ${(props) => {
    switch (props.$status) {
      case 'active':
        return `
          background: #dbeafe;
          color: #1d4ed8;
          border: 1px solid #bfdbfe;
        `;
      case 'complete':
        return `
          background: #dcfce7;
          color: #059669;
          border: 1px solid #bbf7d0;
        `;
      default:
        return `
          background: #fef3c7;
          color: #d97706;
          border: 1px solid #fde68a;
        `;
    }
  }}
`;

const ActionButton = styled.button`
  padding: 4px 8px;
  background: #f9fafb;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  color: #374151;
  cursor: pointer;
  font-size: 10px;

  &:hover {
    background: #f3f4f6;
  }
`;

const VisualizeIconButton = styled.button`
  padding: 4px;
  background: white;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 70px;
  height: 70px;

  &:hover {
    background: #f9fafb;
    border-color: #9ca3af;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  }

  &:active {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const TargetIcon = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: conic-gradient(
    from 0deg,
    #ffd700 0deg 90deg,
    #cc0000 90deg 180deg,
    #0066cc 180deg 270deg,
    #000000 270deg 360deg
  );
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;

  &::before {
    content: '👁';
    font-size: 20px;
    position: absolute;
    background: white;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

const DeleteButton = styled.button`
  padding: 4px 8px;
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 4px;
  color: #dc2626;
  cursor: pointer;
  font-size: 10px;
  margin-left: 4px;

  &:hover {
    background: #fee2e2;
    border-color: #f87171;
  }

  &:active {
    background: #fecaca;
  }
`;

const ActionsContainer = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
`;

const Pagination = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-top: 1px solid #e5e7eb;
  background: #f9fafb;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 16px;
  }
`;

const PaginationInfo = styled.span`
  font-size: 14px;
  color: #6b7280;
`;

const PaginationControls = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;

const PaginationButton = styled.button<{ $active?: boolean }>`
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  border: 1px solid #d1d5db;

  ${(props) =>
    props.$active
      ? `
    background: #3b82f6;
    color: white;
    border-color: #3b82f6;
  `
      : `
    background: #f9fafb;
    color: #374151;
    &:hover { background: #f3f4f6; }
  `}

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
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

// Mobile card view for responsive design
const MobileCard = styled.div`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;

  @media (min-width: 769px) {
    display: none;
  }
`;

const MobileCardField = styled.div`
  font-size: 12px;
  margin-bottom: 8px;

  strong {
    color: #1f2937;
    font-weight: 500;
  }

  span {
    color: #6b7280;
  }
`;

const DesktopTable = styled.div`
  @media (max-width: 768px) {
    display: none;
  }
`;

const VisualizationModal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const VisualizationModalContent = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 600px;
  width: 90%;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  outline: none;
`;

const VisualizationModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;

const VisualizationModalTitle = styled.h2`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 24px;
  color: #6b7280;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;

  &:hover {
    background: #f3f4f6;
    color: #374151;
  }
`;

interface AdminDataTablesProps {
  table:
    | 'users'
    | 'sessions'
    | 'arrows'
    | 'ends'
    | 'end-pictures'
    | 'profile-pictures';
  onBack: () => void;
}

export const AdminDataTables: React.FC<AdminDataTablesProps> = ({
  table,
  onBack,
}) => {
  const [data, setData] = useState<
    | AdminUser[]
    | AdminSession[]
    | AdminArrow[]
    | AdminEnd[]
    | AdminEndPicture[]
    | AdminProfilePicture[]
  >([]);
  const [pagination, setPagination] = useState<PaginationInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null);
  const [selectedSession, setSelectedSession] = useState<AdminSession | null>(
    null
  );
  const [selectedArrow, setSelectedArrow] = useState<AdminArrow | null>(null);
  const [selectedEnd, setSelectedEnd] = useState<AdminEnd | null>(null);
  const [selectedEndPicture, setSelectedEndPicture] =
    useState<AdminEndPicture | null>(null);
  const [selectedProfilePicture, setSelectedProfilePicture] =
    useState<AdminProfilePicture | null>(null);
  const [visualizationArrow, setVisualizationArrow] =
    useState<AdminArrow | null>(null);
  const [visualizationEnd, setVisualizationEnd] = useState<{
    end: AdminEnd;
    arrows: ArrowHit[];
    targetSize: TargetSize;
  } | null>(null);
  const [loadingEndArrows, setLoadingEndArrows] = useState(false);

  // Filter states
  const [filters, setFilters] = useState<Record<string, string>>({
    search: '',
    page: '1',
    limit: '25',
  });

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const params = {
        page: parseInt(filters.page) || 1,
        limit: parseInt(filters.limit) || 25,
        search: filters.search || undefined,
        ...Object.fromEntries(
          Object.entries(filters).filter(
            ([key, value]) =>
              !['search', 'page', 'limit'].includes(key) && value
          )
        ),
      };

      let result;
      switch (table) {
        case 'users':
          result = await adminApi.getUsers(params);
          setData(result.users);
          setPagination(result.pagination || null);
          break;
        case 'sessions':
          result = await adminApi.getSessions(params);
          setData(result.sessions);
          setPagination(result.pagination || null);
          break;
        case 'arrows':
          result = await adminApi.getArrows(params);
          setData(result.arrows);
          setPagination(result.pagination || null);
          break;
        case 'ends':
          result = await adminApi.getEnds(params);
          setData(result.ends);
          setPagination(result.pagination || null);
          break;
        case 'end-pictures':
          result = await adminApi.getEndPictures(params);
          setData(result.end_pictures);
          setPagination(result.pagination || null);
          break;
        case 'profile-pictures':
          result = await adminApi.getProfilePictures(params);
          setData(result.profile_pictures);
          setPagination(result.pagination || null);
          break;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load data');
    } finally {
      setLoading(false);
    }
  }, [table, filters]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Handle Escape key for arrow visualization modal
  useEffect(() => {
    if (!visualizationArrow) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setVisualizationArrow(null);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [visualizationArrow]);

  // Handle Escape key for end visualization modal
  useEffect(() => {
    if (!visualizationEnd) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setVisualizationEnd(null);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [visualizationEnd]);

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
      page: '1', // Reset to first page when filters change
    }));
  };

  const handlePageChange = (page: number) => {
    setFilters((prev) => ({ ...prev, page: String(page) }));
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      page: '1',
      limit: '25',
    });
  };

  const exportData = async () => {
    try {
      await adminApi.exportData({
        table,
        format: 'csv',
        filters: Object.fromEntries(
          Object.entries(filters).filter(
            ([key, value]) => !['page', 'limit'].includes(key) && value
          )
        ),
      });
    } catch (err) {
      alert(
        'Export failed: ' +
          (err instanceof Error ? err.message : 'Unknown error')
      );
    }
  };

  const handleViewUser = (user: AdminUser) => {
    setSelectedUser(user);
  };

  const handleCloseUserModal = () => {
    setSelectedUser(null);
  };

  const handleViewSession = (session: AdminSession) => {
    setSelectedSession(session);
  };

  const handleCloseSessionModal = () => {
    setSelectedSession(null);
  };

  const handleViewArrow = (arrow: AdminArrow) => {
    setSelectedArrow(arrow);
  };

  const handleCloseArrowModal = () => {
    setSelectedArrow(null);
  };

  const handleViewEnd = (end: AdminEnd) => {
    setSelectedEnd(end);
  };

  const handleCloseEndModal = () => {
    setSelectedEnd(null);
  };

  const handleViewEndPicture = (endPicture: AdminEndPicture) => {
    setSelectedEndPicture(endPicture);
  };

  const handleCloseEndPictureModal = () => {
    setSelectedEndPicture(null);
  };

  const handleDeleteEndPicture = async (
    endPictureIdOrObject?: string | AdminEndPicture
  ) => {
    let endPictureId: string;

    // Handle both string ID and AdminEndPicture object
    if (typeof endPictureIdOrObject === 'string') {
      endPictureId = endPictureIdOrObject;
    } else if (endPictureIdOrObject) {
      endPictureId = endPictureIdOrObject.id;
    } else {
      // Called from modal - reload data after deletion
      await loadData();
      return;
    }

    // Perform the deletion
    try {
      await adminApi.deleteEndPicture(endPictureId);
      // Refresh the data
      await loadData();
    } catch (error) {
      console.error('Failed to delete end picture:', error);
      alert('Failed to delete end picture. Please try again.');
    }
  };

  const handleViewProfilePicture = (profilePicture: AdminProfilePicture) => {
    setSelectedProfilePicture(profilePicture);
  };

  const handleCloseProfilePictureModal = () => {
    setSelectedProfilePicture(null);
  };

  // Delete handlers
  const handleDeleteUser = async (user: AdminUser) => {
    try {
      await adminApi.deleteUser(user.id);
      // Refresh the data
      await loadData();
    } catch (error) {
      console.error('Failed to delete user:', error);
      alert('Failed to delete user. Please try again.');
    }
  };

  const handleDeleteSession = async (session: AdminSession) => {
    try {
      await adminApi.deleteSession(session.id);
      // Refresh the data
      await loadData();
    } catch (error) {
      console.error('Failed to delete session:', error);
      alert('Failed to delete session. Please try again.');
    }
  };

  const handleDeleteEnd = async (end: AdminEnd) => {
    try {
      await adminApi.deleteEnd(end.id);
      // Refresh the data
      await loadData();
    } catch (error) {
      console.error('Failed to delete end:', error);
      alert('Failed to delete end. Please try again.');
    }
  };

  const handleDeleteArrow = async (arrow: AdminArrow) => {
    try {
      await adminApi.deleteArrow(arrow.id);
      // Refresh the data
      await loadData();
    } catch (error) {
      console.error('Failed to delete arrow:', error);
      alert('Failed to delete arrow. Please try again.');
    }
  };

  const handleDeleteProfilePicture = async (
    profilePicture: AdminProfilePicture
  ) => {
    try {
      await adminApi.deleteProfilePicture(profilePicture.user_id);
      // Refresh the data
      await loadData();
    } catch (error) {
      console.error('Failed to delete profile picture:', error);
      alert('Failed to delete profile picture. Please try again.');
    }
  };

  // Helper to convert AdminArrow to ArrowHit format for visualization
  const convertAdminArrowToArrowHit = (arrow: AdminArrow): ArrowHit => ({
    id: arrow.id,
    x: arrow.x_coord,
    y: arrow.y_coord,
    score: arrow.score as 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10,
    isX: arrow.is_x_ring,
    isMiss: arrow.is_miss,
    timestamp: arrow.hit_timestamp,
  });

  // Handler to fetch and show end visualization
  const handleVisualizeEnd = async (end: AdminEnd) => {
    try {
      setLoadingEndArrows(true);
      const response = await adminApi.getEndArrows(end.id);
      const arrowHits: ArrowHit[] = response.arrows.map(
        convertAdminArrowToArrowHit
      );
      setVisualizationEnd({
        end,
        arrows: arrowHits,
        targetSize: response.target_size as TargetSize,
      });
    } catch (error) {
      console.error('Failed to fetch end arrows for visualization:', error);
      alert('Failed to load end visualization');
    } finally {
      setLoadingEndArrows(false);
    }
  };

  const getTableTitle = () => {
    switch (table) {
      case 'users':
        return 'Users';
      case 'sessions':
        return 'Sessions';
      case 'arrows':
        return 'Arrow Hits';
      case 'ends':
        return 'Ends';
      case 'end-pictures':
        return 'End Pictures';
      case 'profile-pictures':
        return 'Profile Pictures';
    }
  };

  const formatDate = (dateString: string | number) => {
    return (
      new Date(dateString).toLocaleDateString() +
      ' ' +
      new Date(dateString).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      })
    );
  };

  const truncateId = (id: string) => {
    return id.substring(0, 8) + '...';
  };

  const renderMobileCard = (
    item:
      | AdminUser
      | AdminSession
      | AdminArrow
      | AdminEnd
      | AdminEndPicture
      | AdminProfilePicture,
    index: number
  ) => {
    switch (table) {
      case 'users': {
        const user = item as AdminUser;
        return (
          <MobileCard key={index}>
            <MobileCardField>
              <strong>User ID:</strong> <span>{truncateId(user.id)}</span>
            </MobileCardField>
            <MobileCardField>
              <strong>Name:</strong>{' '}
              <span>{user.display_name || 'No profile'}</span>
            </MobileCardField>
            <MobileCardField>
              <strong>Created:</strong>{' '}
              <span>{formatDate(user.created_at)}</span>
            </MobileCardField>
            <MobileCardField>
              <strong>Last Active:</strong>{' '}
              <span>{formatDate(user.last_activity)}</span>
            </MobileCardField>
            <MobileCardField>
              <strong>Created From IP:</strong>{' '}
              <span>{user.created_from_ip || 'N/A'}</span>
            </MobileCardField>
            <MobileCardField>
              <strong>Last Seen IP:</strong>{' '}
              <span>{user.last_seen_ip || 'N/A'}</span>
            </MobileCardField>
            <MobileCardField>
              <strong>Sessions:</strong> <span>{user.session_count}</span>
            </MobileCardField>
          </MobileCard>
        );
      }
      case 'sessions': {
        const session = item as AdminSession;
        return (
          <MobileCard key={index}>
            <MobileCardField>
              <strong>Session ID:</strong> <span>{truncateId(session.id)}</span>
            </MobileCardField>
            <MobileCardField>
              <strong>User:</strong>{' '}
              <span>{session.user_name || 'Unknown'}</span>
            </MobileCardField>
            <MobileCardField>
              <strong>Started:</strong>{' '}
              <span>{formatDate(session.start_time)}</span>
            </MobileCardField>
            <MobileCardField>
              <strong>Ended:</strong>{' '}
              <span>
                {session.end_time ? formatDate(session.end_time) : 'Active'}
              </span>
            </MobileCardField>
            <MobileCardField>
              <strong>Total Score:</strong> <span>{session.total_score}</span>
            </MobileCardField>
            <MobileCardField>
              <strong>Arrow Count:</strong> <span>{session.arrow_count}</span>
            </MobileCardField>
            <MobileCardField>
              <strong>X Count:</strong> <span>{session.x_count || 0}</span>
            </MobileCardField>
            <MobileCardField>
              <strong>Ten Count:</strong> <span>{session.ten_count || 0}</span>
            </MobileCardField>
            <MobileCardField>
              <strong>Average:</strong>{' '}
              <span>{session.average.toFixed(1)}</span>
            </MobileCardField>
            <MobileCardField>
              <strong>Complete:</strong>
              <span>
                <StatusBadge
                  $status={session.is_complete ? 'complete' : 'active'}
                >
                  {session.is_complete ? 'Yes' : 'No'}
                </StatusBadge>
              </span>
            </MobileCardField>
          </MobileCard>
        );
      }
      case 'arrows': {
        const arrow = item as AdminArrow;
        return (
          <MobileCard key={index}>
            <MobileCardField>
              <strong>Hit ID:</strong> <span>{truncateId(arrow.id)}</span>
            </MobileCardField>
            <MobileCardField>
              <strong>User:</strong> <span>{arrow.user_name || 'Unknown'}</span>
            </MobileCardField>
            <MobileCardField>
              <strong>Session:</strong>{' '}
              <span>
                {truncateId(arrow.session_id)} (End {arrow.end_number})
              </span>
            </MobileCardField>
            <MobileCardField>
              <strong>Coordinates:</strong>{' '}
              <span>
                ({arrow.x_coord.toFixed(1)}, {arrow.y_coord.toFixed(1)})
              </span>
            </MobileCardField>
            <MobileCardField>
              <strong>Score:</strong>{' '}
              <span>
                {arrow.score}
                {arrow.is_x_ring ? ' (X-ring)' : ''}
                {arrow.is_miss ? ' (Miss)' : ''}
              </span>
            </MobileCardField>
            <MobileCardField>
              <strong>Time:</strong>{' '}
              <span>{formatDate(arrow.hit_timestamp)}</span>
            </MobileCardField>
            {arrow.target_size && (
              <MobileCardField>
                <strong>Visualization:</strong>
                <div style={{ marginTop: '8px' }}>
                  <MiniTargetButton
                    targetSize={arrow.target_size as TargetSize}
                    arrows={[convertAdminArrowToArrowHit(arrow)]}
                    onClick={() => setVisualizationArrow(arrow)}
                  />
                </div>
              </MobileCardField>
            )}
          </MobileCard>
        );
      }
      case 'ends': {
        const end = item as AdminEnd;
        return (
          <MobileCard key={index}>
            <MobileCardField>
              <strong>End ID:</strong> <span>{truncateId(end.id)}</span>
            </MobileCardField>
            <MobileCardField>
              <strong>Session:</strong>{' '}
              <span>{truncateId(end.session_id)}</span>
            </MobileCardField>
            <MobileCardField>
              <strong>User:</strong> <span>{end.user_name || 'Unknown'}</span>
            </MobileCardField>
            <MobileCardField>
              <strong>End Number:</strong> <span>{end.end_number}</span>
            </MobileCardField>
            <MobileCardField>
              <strong>Total Score:</strong> <span>{end.end_total}</span>
            </MobileCardField>
            <MobileCardField>
              <strong>Num Arrows:</strong> <span>{end.num_arrows}</span>
            </MobileCardField>
            <MobileCardField>
              <strong>Target:</strong>{' '}
              <span>
                {end.target_size} at {end.distance_label}
              </span>
            </MobileCardField>
            <MobileCardField>
              <strong>Bow:</strong> <span>{end.bow_type || 'N/A'}</span>
            </MobileCardField>
            <MobileCardField>
              <strong>Created:</strong>{' '}
              <span>{formatDate(end.created_at)}</span>
            </MobileCardField>
            <MobileCardField>
              <strong>Visualization:</strong>
              <div style={{ marginTop: '8px' }}>
                <VisualizeIconButton
                  onClick={() => handleVisualizeEnd(end)}
                  disabled={loadingEndArrows}
                  title="Click to visualize end"
                >
                  {loadingEndArrows ? (
                    <div style={{ fontSize: '24px' }}>⏳</div>
                  ) : (
                    <TargetIcon />
                  )}
                </VisualizeIconButton>
              </div>
            </MobileCardField>
          </MobileCard>
        );
      }
      case 'end-pictures': {
        const endPicture = item as AdminEndPicture;
        return (
          <MobileCard key={index}>
            <MobileCardField>
              <strong>Picture ID:</strong>{' '}
              <span>{truncateId(endPicture.id)}</span>
            </MobileCardField>
            <MobileCardField>
              <strong>End ID:</strong>{' '}
              <span>{truncateId(endPicture.end_id)}</span>
            </MobileCardField>
            <MobileCardField>
              <strong>Type:</strong> <span>{endPicture.mime_type}</span>
            </MobileCardField>
            <MobileCardField>
              <strong>Size:</strong>{' '}
              <span>{(endPicture.file_size / 1024).toFixed(1)} KB</span>
            </MobileCardField>
            <MobileCardField>
              <strong>Dimensions:</strong>{' '}
              <span>
                {endPicture.width}×{endPicture.height}
              </span>
            </MobileCardField>
            <MobileCardField>
              <strong>Created:</strong>{' '}
              <span>{formatDate(endPicture.created_at)}</span>
            </MobileCardField>
            <MobileCardField>
              <strong>Updated:</strong>{' '}
              <span>{formatDate(endPicture.updated_at)}</span>
            </MobileCardField>
          </MobileCard>
        );
      }
      case 'profile-pictures': {
        const profilePicture = item as AdminProfilePicture;
        return (
          <MobileCard key={index}>
            <MobileCardField>
              <strong>Picture ID:</strong>{' '}
              <span>{truncateId(profilePicture.id)}</span>
            </MobileCardField>
            <MobileCardField>
              <strong>User:</strong>{' '}
              <span>{profilePicture.user_name || 'Unknown'}</span>
            </MobileCardField>
            <MobileCardField>
              <strong>User ID:</strong>{' '}
              <span>{truncateId(profilePicture.user_id)}</span>
            </MobileCardField>
            <MobileCardField>
              <strong>Type:</strong> <span>{profilePicture.mime_type}</span>
            </MobileCardField>
            <MobileCardField>
              <strong>Size:</strong>{' '}
              <span>{(profilePicture.file_size / 1024).toFixed(1)} KB</span>
            </MobileCardField>
            <MobileCardField>
              <strong>Dimensions:</strong>{' '}
              <span>
                {profilePicture.width}×{profilePicture.height}
              </span>
            </MobileCardField>
            <MobileCardField>
              <strong>Created:</strong>{' '}
              <span>{formatDate(profilePicture.created_at)}</span>
            </MobileCardField>
            <MobileCardField>
              <strong>Updated:</strong>{' '}
              <span>{formatDate(profilePicture.updated_at)}</span>
            </MobileCardField>
          </MobileCard>
        );
      }
      default:
        return null;
    }
  };

  const renderDesktopTable = () => {
    switch (table) {
      case 'users':
        return (
          <Table>
            <TableHead>
              <TableRow>
                <TableHeaderCell>User ID</TableHeaderCell>
                <TableHeaderCell>Session Token</TableHeaderCell>
                <TableHeaderCell>Display Name</TableHeaderCell>
                <TableHeaderCell>Created At</TableHeaderCell>
                <TableHeaderCell>Last Activity</TableHeaderCell>
                <TableHeaderCell>Created From IP</TableHeaderCell>
                <TableHeaderCell>Last Seen IP</TableHeaderCell>
                <TableHeaderCell>Sessions</TableHeaderCell>
                <TableHeaderCell>Actions</TableHeaderCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {(data as AdminUser[]).map((user, index) => (
                <TableRow key={index}>
                  <TableCell>{truncateId(user.id)}</TableCell>
                  <TableCell>{truncateId(user.session_token)}</TableCell>
                  <TableCell>{user.display_name || 'No profile'}</TableCell>
                  <TableCell>{formatDate(user.created_at)}</TableCell>
                  <TableCell>{formatDate(user.last_activity)}</TableCell>
                  <TableCell>{user.created_from_ip || 'N/A'}</TableCell>
                  <TableCell>{user.last_seen_ip || 'N/A'}</TableCell>
                  <TableCell>{user.session_count}</TableCell>
                  <TableCell>
                    <ActionsContainer>
                      <ActionButton onClick={() => handleViewUser(user)}>
                        View
                      </ActionButton>
                      <DeleteButton onClick={() => handleDeleteUser(user)}>
                        Delete
                      </DeleteButton>
                    </ActionsContainer>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        );

      case 'sessions':
        return (
          <Table>
            <TableHead>
              <TableRow>
                <TableHeaderCell>Session ID</TableHeaderCell>
                <TableHeaderCell>User</TableHeaderCell>
                <TableHeaderCell>Start Time</TableHeaderCell>
                <TableHeaderCell>End Time</TableHeaderCell>
                <TableHeaderCell>Total Score</TableHeaderCell>
                <TableHeaderCell>Arrow Count</TableHeaderCell>
                <TableHeaderCell>X Count</TableHeaderCell>
                <TableHeaderCell>Ten Count</TableHeaderCell>
                <TableHeaderCell>Average</TableHeaderCell>
                <TableHeaderCell>Complete</TableHeaderCell>
                <TableHeaderCell>Actions</TableHeaderCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {(data as AdminSession[]).map((session, index) => (
                <TableRow key={index}>
                  <TableCell>{truncateId(session.id)}</TableCell>
                  <TableCell>{session.user_name || 'Unknown'}</TableCell>
                  <TableCell>{formatDate(session.start_time)}</TableCell>
                  <TableCell>
                    {session.end_time ? formatDate(session.end_time) : 'Active'}
                  </TableCell>
                  <TableCell>{session.total_score}</TableCell>
                  <TableCell>{session.arrow_count}</TableCell>
                  <TableCell>{session.x_count || 0}</TableCell>
                  <TableCell>{session.ten_count || 0}</TableCell>
                  <TableCell>{session.average.toFixed(1)}</TableCell>
                  <TableCell>
                    <StatusBadge
                      $status={session.is_complete ? 'complete' : 'active'}
                    >
                      {session.is_complete ? 'Yes' : 'No'}
                    </StatusBadge>
                  </TableCell>
                  <TableCell>
                    <ActionsContainer>
                      <ActionButton onClick={() => handleViewSession(session)}>
                        View
                      </ActionButton>
                      <DeleteButton
                        onClick={() => handleDeleteSession(session)}
                      >
                        Delete
                      </DeleteButton>
                    </ActionsContainer>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        );

      case 'arrows':
        return (
          <Table>
            <TableHead>
              <TableRow>
                <TableHeaderCell>Hit ID</TableHeaderCell>
                <TableHeaderCell>Session/End</TableHeaderCell>
                <TableHeaderCell>User</TableHeaderCell>
                <TableHeaderCell>Coordinates</TableHeaderCell>
                <TableHeaderCell>Score</TableHeaderCell>
                <TableHeaderCell>X-Ring</TableHeaderCell>
                <TableHeaderCell>Miss</TableHeaderCell>
                <TableHeaderCell>Timestamp</TableHeaderCell>
                <TableHeaderCell>Visualize</TableHeaderCell>
                <TableHeaderCell>Actions</TableHeaderCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {(data as AdminArrow[]).map((arrow, index) => (
                <TableRow key={index}>
                  <TableCell>{truncateId(arrow.id)}</TableCell>
                  <TableCell>
                    {truncateId(arrow.session_id)}/E{arrow.end_number}
                  </TableCell>
                  <TableCell>{arrow.user_name || 'Unknown'}</TableCell>
                  <TableCell>
                    ({arrow.x_coord.toFixed(1)}, {arrow.y_coord.toFixed(1)})
                  </TableCell>
                  <TableCell>{arrow.score}</TableCell>
                  <TableCell>{arrow.is_x_ring ? '✓' : ''}</TableCell>
                  <TableCell>{arrow.is_miss ? '✓' : ''}</TableCell>
                  <TableCell>{formatDate(arrow.hit_timestamp)}</TableCell>
                  <TableCell>
                    {arrow.target_size && (
                      <MiniTargetButton
                        targetSize={arrow.target_size as TargetSize}
                        arrows={[convertAdminArrowToArrowHit(arrow)]}
                        onClick={() => setVisualizationArrow(arrow)}
                      />
                    )}
                  </TableCell>
                  <TableCell>
                    <ActionsContainer>
                      <ActionButton onClick={() => handleViewArrow(arrow)}>
                        View
                      </ActionButton>
                      <DeleteButton onClick={() => handleDeleteArrow(arrow)}>
                        Delete
                      </DeleteButton>
                    </ActionsContainer>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        );

      case 'ends':
        return (
          <Table>
            <TableHead>
              <TableRow>
                <TableHeaderCell>End ID</TableHeaderCell>
                <TableHeaderCell>Session</TableHeaderCell>
                <TableHeaderCell>User</TableHeaderCell>
                <TableHeaderCell>End #</TableHeaderCell>
                <TableHeaderCell>Total Score</TableHeaderCell>
                <TableHeaderCell>Num Arrows</TableHeaderCell>
                <TableHeaderCell>Target</TableHeaderCell>
                <TableHeaderCell>Distance</TableHeaderCell>
                <TableHeaderCell>Bow</TableHeaderCell>
                <TableHeaderCell>Created</TableHeaderCell>
                <TableHeaderCell>Visualize</TableHeaderCell>
                <TableHeaderCell>Actions</TableHeaderCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {(data as AdminEnd[]).map((end, index) => (
                <TableRow key={index}>
                  <TableCell>{truncateId(end.id)}</TableCell>
                  <TableCell>{truncateId(end.session_id)}</TableCell>
                  <TableCell>{end.user_name || 'Unknown'}</TableCell>
                  <TableCell>{end.end_number}</TableCell>
                  <TableCell>{end.end_total}</TableCell>
                  <TableCell>{end.num_arrows}</TableCell>
                  <TableCell>{end.target_size}</TableCell>
                  <TableCell>{end.distance_label}</TableCell>
                  <TableCell>{end.bow_type || 'N/A'}</TableCell>
                  <TableCell>{formatDate(end.created_at)}</TableCell>
                  <TableCell>
                    <VisualizeIconButton
                      onClick={() => handleVisualizeEnd(end)}
                      disabled={loadingEndArrows}
                      title="Click to visualize end"
                      data-testid="visualize-end-button"
                    >
                      {loadingEndArrows ? (
                        <div style={{ fontSize: '24px' }}>⏳</div>
                      ) : (
                        <TargetIcon />
                      )}
                    </VisualizeIconButton>
                  </TableCell>
                  <TableCell>
                    <ActionsContainer>
                      <ActionButton onClick={() => handleViewEnd(end)}>
                        View
                      </ActionButton>
                      <DeleteButton onClick={() => handleDeleteEnd(end)}>
                        Delete
                      </DeleteButton>
                    </ActionsContainer>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        );

      case 'end-pictures':
        return (
          <Table>
            <TableHead>
              <TableRow>
                <TableHeaderCell>Picture ID</TableHeaderCell>
                <TableHeaderCell>End ID</TableHeaderCell>
                <TableHeaderCell>MIME Type</TableHeaderCell>
                <TableHeaderCell>File Size</TableHeaderCell>
                <TableHeaderCell>Dimensions</TableHeaderCell>
                <TableHeaderCell>Created</TableHeaderCell>
                <TableHeaderCell>Updated</TableHeaderCell>
                <TableHeaderCell>Actions</TableHeaderCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {(data as AdminEndPicture[]).map((endPicture, index) => (
                <TableRow key={index}>
                  <TableCell>{truncateId(endPicture.id)}</TableCell>
                  <TableCell>{truncateId(endPicture.end_id)}</TableCell>
                  <TableCell>{endPicture.mime_type}</TableCell>
                  <TableCell>
                    {(endPicture.file_size / 1024).toFixed(1)} KB
                  </TableCell>
                  <TableCell>
                    {endPicture.width}×{endPicture.height}
                  </TableCell>
                  <TableCell>{formatDate(endPicture.created_at)}</TableCell>
                  <TableCell>{formatDate(endPicture.updated_at)}</TableCell>
                  <TableCell>
                    <ActionsContainer>
                      <ActionButton
                        onClick={() => handleViewEndPicture(endPicture)}
                      >
                        View
                      </ActionButton>
                      <DeleteButton
                        onClick={() => handleDeleteEndPicture(endPicture)}
                      >
                        Delete
                      </DeleteButton>
                    </ActionsContainer>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        );

      case 'profile-pictures':
        return (
          <Table>
            <TableHead>
              <TableRow>
                <TableHeaderCell>Picture ID</TableHeaderCell>
                <TableHeaderCell>User</TableHeaderCell>
                <TableHeaderCell>User ID</TableHeaderCell>
                <TableHeaderCell>MIME Type</TableHeaderCell>
                <TableHeaderCell>File Size</TableHeaderCell>
                <TableHeaderCell>Dimensions</TableHeaderCell>
                <TableHeaderCell>Created</TableHeaderCell>
                <TableHeaderCell>Updated</TableHeaderCell>
                <TableHeaderCell>Actions</TableHeaderCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {(data as AdminProfilePicture[]).map((profilePicture, index) => (
                <TableRow key={index}>
                  <TableCell>{truncateId(profilePicture.id)}</TableCell>
                  <TableCell>{profilePicture.user_name || 'Unknown'}</TableCell>
                  <TableCell>{truncateId(profilePicture.user_id)}</TableCell>
                  <TableCell>{profilePicture.mime_type}</TableCell>
                  <TableCell>
                    {(profilePicture.file_size / 1024).toFixed(1)} KB
                  </TableCell>
                  <TableCell>
                    {profilePicture.width}×{profilePicture.height}
                  </TableCell>
                  <TableCell>{formatDate(profilePicture.created_at)}</TableCell>
                  <TableCell>{formatDate(profilePicture.updated_at)}</TableCell>
                  <TableCell>
                    <ActionsContainer>
                      <ActionButton
                        onClick={() => handleViewProfilePicture(profilePicture)}
                      >
                        View
                      </ActionButton>
                      <DeleteButton
                        onClick={() =>
                          handleDeleteProfilePicture(profilePicture)
                        }
                      >
                        Delete
                      </DeleteButton>
                    </ActionsContainer>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        );

      default:
        return null;
    }
  };

  const renderFilters = () => {
    const commonFilters = (
      <>
        <FilterInput
          type="text"
          placeholder="Search..."
          value={filters.search}
          onChange={(e) => handleFilterChange('search', e.target.value)}
        />
        <FilterSelect
          value={filters.limit}
          onChange={(e) => handleFilterChange('limit', e.target.value)}
        >
          <option value="10">10 per page</option>
          <option value="25">25 per page</option>
          <option value="50">50 per page</option>
          <option value="100">100 per page</option>
        </FilterSelect>
      </>
    );

    switch (table) {
      case 'users':
        return (
          <FiltersGrid>
            {commonFilters}
            <FilterSelect
              value={filters.activity || ''}
              onChange={(e) => handleFilterChange('activity', e.target.value)}
            >
              <option value="">All Activity</option>
              <option value="24h">Last 24 hours</option>
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
            </FilterSelect>
          </FiltersGrid>
        );

      case 'sessions':
        return (
          <FiltersGrid>
            {commonFilters}
            <FilterSelect
              value={filters.status || ''}
              onChange={(e) => handleFilterChange('status', e.target.value)}
            >
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="complete">Complete</option>
              <option value="incomplete">Incomplete</option>
            </FilterSelect>
            <FilterSelect
              value={filters.bowType || ''}
              onChange={(e) => handleFilterChange('bowType', e.target.value)}
            >
              <option value="">All Bow Types</option>
              <option value="compound">Compound</option>
              <option value="recurve">Recurve</option>
              <option value="barebow">Barebow</option>
              <option value="longbow">Longbow</option>
            </FilterSelect>
            <FilterSelect
              value={filters.dateRange || ''}
              onChange={(e) => handleFilterChange('dateRange', e.target.value)}
            >
              <option value="">All Time</option>
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
            </FilterSelect>
          </FiltersGrid>
        );

      case 'arrows':
        return (
          <FiltersGrid>
            {commonFilters}
            <FilterInput
              type="text"
              placeholder="Session ID..."
              value={filters.sessionId || ''}
              onChange={(e) => handleFilterChange('sessionId', e.target.value)}
            />
            <FilterSelect
              value={filters.score || ''}
              onChange={(e) => handleFilterChange('score', e.target.value)}
            >
              <option value="">All Scores</option>
              <option value="x-ring">X-ring only</option>
              <option value="10">Score 10</option>
              <option value="9">Score 9</option>
              <option value="8">Score 8</option>
              <option value="miss">Misses only</option>
            </FilterSelect>
          </FiltersGrid>
        );

      case 'ends':
        return (
          <FiltersGrid>
            {commonFilters}
            <FilterInput
              type="text"
              placeholder="Session ID..."
              value={filters.sessionId || ''}
              onChange={(e) => handleFilterChange('sessionId', e.target.value)}
            />
          </FiltersGrid>
        );

      case 'end-pictures':
        return (
          <FiltersGrid>
            {commonFilters}
            <FilterSelect
              value={filters.mimeType || ''}
              onChange={(e) => handleFilterChange('mimeType', e.target.value)}
            >
              <option value="">All Types</option>
              <option value="image/jpeg">JPEG</option>
              <option value="image/png">PNG</option>
              <option value="image/webp">WebP</option>
            </FilterSelect>
          </FiltersGrid>
        );

      case 'profile-pictures':
        return (
          <FiltersGrid>
            {commonFilters}
            <FilterSelect
              value={filters.mimeType || ''}
              onChange={(e) => handleFilterChange('mimeType', e.target.value)}
            >
              <option value="">All Types</option>
              <option value="image/jpeg">JPEG</option>
              <option value="image/png">PNG</option>
              <option value="image/webp">WebP</option>
            </FilterSelect>
          </FiltersGrid>
        );

      default:
        return <FiltersGrid>{commonFilters}</FiltersGrid>;
    }
  };

  if (error) {
    return (
      <Container>
        <ErrorMessage>
          Error: {error}
          <button onClick={loadData} style={{ marginLeft: '10px' }}>
            Retry
          </button>
        </ErrorMessage>
      </Container>
    );
  }

  return (
    <Container>
      <Header>
        <BackButton onClick={onBack}>← Back</BackButton>
        <Title>{getTableTitle()}</Title>
        <ExportButton onClick={exportData}>Export CSV</ExportButton>
      </Header>

      <FiltersContainer>
        <FiltersTitle>Filters</FiltersTitle>
        {renderFilters()}
        <FilterActions>
          <FilterButton onClick={clearFilters}>Clear Filters</FilterButton>
          <FilterButton $variant="primary" onClick={loadData}>
            Apply Filters
          </FilterButton>
        </FilterActions>
      </FiltersContainer>

      <TableContainer>
        <TableHeader>
          <TableTitle>{getTableTitle()}</TableTitle>
          <ResultsCount>
            {pagination
              ? `Showing ${(pagination.page - 1) * pagination.limit + 1}-${Math.min(pagination.page * pagination.limit, pagination.total)} of ${pagination.total}`
              : ''}
          </ResultsCount>
        </TableHeader>

        {loading ? (
          <LoadingSpinner>
            Loading {getTableTitle().toLowerCase()}...
          </LoadingSpinner>
        ) : (
          <>
            {/* Mobile view */}
            <div style={{ padding: '16px' }}>
              {data.map((item, index) => renderMobileCard(item, index))}
            </div>

            {/* Desktop view */}
            <DesktopTable>{renderDesktopTable()}</DesktopTable>
          </>
        )}

        {pagination && (
          <Pagination>
            <PaginationInfo>
              Page {pagination.page} of {pagination.totalPages} (
              {pagination.total} total records)
            </PaginationInfo>
            <PaginationControls>
              <PaginationButton
                onClick={() => handlePageChange(pagination.page - 1)}
                disabled={pagination.page <= 1}
              >
                Previous
              </PaginationButton>

              {/* Page numbers */}
              {Array.from(
                { length: Math.min(5, pagination.totalPages) },
                (_, i) => {
                  let pageNum;
                  if (pagination.totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (pagination.page <= 3) {
                    pageNum = i + 1;
                  } else if (pagination.page >= pagination.totalPages - 2) {
                    pageNum = pagination.totalPages - 4 + i;
                  } else {
                    pageNum = pagination.page - 2 + i;
                  }

                  return (
                    <PaginationButton
                      key={pageNum}
                      $active={pageNum === pagination.page}
                      onClick={() => handlePageChange(pageNum)}
                    >
                      {pageNum}
                    </PaginationButton>
                  );
                }
              )}

              <PaginationButton
                onClick={() => handlePageChange(pagination.page + 1)}
                disabled={pagination.page >= pagination.totalPages}
              >
                Next
              </PaginationButton>
            </PaginationControls>
          </Pagination>
        )}
      </TableContainer>

      {/* User Detail Modal */}
      {selectedUser && table === 'users' && (
        <AdminUserDetailModal
          user={selectedUser}
          onClose={handleCloseUserModal}
        />
      )}

      {/* Session Detail Modal */}
      {selectedSession && table === 'sessions' && (
        <AdminSessionDetailModal
          session={selectedSession}
          onClose={handleCloseSessionModal}
        />
      )}

      {/* Arrow Detail Modal */}
      {selectedArrow && table === 'arrows' && (
        <AdminArrowDetailModal
          arrow={selectedArrow}
          onClose={handleCloseArrowModal}
        />
      )}

      {/* End Detail Modal */}
      {selectedEnd && table === 'ends' && (
        <AdminEndDetailModal end={selectedEnd} onClose={handleCloseEndModal} />
      )}

      {/* End Picture Detail Modal */}
      {selectedEndPicture && table === 'end-pictures' && (
        <AdminEndPictureDetailModal
          endPicture={selectedEndPicture}
          isOpen={true}
          onClose={handleCloseEndPictureModal}
          onDelete={handleDeleteEndPicture}
        />
      )}

      {/* Profile Picture Detail Modal */}
      {selectedProfilePicture && table === 'profile-pictures' && (
        <AdminProfilePictureDetailModal
          profilePicture={selectedProfilePicture}
          onClose={handleCloseProfilePictureModal}
        />
      )}

      {/* Arrow Visualization Modal */}
      {visualizationArrow && visualizationArrow.target_size && (
        <VisualizationModal onClick={() => setVisualizationArrow(null)}>
          <VisualizationModalContent onClick={(e) => e.stopPropagation()}>
            <VisualizationModalHeader>
              <VisualizationModalTitle>
                Arrow Hit Visualization
              </VisualizationModalTitle>
              <CloseButton onClick={() => setVisualizationArrow(null)}>
                &times;
              </CloseButton>
            </VisualizationModalHeader>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <TargetVisualization
                size={visualizationArrow.target_size as TargetSize}
                arrows={[convertAdminArrowToArrowHit(visualizationArrow)]}
                width={400}
                height={400}
                showNumbers={true}
                showArrowScores={true}
                expansionFactor={1.8}
              />
            </div>
          </VisualizationModalContent>
        </VisualizationModal>
      )}

      {/* End Visualization Modal */}
      {visualizationEnd && (
        <VisualizationModal onClick={() => setVisualizationEnd(null)}>
          <VisualizationModalContent onClick={(e) => e.stopPropagation()}>
            <VisualizationModalHeader>
              <VisualizationModalTitle>
                End Visualization - {visualizationEnd.arrows.length} Arrows
              </VisualizationModalTitle>
              <CloseButton onClick={() => setVisualizationEnd(null)}>
                &times;
              </CloseButton>
            </VisualizationModalHeader>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <TargetVisualization
                size={visualizationEnd.targetSize}
                arrows={visualizationEnd.arrows}
                width={450}
                height={450}
                showNumbers={true}
                showArrowScores={true}
                expansionFactor={1.8}
              />
            </div>
          </VisualizationModalContent>
        </VisualizationModal>
      )}
    </Container>
  );
};
