import React from 'react';
import styled from 'styled-components';
import type { MetricsFilters as MetricsFiltersType } from '../hooks/useMetrics';
import type { BowType, TargetSize } from '../types/archery';

interface MetricsFiltersProps {
  filters: MetricsFiltersType;
  onFiltersChange: (filters: MetricsFiltersType) => void;
}

const FiltersContainer = styled.div`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`;

const FiltersTitle = styled.h3`
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const FiltersGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 16px;

  @media (max-width: 768px) {
    /* minmax(0, ...): a select is as wide as its longest option, which
       must not widen the column past a 320px screen */
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }
`;

const FilterGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const FilterLabel = styled.label`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.3px;
`;

const Select = styled.select`
  padding: 10px 12px;
  font-size: 14px;
  color: #1f2937;
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: #d1d5db;
  }

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }

  @media (max-width: 768px) {
    padding: 12px;
  }
`;

const Input = styled.input`
  padding: 10px 12px;
  font-size: 14px;
  color: #1f2937;
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  transition: all 0.2s ease;

  &:hover {
    border-color: #d1d5db;
  }

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }

  @media (max-width: 768px) {
    padding: 12px;
  }
`;

const TimeRangeGroup = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
`;

const ResetButton = styled.button`
  padding: 10px 16px;
  font-size: 14px;
  font-weight: 600;
  color: #6b7280;
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;

  &:hover {
    background: #f9fafb;
    border-color: #d1d5db;
    color: #1f2937;
  }

  &:active {
    transform: scale(0.98);
  }

  @media (max-width: 768px) {
    padding: 12px;
    width: 100%;
  }
`;

const ButtonContainer = styled.div`
  display: flex;
  justify-content: flex-end;

  @media (max-width: 768px) {
    justify-content: stretch;
  }
`;

/**
 * MetricsFilters - Filter controls for metrics queries
 *
 * Provides dropdowns for:
 * - Bow type selection
 * - Distance selection
 * - Target size selection
 * - Time range type and value
 * - Reset to defaults button
 */
export const MetricsFilters: React.FC<MetricsFiltersProps> = ({
  filters,
  onFiltersChange,
}) => {
  const handleBowTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFiltersChange({
      ...filters,
      bowType: e.target.value as BowType | 'all',
    });
  };

  const handleDistanceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFiltersChange({
      ...filters,
      distance: e.target.value,
    });
  };

  const handleTargetSizeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFiltersChange({
      ...filters,
      targetSize: e.target.value as TargetSize | 'all',
    });
  };

  const handleTimeRangeTypeChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    onFiltersChange({
      ...filters,
      timeRangeType: e.target.value as 'sessions' | 'days',
    });
  };

  const handleTimeRangeValueChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = parseInt(e.target.value, 10);
    if (!isNaN(value) && value > 0) {
      onFiltersChange({
        ...filters,
        timeRangeValue: value,
      });
    }
  };

  const handleReset = () => {
    onFiltersChange({
      bowType: 'all',
      distance: 'all',
      targetSize: 'all',
      timeRangeType: 'sessions',
      timeRangeValue: 10,
    });
  };

  return (
    <FiltersContainer>
      <FiltersTitle>Filter Metrics</FiltersTitle>

      <FiltersGrid>
        <FilterGroup>
          <FilterLabel htmlFor="bow-type-filter">Bow Type</FilterLabel>
          <Select
            id="bow-type-filter"
            value={filters.bowType}
            onChange={handleBowTypeChange}
          >
            <option value="all">All Bow Types</option>
            <option value="compound">Compound</option>
            <option value="recurve">Recurve</option>
            <option value="barebow">Barebow</option>
            <option value="longbow">Longbow</option>
            <option value="horse">Horse Bow</option>
            <option value="yumi">Yumi</option>
          </Select>
        </FilterGroup>

        <FilterGroup>
          <FilterLabel htmlFor="distance-filter">Distance</FilterLabel>
          <Select
            id="distance-filter"
            value={filters.distance}
            onChange={handleDistanceChange}
          >
            <option value="all">All Distances</option>
            <option value="18">18m</option>
            <option value="25">25m</option>
            <option value="30">30m</option>
            <option value="50">50m</option>
            <option value="60">60m</option>
            <option value="70">70m</option>
            <option value="90">90m</option>
          </Select>
        </FilterGroup>

        <FilterGroup>
          <FilterLabel htmlFor="target-size-filter">Target Size</FilterLabel>
          <Select
            id="target-size-filter"
            value={filters.targetSize}
            onChange={handleTargetSizeChange}
          >
            <option value="all">All Target Sizes</option>
            <option value="40cm">40cm</option>
            <option value="80cm">80cm</option>
            <option value="122cm">122cm</option>
          </Select>
        </FilterGroup>

        <FilterGroup>
          <FilterLabel htmlFor="time-range-filter">Time Range</FilterLabel>
          <TimeRangeGroup>
            <Select
              id="time-range-filter"
              value={filters.timeRangeType}
              onChange={handleTimeRangeTypeChange}
            >
              <option value="sessions">Sessions</option>
              <option value="days">Days</option>
            </Select>
            <Input
              type="number"
              min="1"
              value={filters.timeRangeValue}
              onChange={handleTimeRangeValueChange}
              placeholder="Value"
            />
          </TimeRangeGroup>
        </FilterGroup>
      </FiltersGrid>

      <ButtonContainer>
        <ResetButton onClick={handleReset}>Reset to Defaults</ResetButton>
      </ButtonContainer>
    </FiltersContainer>
  );
};
