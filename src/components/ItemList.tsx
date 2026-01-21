/**
 * =============================================================================
 * ITEM LIST COMPONENT
 * =============================================================================
 * 
 * Container component for displaying the list/grid of inventory items.
 * Handles switching between list and card view layouts.
 * 
 * Layout Logic:
 * - Card view: CSS Grid with auto-fill columns (responsive)
 * - List view: Flex column with header row
 * - Empty state when no items match filters
 * 
 * Responsive Behavior:
 * - Card grid: 3 columns on desktop, 2 on tablet, 1 on mobile
 * - List view: Horizontal scroll on mobile with sticky first column
 */

import React from 'react';
import { InventoryItem, ViewMode } from '../types';
import ItemCard from './ItemCard';

interface ItemListProps {
  /** Array of inventory items to display */
  items: InventoryItem[];
  /** Current view mode */
  viewMode: ViewMode;
  /** Callback when edit is requested */
  onEditItem: (item: InventoryItem) => void;
  /** Callback when delete is requested */
  onDeleteItem: (item: InventoryItem) => void;
  /** Callback to view/manage maintenance */
  onViewMaintenance: (item: InventoryItem) => void;
}

/**
 * ItemList - Container for displaying inventory items
 */
const ItemList: React.FC<ItemListProps> = ({
  items,
  viewMode,
  onEditItem,
  onDeleteItem,
  onViewMaintenance,
}) => {
  // =========================================================================
  // EMPTY STATE
  // =========================================================================
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">📦</div>
        <h3 className="empty-state-title">No items found</h3>
        <p className="empty-state-text">
          Try adjusting your filters or add a new item to your inventory.
        </p>
      </div>
    );
  }

  // =========================================================================
  // LIST VIEW
  // Table-like layout with header row
  // =========================================================================
  if (viewMode === 'list') {
    return (
      <div className="item-list">
        {/* Table header */}
        <div className="item-list-header">
          <div className="item-list-cell item-list-cell--name">Item</div>
          <div className="item-list-cell">Category</div>
          <div className="item-list-cell">Room</div>
          <div className="item-list-cell">Condition</div>
          <div className="item-list-cell">Warranty</div>
          <div className="item-list-cell item-list-cell--price">Price</div>
          <div className="item-list-cell">Tasks</div>
          <div className="item-list-cell item-list-cell--actions">Actions</div>
        </div>

        {/* Table body */}
        <div className="item-list-body">
          {items.map((item) => (
            <ItemCard
              key={item.id}
              item={item}
              viewMode="list"
              onEdit={onEditItem}
              onDelete={onDeleteItem}
              onViewMaintenance={onViewMaintenance}
            />
          ))}
        </div>
      </div>
    );
  }

  // =========================================================================
  // CARD VIEW
  // Responsive grid layout
  // =========================================================================
  return (
    <div className="item-grid">
      {items.map((item) => (
        <ItemCard
          key={item.id}
          item={item}
          viewMode="card"
          onEdit={onEditItem}
          onDelete={onDeleteItem}
          onViewMaintenance={onViewMaintenance}
        />
      ))}
    </div>
  );
};

export default ItemList;
