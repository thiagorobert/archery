import { useState, useCallback, useEffect } from 'react';
import { sessionsApi } from '../utils/api';
import type { BowType, TargetSize } from '../types/archery';
import type { MetricsResult } from '@shared/utils/metricsCalculations';

/**
 * Filter state for metrics queries
 */
export interface MetricsFilters {
  bowType: BowType | 'all';
  distance: string | 'all';
  targetSize: TargetSize | 'all';
  timeRangeType: 'sessions' | 'days';
  timeRangeValue: number;
}

/**
 * Metrics data returned from API (see shared/utils/metricsCalculations.ts)
 */
export type MetricsData = MetricsResult;

/**
 * Custom hook for fetching and managing performance metrics
 *
 * @param initialFilters - Initial filter values (optional)
 * @param enabled - Whether to fetch metrics (default: true). Set to false to defer fetching.
 * @returns Metrics data, loading state, error state, and filter management functions
 */
export function useMetrics(
  initialFilters?: Partial<MetricsFilters>,
  enabled: boolean = true
) {
  // Default filters: last 10 sessions, all other filters set to 'all'
  const [filters, setFilters] = useState<MetricsFilters>({
    bowType: initialFilters?.bowType || 'all',
    distance: initialFilters?.distance || 'all',
    targetSize: initialFilters?.targetSize || 'all',
    timeRangeType: initialFilters?.timeRangeType || 'sessions',
    timeRangeValue: initialFilters?.timeRangeValue || 10,
  });

  const [data, setData] = useState<MetricsData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Fetch metrics from the API
   */
  const fetchMetrics = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const metricsData = await sessionsApi.getMetrics(filters);
      setData(metricsData);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Failed to fetch metrics';
      setError(errorMessage);
      console.error('Error fetching metrics:', err);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  /**
   * Refetch metrics (useful for manual refresh)
   */
  const refetch = useCallback(async () => {
    await fetchMetrics();
  }, [fetchMetrics]);

  /**
   * Fetch metrics when filters change (only if enabled)
   */
  useEffect(() => {
    if (enabled) {
      fetchMetrics();
    }
  }, [fetchMetrics, enabled]);

  return {
    data,
    loading,
    error,
    filters,
    setFilters,
    refetch,
  };
}
