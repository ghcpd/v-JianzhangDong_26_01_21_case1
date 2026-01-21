import React from 'react';
import { Filters } from '../types';

interface Props {
  filters: Filters;
  rooms: string[];
  onChange: (next: Filters) => void;
}

export const FilterBar: React.FC<Props> = ({ filters, rooms, onChange }) => {
  const handle = (field: keyof Filters, value: Filters[keyof Filters]) =>
    onChange({ ...filters, [field]: value });

  return (
    <div className="filters">
      <div>
        <label className="label" htmlFor="search">
          Quick search
        </label>
        <input
          id="search"
          className="input"
          placeholder="Search by name or notes"
          value={filters.search}
          onChange={(e) => handle('search', e.target.value)}
        />
      </div>

      <div>
        <label className="label" htmlFor="categoryFilter">
          Category
        </label>
        <select
          id="categoryFilter"
          className="select"
          value={filters.category}
          onChange={(e) => handle('category', e.target.value as Filters['category'])}
        >
          <option value="All">All</option>
          <option value="Appliance">Appliance</option>
          <option value="Furniture">Furniture</option>
          <option value="Electronics">Electronics</option>
          <option value="Tools">Tools</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div>
        <label className="label" htmlFor="roomFilter">
          Room
        </label>
        <select
          id="roomFilter"
          className="select"
          value={filters.room}
          onChange={(e) => handle('room', e.target.value as Filters['room'])}
        >
          <option value="All">All</option>
          {rooms.map((room) => (
            <option key={room} value={room}>
              {room}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="label" htmlFor="sortBy">
          Sort by
        </label>
        <select
          id="sortBy"
          className="select"
          value={filters.sort}
          onChange={(e) => handle('sort', e.target.value as Filters['sort'])}
        >
          <option value="category">Category</option>
          <option value="room">Room</option>
          <option value="warranty">Warranty expiration</option>
        </select>
      </div>
    </div>
  );
};
