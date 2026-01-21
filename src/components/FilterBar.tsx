/**
 * FilterBar Component
 * 
 * Feature 4: Item List & Filters
 * 
 * Provides filtering and sorting controls for the item list:
 * - Keyword search (searches name and maintenance notes)
 * - Category filter dropdown
 * - Location filter dropdown
 * - Sort by multiple criteria (name, date, warranty, etc.)
 * 
 * Design Notes:
 * - Horizontal layout on desktop, stacks on mobile
 * - Clear visual hierarchy with search bar being most prominent
 * - All filter changes immediately update the item list
 */

import React from 'react';
import { FilterCriteria } from '../types';

interface FilterBarProps {
  filters: FilterCriteria;
  onFilterChange: (filters: FilterCriteria) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ filters, onFilterChange }) => {
  // Update a single filter property
  const updateFilter = (key: keyof FilterCriteria, value: string) => {
    onFilterChange({
      ...filters,
      [key]: value
    });
  };

  return (
    <div className="filter-bar">
      {/* Search Input - Prominently placed */}
      <div className="filter-group search-group">
        <label htmlFor="search">Search</label>
        <input
          type="text"
          id="search"
          placeholder="Search items..."
          value={filters.searchTerm}
          onChange={(e) => updateFilter('searchTerm', e.target.value)}
          className="search-input"
        />
      </div>

      {/* Category Filter */}
      <div className="filter-group">
        <label htmlFor="category">Category</label>
        <select
          id="category"
          value={filters.category}
          onChange={(e) => updateFilter('category', e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Appliance">Appliance</option>
          <option value="Furniture">Furniture</option>
          <option value="Electronics">Electronics</option>
          <option value="Tools">Tools</option>
          <option value="Other">Other</option>
        </select>
      </div>

      {/* Location Filter */}
      <div className="filter-group">
        <label htmlFor="location">Location</label>
        <select
          id="location"
          value={filters.location}
          onChange={(e) => updateFilter('location', e.target.value)}
        >
          <option value="All">All Locations</option>
          <option value="Living Room">Living Room</option>
          <option value="Kitchen">Kitchen</option>
          <option value="Bedroom">Bedroom</option>
          <option value="Bathroom">Bathroom</option>
          <option value="Garage">Garage</option>
          <option value="Office">Office</option>
          <option value="Other">Other</option>
        </select>
      </div>

      {/* Sort By */}
      <div className="filter-group">
        <label htmlFor="sortBy">Sort By</label>
        <select
          id="sortBy"
          value={filters.sortBy}
          onChange={(e) => updateFilter('sortBy', e.target.value)}
        >
          <option value="purchaseDate">Purchase Date</option>
          <option value="name">Name</option>
          <option value="category">Category</option>
          <option value="location">Location</option>
          <option value="warrantyExpiration">Warranty Expiration</option>
        </select>
      </div>
    </div>
  );
};

export default FilterBar;
