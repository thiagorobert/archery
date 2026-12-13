import { useState, useEffect, useCallback } from 'react';
import styled from 'styled-components';
import { adminApi } from '../utils/api';
import type { AdminAuditLog, PaginationInfo } from '../types/api';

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

const FilterButton = styled.button<{ variant?: 'primary' | 'secondary' }>`
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;

  ${(props) =>
    props.variant === 'primary'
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

const ActionBadge = styled.span<{
  actionType: string;
}>`
  padding: 4px 8px;
  border-radius: 10px;
  font-size: 10px;
  font-weight: 500;

  ${(props) => {
    if (props.actionType.includes('delete')) {
      return `
        background: #fecaca;
        color: #dc2626;
        border: 1px solid #f87171;
      `;
    } else if (props.actionType.includes('reset')) {
      return `
        background: #fef3c7;
        color: #d97706;
        border: 1px solid #fde68a;
      `;
    } else if (
      props.actionType.includes('view') ||
      props.actionType.includes('health')
    ) {
      return `
        background: #dbeafe;
        color: #1d4ed8;
        border: 1px solid #bfdbfe;
      `;
    } else if (props.actionType.includes('export')) {
      return `
        background: #dcfce7;
        color: #059669;
        border: 1px solid #bbf7d0;
      `;
    } else {
      return `
        background: #f3f4f6;
        color: #374151;
        border: 1px solid #d1d5db;
      `;
    }
  }}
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

const PaginationButton = styled.button<{ active?: boolean }>`
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  border: 1px solid #d1d5db;

  ${(props) =>
    props.active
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

const DetailsCell = styled.div`
  max-width: 200px;
  font-size: 11px;
  color: #6b7280;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  &:hover {
    white-space: normal;
    overflow: visible;
    background: #f3f4f6;
    padding: 4px;
    border-radius: 4px;
  }
