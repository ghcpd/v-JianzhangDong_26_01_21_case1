/**
 * MaintenanceOverview Component
 * 
 * Feature 5: Maintenance & Warranty Overview
 * 
 * Dashboard showing key statistics and alerts:
 * - Total inventory value and item count
 * - Items under warranty
 * - Warranties expiring soon (within 30 days)
 * - Upcoming maintenance tasks (within 14 days)
 * 
 * Design Notes:
 * - Card-based layout with visual hierarchy
 * - Color-coded statistics for quick understanding
 * - Prominent alerts for action items (expiring warranties, due maintenance)
 * - Collapsible sections to save space
 */

import React, { useState } from 'react';
import { InventoryItem } from '../types';

interface MaintenanceOverviewProps {
  items: InventoryItem[];
}

const MaintenanceOverview: React.FC<MaintenanceOverviewProps> = ({ items }) => {
  const [showDetails, setShowDetails] = useState(true);

  // Calculate statistics
  const getStats = () => {
    const totalItems = items.length;
    const totalValue = items.reduce((sum, item) => sum + item.price, 0);
    
    const now = new Date();
    
    // Items under warranty
    const itemsUnderWarranty = items.filter(item => {
      const purchaseDate = new Date(item.purchaseDate);
      const expirationDate = new Date(purchaseDate);
      expirationDate.setMonth(expirationDate.getMonth() + item.warrantyMonths);
      return expirationDate > now;
    }).length;
    
    // Warranties expiring within 30 days
    const expiringWarranties = items.filter(item => {
      const purchaseDate = new Date(item.purchaseDate);
      const expirationDate = new Date(purchaseDate);
      expirationDate.setMonth(expirationDate.getMonth() + item.warrantyMonths);
      
      const daysUntilExpiration = Math.ceil((expirationDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
      return daysUntilExpiration > 0 && daysUntilExpiration <= 30;
    });
    
    // Maintenance due within 14 days
    const upcomingMaintenance = items.filter(item => {
      if (!item.nextMaintenanceDate) return false;
      
      const maintenanceDate = new Date(item.nextMaintenanceDate);
      const daysUntil = Math.ceil((maintenanceDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
      return daysUntil >= 0 && daysUntil <= 14;
    });

    // Overdue maintenance
    const overdueMaintenance = items.filter(item => {
      if (!item.nextMaintenanceDate) return false;
      
      const maintenanceDate = new Date(item.nextMaintenanceDate);
      return maintenanceDate < now;
    });
    
    return {
      totalItems,
      totalValue,
      itemsUnderWarranty,
      expiringWarranties,
      upcomingMaintenance,
      overdueMaintenance
    };
  };

  const stats = getStats();

  // If no items, show simplified view
  if (stats.totalItems === 0) {
    return (
      <div className="overview-section">
        <div className="overview-header">
          <h2>📊 Dashboard</h2>
        </div>
        <div className="overview-empty">
          <p>Add items to see your inventory statistics and alerts.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="overview-section">
      <div className="overview-header">
        <h2>📊 Dashboard</h2>
        <button 
          className="toggle-button"
          onClick={() => setShowDetails(!showDetails)}
        >
          {showDetails ? '−' : '+'}
        </button>
      </div>

      {showDetails && (
        <>
          {/* Statistics Grid */}
          <div className="stats-grid">
            {/* Total Items */}
            <div className="stat-card">
              <div className="stat-value">{stats.totalItems}</div>
              <div className="stat-label">Total Items</div>
            </div>

            {/* Total Value */}
            <div className="stat-card">
              <div className="stat-value">${stats.totalValue.toFixed(2)}</div>
              <div className="stat-label">Total Value</div>
            </div>

            {/* Items Under Warranty */}
            <div className="stat-card">
              <div className="stat-value">{stats.itemsUnderWarranty}</div>
              <div className="stat-label">Under Warranty</div>
            </div>

            {/* Expiring Warranties Alert */}
            <div className={`stat-card ${stats.expiringWarranties.length > 0 ? 'stat-warning' : ''}`}>
              <div className="stat-value">{stats.expiringWarranties.length}</div>
              <div className="stat-label">Expiring Soon</div>
            </div>
          </div>

          {/* Alerts Section */}
          {(stats.expiringWarranties.length > 0 || stats.upcomingMaintenance.length > 0 || stats.overdueMaintenance.length > 0) && (
            <div className="alerts-section">
              <h3>⚠️ Alerts & Reminders</h3>
              
              {/* Overdue Maintenance - Highest Priority */}
              {stats.overdueMaintenance.length > 0 && (
                <div className="alert alert-danger">
                  <strong>Overdue Maintenance ({stats.overdueMaintenance.length})</strong>
                  <ul>
                    {stats.overdueMaintenance.map(item => (
                      <li key={item.id}>
                        {item.name} - Due: {item.nextMaintenanceDate ? new Date(item.nextMaintenanceDate).toLocaleDateString() : 'N/A'}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Expiring Warranties */}
              {stats.expiringWarranties.length > 0 && (
                <div className="alert alert-warning">
                  <strong>Warranties Expiring Within 30 Days ({stats.expiringWarranties.length})</strong>
                  <ul>
                    {stats.expiringWarranties.map(item => {
                      const purchaseDate = new Date(item.purchaseDate);
                      const expirationDate = new Date(purchaseDate);
                      expirationDate.setMonth(expirationDate.getMonth() + item.warrantyMonths);
                      const daysLeft = Math.ceil((expirationDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
                      
                      return (
                        <li key={item.id}>
                          {item.name} - Expires: {expirationDate.toLocaleDateString()} ({daysLeft} days)
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {/* Upcoming Maintenance */}
              {stats.upcomingMaintenance.length > 0 && (
                <div className="alert alert-info">
                  <strong>Upcoming Maintenance Within 14 Days ({stats.upcomingMaintenance.length})</strong>
                  <ul>
                    {stats.upcomingMaintenance.map(item => {
                      const maintenanceDate = new Date(item.nextMaintenanceDate!);
                      const daysUntil = Math.ceil((maintenanceDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
                      
                      return (
                        <li key={item.id}>
                          {item.name} - Due: {maintenanceDate.toLocaleDateString()} ({daysUntil} days)
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* No Alerts Message */}
          {stats.expiringWarranties.length === 0 && 
           stats.upcomingMaintenance.length === 0 && 
           stats.overdueMaintenance.length === 0 && (
            <div className="no-alerts">
              ✅ All systems running smoothly! No immediate attention required.
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default MaintenanceOverview;
