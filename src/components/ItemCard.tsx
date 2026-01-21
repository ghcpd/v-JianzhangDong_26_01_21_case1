/**
 * ItemCard Component
 * 
 * Individual item card displaying all item details with visual indicators:
 * - Warranty status badge (Active/Expired)
 * - Condition status badge
 * - All key information in organized sections
 * - Edit and Delete action buttons
 * 
 * Design Notes:
 * - Card-based design with clear section divisions
 * - Color-coded badges for quick status recognition
 * - Hover effects for better interactivity
 * - Icons/emojis for visual interest and quick scanning
 */

import React from 'react';
import { InventoryItem } from '../types';

interface ItemCardProps {
  item: InventoryItem;
  onEdit: () => void;
  onDelete: () => void;
}

const ItemCard: React.FC<ItemCardProps> = ({ item, onEdit, onDelete }) => {
  // Calculate warranty status
  const getWarrantyStatus = () => {
    const purchaseDate = new Date(item.purchaseDate);
    const expirationDate = new Date(purchaseDate);
    expirationDate.setMonth(expirationDate.getMonth() + item.warrantyMonths);
    
    const now = new Date();
    const isActive = expirationDate > now;
    
    // Calculate days remaining
    const daysRemaining = Math.ceil((expirationDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    
    return {
      isActive,
      expirationDate: expirationDate.toLocaleDateString(),
      daysRemaining,
      isExpiringSoon: isActive && daysRemaining <= 30
    };
  };

  // Get maintenance status
  const getMaintenanceStatus = () => {
    if (!item.nextMaintenanceDate) return null;
    
    const maintenanceDate = new Date(item.nextMaintenanceDate);
    const now = new Date();
    const daysUntil = Math.ceil((maintenanceDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    
    return {
      date: maintenanceDate.toLocaleDateString(),
      daysUntil,
      isDueSoon: daysUntil <= 14 && daysUntil >= 0,
      isOverdue: daysUntil < 0
    };
  };

  // Get category icon/emoji
  const getCategoryIcon = () => {
    switch (item.category) {
      case 'Appliance': return '🔌';
      case 'Furniture': return '🛋️';
      case 'Electronics': return '📱';
      case 'Tools': return '🔧';
      default: return '📦';
    }
  };

  // Get condition color class
  const getConditionClass = () => {
    switch (item.condition) {
      case 'Excellent': return 'badge-success';
      case 'Good': return 'badge-info';
      case 'Fair': return 'badge-warning';
      case 'Needs Repair': return 'badge-danger';
      default: return 'badge-neutral';
    }
  };

  const warrantyStatus = getWarrantyStatus();
  const maintenanceStatus = getMaintenanceStatus();

  return (
    <div className="item-card">
      {/* Card Header */}
      <div className="item-card-header">
        <h3>
          <span className="category-icon">{getCategoryIcon()}</span>
          {item.name}
        </h3>
        <div className="badges">
          {/* Warranty Badge */}
          <span className={`badge ${warrantyStatus.isActive ? 
            (warrantyStatus.isExpiringSoon ? 'badge-warning' : 'badge-success') : 
            'badge-danger'}`}>
            {warrantyStatus.isActive ? '✓ Warranty Active' : '✕ Warranty Expired'}
          </span>
          {/* Condition Badge */}
          <span className={`badge ${getConditionClass()}`}>
            {item.condition}
          </span>
        </div>
      </div>

      {/* Item Details Grid */}
      <div className="item-details">
        <div className="detail-row">
          <span className="detail-label">Category:</span>
          <span className="detail-value">{item.category}</span>
        </div>
        
        <div className="detail-row">
          <span className="detail-label">Location:</span>
          <span className="detail-value">📍 {item.location}</span>
        </div>
        
        <div className="detail-row">
          <span className="detail-label">Purchase Date:</span>
          <span className="detail-value">{new Date(item.purchaseDate).toLocaleDateString()}</span>
        </div>
        
        <div className="detail-row">
          <span className="detail-label">Price:</span>
          <span className="detail-value">${item.price.toFixed(2)}</span>
        </div>
        
        <div className="detail-row">
          <span className="detail-label">Warranty Expires:</span>
          <span className="detail-value">
            {warrantyStatus.expirationDate}
            {warrantyStatus.isActive && (
              <span className={warrantyStatus.isExpiringSoon ? 'text-warning' : 'text-muted'}>
                {' '}({warrantyStatus.daysRemaining} days)
              </span>
            )}
          </span>
        </div>

        {/* Maintenance Info */}
        {maintenanceStatus && (
          <div className="detail-row">
            <span className="detail-label">Next Maintenance:</span>
            <span className="detail-value">
              {maintenanceStatus.date}
              {maintenanceStatus.isOverdue && (
                <span className="text-danger"> (Overdue!)</span>
              )}
              {maintenanceStatus.isDueSoon && (
                <span className="text-warning"> (Due soon)</span>
              )}
            </span>
          </div>
        )}

        {/* Maintenance Notes */}
        {item.maintenanceNotes && (
          <div className="detail-row full-width">
            <span className="detail-label">Maintenance Notes:</span>
            <span className="detail-value maintenance-notes">{item.maintenanceNotes}</span>
          </div>
        )}
      </div>

      {/* Card Actions */}
      <div className="item-card-actions">
        <button className="btn btn-secondary btn-sm" onClick={onEdit}>
          ✏️ Edit
        </button>
        <button className="btn btn-danger btn-sm" onClick={onDelete}>
          🗑️ Delete
        </button>
      </div>
    </div>
  );
};

export default ItemCard;
