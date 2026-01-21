import React from 'react';
import { InventoryItem } from '../types';
import { currency, daysUntil, formatDate, warrantyExpiresOn } from '../utils/date';

interface Props {
  item: InventoryItem;
  onEdit: (item: InventoryItem) => void;
  onRemove: (item: InventoryItem) => void;
}

const warrantyBadge = (item: InventoryItem) => {
  const expiry = warrantyExpiresOn(item.purchaseDate, item.warrantyMonths);
  const days = daysUntil(expiry);
  if (days === null) return { label: 'Warranty n/a', tone: 'neutral' };
  if (days < 0) return { label: 'Warranty expired', tone: 'expired' };
  if (days <= 60) return { label: `Expires in ${days}d`, tone: 'warn' };
  return { label: `Expires in ${days}d`, tone: 'good' };
};

const conditionTone: Record<InventoryItem['condition'], string> = {
  Excellent: 'status-good',
  Good: 'status-good',
  Attention: 'status-warn',
  'Needs repair': 'status-expired'
};

export const ItemCard: React.FC<Props> = ({ item, onEdit, onRemove }) => {
  const warranty = warrantyBadge(item);
  const maintenanceDays = daysUntil(item.nextMaintenanceDate);

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <div className="badge">
            <span className={`status-dot ${conditionTone[item.condition]}`}></span>
            {item.condition}
          </div>
          <h3 style={{ margin: '8px 0 4px 0' }}>{item.name}</h3>
          <div className="subtle">{item.category}</div>
        </div>
        <div className="card-actions">
          <button className="secondary-btn" onClick={() => onEdit(item)}>
            Edit
          </button>
          <button className="primary-btn" onClick={() => onRemove(item)} style={{ background: '#ef4444' }}>
            Remove
          </button>
        </div>
      </div>

      <div className="meta">
        <div>Location: {item.location}</div>
        <div>Purchased: {formatDate(item.purchaseDate)}</div>
        <div>Price: {currency(item.price)}</div>
        <div>
          Warranty: {warranty.label} ({formatDate(warrantyExpiresOn(item.purchaseDate, item.warrantyMonths))})
        </div>
        <div>
          Next maintenance:{' '}
          {maintenanceDays === null ? '—' : maintenanceDays >= 0 ? `${maintenanceDays} days` : 'Past due'}
        </div>
      </div>

      <div className="chips">
        <span className="tag">Room: {item.location}</span>
        <span className="tag">Warranty: {item.warrantyMonths} mo</span>
        {item.nextMaintenanceDate ? <span className="tag">Upkeep: {formatDate(item.nextMaintenanceDate)}</span> : null}
      </div>

      <div>
        <div className="label" style={{ marginBottom: '6px' }}>
          Maintenance notes
        </div>
        <p className="subtle" style={{ margin: 0 }}>
          {item.maintenanceNotes || 'No notes yet'}
        </p>
      </div>
    </div>
  );
};
