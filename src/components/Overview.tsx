import React from 'react';
import { InventoryItem } from '../types';
import { daysUntil, warrantyExpiresOn } from '../utils/date';

interface Props {
  items: InventoryItem[];
}

const calcWarrantyDays = (item: InventoryItem): number | null => {
  const expiry = warrantyExpiresOn(item.purchaseDate, item.warrantyMonths);
  return daysUntil(expiry);
};

export const Overview: React.FC<Props> = ({ items }) => {
  const total = items.length;
  const expiring = items.filter((item) => {
    const days = calcWarrantyDays(item);
    return days !== null && days <= 60 && days >= 0;
  }).length;
  const expired = items.filter((item) => {
    const days = calcWarrantyDays(item);
    return days !== null && days < 0;
  }).length;

  const upcomingMaintenance = items.filter((item) => {
    const days = daysUntil(item.nextMaintenanceDate);
    return days !== null && days <= 30 && days >= 0;
  }).length;

  const attentionItems = items.filter((item) => item.condition === 'Attention' || item.condition === 'Needs repair').length;

  const ratio = (value: number): string => `${Math.min(100, Math.round((value / Math.max(total, 1)) * 100))}%`;

  return (
    <div className="section">
      <h2>Maintenance & Warranty Overview</h2>
      <p className="subtle">Quick signal lights to prioritize inspections and renewals.</p>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="subtle">Items tracked</div>
          <div className="stat-value">{total}</div>
          <div className="bar-track">
            <div className="bar-fill" style={{ width: ratio(total) }}></div>
          </div>
        </div>
        <div className="stat-card">
          <div className="subtle">Warranties expiring soon (≤ 60 days)</div>
          <div className="stat-value">{expiring}</div>
          <div className="bar-track">
            <div className="bar-fill" style={{ width: ratio(expiring), background: '#f59e0b' }}></div>
          </div>
        </div>
        <div className="stat-card">
          <div className="subtle">Maintenance due in 30 days</div>
          <div className="stat-value">{upcomingMaintenance}</div>
          <div className="bar-track">
            <div className="bar-fill" style={{ width: ratio(upcomingMaintenance), background: '#2563eb' }}></div>
          </div>
        </div>
        <div className="stat-card">
          <div className="subtle">Items needing attention</div>
          <div className="stat-value">{attentionItems}</div>
          <div className="bar-track">
            <div className="bar-fill" style={{ width: ratio(attentionItems), background: '#ef4444' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
};
