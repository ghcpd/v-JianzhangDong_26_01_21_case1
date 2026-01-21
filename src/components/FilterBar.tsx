/**
 * =============================================================================
 * FILTER BAR COMPONENT
 * =============================================================================
 * 
 * Provides search, filter, and sort controls for the item list.
 * Allows users to narrow down and organize their inventory view.
 * 
 * Layout Logic:
 * - Flexbox wrap for responsive filter controls
 * - Grouped related controls together
 * - Clear visual hierarchy with labels above inputs
 * 
 * Spacing System:
 * - 1rem gap between filter groups
 * - 0.5rem gap between label and input
 * - Consistent padding within controls
 * 
 * Interaction:
 * - Search has debounced input for performance
 * - Multi-select dropdowns for categories/rooms
 * - Toggle buttons for view mode
 */

import React from 'react';
import {
  FilterOptions,
  SortOption,
  ViewMode,
  ItemCategory,
  Room,
  ItemCondition,
} from '../types';

interface FilterBarProps {
  /** Current filter options */
  filters: FilterOptions;
  /** Update filter options */
  setFilters: React.Dispatch<React.SetStateAction<FilterOptions>>;
  /** Current sort option */
  sortBy: SortOption;
  /** Update sort option */
  setSortBy: (sort: SortOption) => void;
  /** Current view mode (list or card) */
  viewMode: ViewMode;
  /** Toggle view mode */
  setViewMode: (mode: ViewMode) => void;
  /** Reset all filters to default */
  onResetFilters: () => void;
  /** Total count of items after filtering */
  filteredCount: number;
  /** Total count of all items */
  totalCount: number;
}

/**
 * FilterBar - Search, filter, and sort controls
 */
const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  setFilters,
  sortBy,
  setSortBy,
  viewMode,
  setViewMode,
  onResetFilters,
  filteredCount,
  totalCount,
}) => {
  /**
   * Handle search input change
   */
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters((prev) => ({ ...prev, searchQuery: e.target.value }));
  };

  /**
   * Handle category multi-select change
   */
  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedOptions = Array.from(e.target.selectedOptions).map(
      (opt) => opt.value as ItemCategory
    );
    setFilters((prev) => ({ ...prev, categories: selectedOptions }));
  };

  /**
   * Handle room multi-select change
   */
  const handleRoomChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedOptions = Array.from(e.target.selectedOptions).map(
      (opt) => opt.value as Room
    );
    setFilters((prev) => ({ ...prev, rooms: selectedOptions }));
  };

  /**
   * Handle warranty status filter change
   */
  const handleWarrantyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters((prev) => ({
      ...prev,
      warrantyStatus: e.target.value as FilterOptions['warrantyStatus'],
    }));
  };

  /**
   * Handle sort option change
   */
  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(e.target.value as SortOption);
  };

  // Check if any filters are active
  const hasActiveFilters =
    filters.searchQuery !== '' ||
    filters.categories.length > 0 ||
    filters.rooms.length > 0 ||
    filters.conditions.length > 0 ||
    filters.warrantyStatus !== 'all';

  return (
    <div className="filter-bar">
      {/* ================================================================== */}
      {/* SEARCH INPUT */}
      {/* Full-text search across item fields */}
      {/* ================================================================== */}
      <div className="filter-group filter-group--search">
        <label htmlFor="search" className="filter-label">
          Search
        </label>
        <div className="search-input-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            id="search"
            className="search-input"
            placeholder="Search items..."
            value={filters.searchQuery}
            onChange={handleSearchChange}
          />
          {filters.searchQuery && (
            <button
              className="search-clear"
              onClick={() => setFilters((prev) => ({ ...prev, searchQuery: '' }))}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* ================================================================== */}
      {/* CATEGORY FILTER */}
      {/* Multi-select for item categories */}
      {/* ================================================================== */}
      <div className="filter-group">
        <label htmlFor="category" className="filter-label">
          Category
        </label>
        <select
          id="category"
          className="filter-select"
          multiple
          size={1}
          value={filters.categories}
          onChange={handleCategoryChange}
        >
          {Object.values(ItemCategory).map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* ================================================================== */}
      {/* ROOM FILTER */}
      {/* Multi-select for item locations */}
      {/* ================================================================== */}
      <div className="filter-group">
        <label htmlFor="room" className="filter-label">
          Room
        </label>
        <select
          id="room"
          className="filter-select"
          multiple
          size={1}
          value={filters.rooms}
          onChange={handleRoomChange}
        >
          {Object.values(Room).map((room) => (
            <option key={room} value={room}>
              {room}
            </option>
          ))}
        </select>
      </div>

      {/* ================================================================== */}
      {/* WARRANTY STATUS FILTER */}
      {/* Single-select for warranty state */}
      {/* ================================================================== */}
      <div className="filter-group">
        <label htmlFor="warranty" className="filter-label">
          Warranty
        </label>
        <select
          id="warranty"
          className="filter-select"
          value={filters.warrantyStatus}
          onChange={handleWarrantyChange}
        >
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="expiring-soon">Expiring Soon</option>
          <option value="expired">Expired</option>
        </select>
      </div>

      {/* ================================================================== */}
      {/* SORT OPTIONS */}
      {/* Single-select for sort order */}
      {/* ================================================================== */}
      <div className="filter-group">
        <label htmlFor="sort" className="filter-label">
          Sort By
        </label>
        <select
          id="sort"
          className="filter-select"
          value={sortBy}
          onChange={handleSortChange}
        >
          <option value="name-asc">Name (A-Z)</option>
          <option value="name-desc">Name (Z-A)</option>
          <option value="category">Category</option>
          <option value="room">Room</option>
          <option value="warranty-expiring">Warranty (Expiring First)</option>
          <option value="price-asc">Price (Low to High)</option>
          <option value="price-desc">Price (High to Low)</option>
          <option value="condition">Condition</option>
          <option value="purchase-date">Purchase Date (Newest)</option>
        </select>
      </div>

      {/* ================================================================== */}
      {/* VIEW MODE TOGGLE */}
      {/* Switch between list and card views */}
      {/* ================================================================== */}
      <div className="filter-group">
        <label className="filter-label">View</label>
        <div className="view-toggle">
          <button
            className={`view-toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
            aria-label="List view"
            title="List view"
          >
            ☰
          </button>
          <button
            className={`view-toggle-btn ${viewMode === 'card' ? 'active' : ''}`}
            onClick={() => setViewMode('card')}
            aria-label="Card view"
            title="Card view"
          >
            ▦
          </button>
        </div>
      </div>

      {/* ================================================================== */}
      {/* RESULTS COUNT & RESET */}
      {/* Show filtered results and reset option */}
      {/* ================================================================== */}
      <div className="filter-actions">
        <span className="filter-count">
          Showing {filteredCount} of {totalCount} items
        </span>
        {hasActiveFilters && (
          <button className="btn btn-text" onClick={onResetFilters}>
            Clear Filters
          </button>
        )}
      </div>
    </div>
  );
};

export default FilterBar;