`;

interface AdminAuditLogsTableProps {
  onBack: () => void;
}

export const AdminAuditLogsTable: React.FC<AdminAuditLogsTableProps> = ({
  onBack,
}) => {
  const [data, setData] = useState<AdminAuditLog[]>([]);
  const [pagination, setPagination] = useState<PaginationInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filter states
  const [filters, setFilters] = useState<Record<string, string>>({
    search: '',
    page: '1',
    limit: '25',
    actionType: '',
    adminUserId: '',
    dateRange: '',
  });

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const params = {
        page: parseInt(filters.page) || 1,
        limit: parseInt(filters.limit) || 25,
        search: filters.search || undefined,
        actionType: filters.actionType || undefined,
        adminUserId: filters.adminUserId || undefined,
        dateRange: filters.dateRange || undefined,
      };

      const result = await adminApi.getAuditLogs(params);
      setData(result.auditLogs);
      setPagination(result.pagination || null);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to load audit logs'
      );
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadData();
  }, [loadData]);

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
      actionType: '',
      adminUserId: '',
      dateRange: '',
    });
  };

  const exportData = async () => {
    try {
      await adminApi.exportData({
        table: 'audit-logs' as
          | 'users'
          | 'sessions'
          | 'arrows'
          | 'ends'
          | 'profile_pictures'
          | 'end_pictures', // This will need to be added to the backend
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

  const parseDetails = (details: string | undefined) => {
    if (!details) return '';
    try {
      const parsed = JSON.parse(details);
      return Object.entries(parsed)
        .map(([key, value]) => `${key}: ${value}`)
        .join(', ');
    } catch {
      return details;
    }
  };

  const renderMobileCard = (auditLog: AdminAuditLog, index: number) => {
    return (
      <MobileCard key={index}>
        <MobileCardField>
          <strong>ID:</strong> <span>{truncateId(auditLog.id)}</span>
        </MobileCardField>
        <MobileCardField>
          <strong>Admin User:</strong> <span>{auditLog.admin_user_id}</span>
        </MobileCardField>
        <MobileCardField>
          <strong>Action:</strong>
          <span>
            <ActionBadge actionType={auditLog.action_type}>
              {auditLog.action_type}
            </ActionBadge>
          </span>
        </MobileCardField>
        <MobileCardField>
          <strong>Table:</strong>{' '}
          <span>{auditLog.affected_table || 'N/A'}</span>
        </MobileCardField>
        <MobileCardField>
          <strong>Record ID:</strong>{' '}
          <span>
            {auditLog.affected_record_id
              ? truncateId(auditLog.affected_record_id)
              : 'N/A'}
          </span>
        </MobileCardField>
        <MobileCardField>
          <strong>IP Address:</strong>{' '}
          <span>{auditLog.ip_address || 'N/A'}</span>
        </MobileCardField>
        <MobileCardField>
          <strong>User Agent:</strong>{' '}
          <span>{auditLog.user_agent || 'N/A'}</span>
        </MobileCardField>
        <MobileCardField>
          <strong>Details:</strong>{' '}
          <span>{parseDetails(auditLog.details) || 'N/A'}</span>
        </MobileCardField>
        <MobileCardField>
          <strong>Timestamp:</strong>{' '}
          <span>{formatDate(auditLog.created_at)}</span>
        </MobileCardField>
      </MobileCard>
    );
  };

  const renderDesktopTable = () => {
    return (
      <Table>
        <TableHead>
          <TableRow>
            <TableHeaderCell>ID</TableHeaderCell>
            <TableHeaderCell>Admin User</TableHeaderCell>
            <TableHeaderCell>Action Type</TableHeaderCell>
            <TableHeaderCell>Affected Table</TableHeaderCell>
            <TableHeaderCell>Record ID</TableHeaderCell>
            <TableHeaderCell>IP Address</TableHeaderCell>
            <TableHeaderCell>Details</TableHeaderCell>
            <TableHeaderCell>Timestamp</TableHeaderCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((auditLog, index) => (
            <TableRow key={index}>
              <TableCell>{truncateId(auditLog.id)}</TableCell>
              <TableCell>{auditLog.admin_user_id}</TableCell>
              <TableCell>
                <ActionBadge actionType={auditLog.action_type}>
                  {auditLog.action_type}
                </ActionBadge>
              </TableCell>
              <TableCell>{auditLog.affected_table || 'N/A'}</TableCell>
              <TableCell>
                {auditLog.affected_record_id
                  ? truncateId(auditLog.affected_record_id)
                  : 'N/A'}
              </TableCell>
              <TableCell>{auditLog.ip_address || 'N/A'}</TableCell>
              <TableCell>
                <DetailsCell>
                  {parseDetails(auditLog.details) || 'N/A'}
                </DetailsCell>
              </TableCell>
              <TableCell>{formatDate(auditLog.created_at)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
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
        <Title>Audit Logs</Title>
        <ExportButton onClick={exportData}>Export CSV</ExportButton>
      </Header>

      <FiltersContainer>
        <FiltersTitle>Filters</FiltersTitle>
        <FiltersGrid>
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
          <FilterSelect
            value={filters.actionType}
            onChange={(e) => handleFilterChange('actionType', e.target.value)}
          >
            <option value="">All Actions</option>
            <option value="view_dashboard">View Dashboard</option>
            <option value="view_users">View Users</option>
            <option value="view_sessions">View Sessions</option>
            <option value="view_arrows">View Arrows</option>
            <option value="view_ends">View Ends</option>
            <option value="view_profile_pictures">View Profile Pictures</option>
            <option value="view_end_pictures">View End Pictures</option>
            <option value="view_audit_logs">View Audit Logs</option>
            <option value="reset_database_start">Reset Database Start</option>
            <option value="reset_database_completed">
              Reset Database Completed
            </option>
            <option value="delete_user">Delete User</option>
            <option value="delete_session">Delete Session</option>
            <option value="delete_end">Delete End</option>
            <option value="delete_arrow">Delete Arrow</option>
            <option value="delete_profile_picture">
              Delete Profile Picture
            </option>
            <option value="delete_end_picture">Delete End Picture</option>
            <option value="export_data_start">Export Data Start</option>
            <option value="cleanup_start">Cleanup Start</option>
            <option value="cleanup_completed">Cleanup Completed</option>
            <option value="health_check">Health Check</option>
          </FilterSelect>
          <FilterInput
            type="text"
            placeholder="Admin User ID..."
            value={filters.adminUserId}
            onChange={(e) => handleFilterChange('adminUserId', e.target.value)}
          />
          <FilterSelect
            value={filters.dateRange}
            onChange={(e) => handleFilterChange('dateRange', e.target.value)}
          >
            <option value="">All Time</option>
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </FilterSelect>
        </FiltersGrid>
        <FilterActions>
          <FilterButton onClick={clearFilters}>Clear Filters</FilterButton>
          <FilterButton variant="primary" onClick={loadData}>
            Apply Filters
          </FilterButton>
        </FilterActions>
      </FiltersContainer>

      <TableContainer>
        <TableHeader>
          <TableTitle>Audit Logs</TableTitle>
          <ResultsCount>
            {pagination
              ? `Showing ${(pagination.page - 1) * pagination.limit + 1}-${Math.min(pagination.page * pagination.limit, pagination.total)} of ${pagination.total}`
              : ''}
          </ResultsCount>
        </TableHeader>

        {loading ? (
          <LoadingSpinner>Loading audit logs...</LoadingSpinner>
        ) : (
          <>
            {/* Mobile view */}
            <div style={{ padding: '16px' }}>
              {data.map((auditLog, index) => renderMobileCard(auditLog, index))}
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
                      active={pageNum === pagination.page}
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
    </Container>
  );
};
