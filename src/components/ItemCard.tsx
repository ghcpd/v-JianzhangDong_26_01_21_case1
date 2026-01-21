/**
 * =============================================================================
 * ITEM CARD COMPONENT
 * =============================================================================
 * 
 * Displays a single inventory item in card format.
 * Shows key information with visual status indicators.
 * 
 * Layout Logic:
 * - Card with subtle shadow and rounded corners
 * - Header with category badge and action menu
 * - Content grid for organized information display
 * - Footer with action buttons
 * 
 * Visual Hierarchy:
 * - Item name prominent at top (h3)
 * - Category and room as colored badges
 * - Warranty status with color-coded indicator
 * - Price and dates in secondary text style
 * 
 * Accessibility:
 * - Buttons have clear labels
 * - Color is not the only indicator (text + color)
 * - Focus states for keyboard navigation
 */

import React from 'react';
import { InventoryItem } from '../types';
import {
  formatDate,
  formatCurrency,
  getWarrantyStatus,
  getWarrantyStatusClass,
  isMaintenanceOverdue,
  isMaintenanceDueSoon,
} from '../utils';

interface ItemCardProps {
  /** The inventory item to display */
  item: InventoryItem;
  /** Callback when edit button is clicked */
  onEdit: (item: InventoryItem) => void;
  /** Callback when delete button is clicked */
  onDelete: (item: InventoryItem) => void;
  /** Callback to view/edit maintenance tasks */
  onViewMaintenance: (item: InventoryItem) => void;
  /** Display mode: 'card' for grid, 'list' for table row */
  viewMode: 'card' | 'list';
}

/**
 * ItemCard - Displays item information in card or list format
 */
const ItemCard: React.FC<ItemCardProps> = ({
  item,
  onEdit,
  onDelete,
  onViewMaintenance,
  viewMode,
}) => {
  // Calculate maintenance status
  const pendingTasks = item.maintenanceTasks.filter((t) => !t.isCompleted);
  const overdueTasks = pendingTasks.filter((t) => isMaintenanceOverdue(t.nextDue));
  const upcomingTasks = pendingTasks.filter((t) => isMaintenanceDueSoon(t.nextDue));

  // Get condition badge class
  const getConditionClass = (condition: string): string => {
    return `condition-badge condition-badge--${condition.toLowerCase().replace(' ', '-')}`;
  };

  // =========================================================================
  // LIST VIEW RENDERING
  // Compact horizontal layout for table-like display
  // =========================================================================
  if (viewMode === 'list') {
    return (
      <div className="item-list-row">
        {/* Item name and brand */}
        <div className="item-list-cell item-list-cell--name">
          <span className="item-name">{item.name}</span>
          {item.brand && <span className="item-brand">{item.brand}</span>}
        </div>

        {/* Category badge */}
        <div className="item-list-cell">
          <span className="category-badge">{item.category}</span>
        </div>

        {/* Room/location */}
        <div className="item-list-cell">
          <span className="room-badge">{item.room}</span>
        </div>

        {/* Condition status */}
        <div className="item-list-cell">
          <span className={getConditionClass(item.condition)}>{item.condition}</span>
        </div>

        {/* Warranty status with color indicator */}
        <div className="item-list-cell">
          <span className={`warranty-status ${getWarrantyStatusClass(item.warrantyExpirationDate)}`}>
            {getWarrantyStatus(item.warrantyExpirationDate)}
          </span>
        </div>

        {/* Price */}
        <div className="item-list-cell item-list-cell--price">
          {formatCurrency(item.price)}
        </div>

        {/* Maintenance indicator */}
        <div className="item-list-cell">
          {overdueTasks.length > 0 && (
            <span className="maintenance-badge maintenance-badge--overdue" title="Overdue tasks">
              🚨 {overdueTasks.length}
            </span>
          )}
          {overdueTasks.length === 0 && upcomingTasks.length > 0 && (
            <span className="maintenance-badge maintenance-badge--upcoming" title="Upcoming tasks">
              🔧 {upcomingTasks.length}
            </span>
          )}
        </div>

        {/* Action buttons */}
        <div className="item-list-cell item-list-cell--actions">
          <button
            className="btn btn-icon"
            onClick={() => onViewMaintenance(item)}
            title="Maintenance"
            aria-label="View maintenance tasks"
          >
            🔧
          </button>
          <button
            className="btn btn-icon"
            onClick={() => onEdit(item)}
            title="Edit"
            aria-label="Edit item"
          >
            ✏️
          </button>
          <button
            className="btn btn-icon btn-icon--danger"
            onClick={() => onDelete(item)}
            title="Delete"
            aria-label="Delete item"
          >
            🗑️
          </button>
        </div>
      </div>
    );
  }

  // =========================================================================
  // CARD VIEW RENDERING
  // Full card layout for grid display
  // =========================================================================
  return (
    <div className="item-card">
      {/* Card Header - Category badge and actions */}
      <div className="item-card-header">
        <span className="category-badge">{item.category}</span>
        <div className="item-card-actions">
          <button
            className="btn btn-icon"
            onClick={() => onEdit(item)}
            title="Edit item"
            aria-label="Edit item"
          >
            ✏️
          </button>
          <button
            className="btn btn-icon btn-icon--danger"
            onClick={() => onDelete(item)}
            title="Delete item"
            aria-label="Delete item"
          >
            🗑️
          </button>
        </div>
      </div>

      {/* Card Body - Item details */}
      <div className="item-card-body">
        {/* Item name and optional brand/model */}
        <h3 className="item-card-title">{item.name}</h3>
        {(item.brand || item.model) && (
          <p className="item-card-subtitle">
            {item.brand}
            {item.brand && item.model && ' • '}
            {item.model}
          </p>
        )}

        {/* Location and condition row */}
        <div className="item-card-row">
          <span className="room-badge">{item.room}</span>
          <span className={getConditionClass(item.condition)}>{item.condition}</span>
        </div>

        {/* Details grid */}
        <div className="item-card-details">
          {/* Purchase info */}
          <div className="detail-item">
            <span className="detail-label">Purchased</span>
            <span className="detail-value">{formatDate(item.purchaseDate)}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Price</span>
            <span className="detail-value">{formatCurrency(item.price)}</span>
          </div>

          {/* Warranty status */}
          <div className="detail-item detail-item--full">
            <span className="detail-label">Warranty</span>
            <span
              className={`warranty-status ${getWarrantyStatusClass(
                item.warrantyExpirationDate
              )}`}
            >
              {getWarrantyStatus(item.warrantyExpirationDate)}
            </span>
          </div>
        </div>

        {/* Maintenance notes preview */}
        {item.maintenanceNotes && (
          <p className="item-card-notes" title={item.maintenanceNotes}>
            {item.maintenanceNotes.length > 80
              ? `${item.maintenanceNotes.substring(0, 80)}...`
              : item.maintenanceNotes}
          </p>
        )}
      </div>

      {/* Card Footer - Maintenance status and button */}
      <div className="item-card-footer">
        {/* Maintenance status indicators */}
        <div className="maintenance-status">
          {overdueTasks.length > 0 && (
            <span className="maintenance-badge maintenance-badge--overdue">
              🚨 {overdueTasks.length} overdue
            </span>
          )}
          {overdueTasks.length === 0 && upcomingTasks.length > 0 && (
            <span className="maintenance-badge maintenance-badge--upcoming">
              🔧 {upcomingTasks.length} upcoming
            </span>
          )}
          {pendingTasks.length === 0 && (
            <span className="maintenance-badge maintenance-badge--none">
              ✓ No pending tasks
            </span>
          )}
        </div>

        {/* Maintenance button */}
        <button
          className="btn btn-secondary btn-sm"
          onClick={() => onViewMaintenance(item)}
        >
          Maintenance
        </button>
      </div>
    </div>
  );
};

export default ItemCard;
