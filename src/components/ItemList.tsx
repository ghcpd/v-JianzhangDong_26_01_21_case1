/**
 * ItemList Component
 * 
 * Feature 4: Item List & Filters (Display)
 * 
 * Displays the filtered list of inventory items.
 * Each item is rendered as a card with key information and action buttons.
 * 
 * Design Notes:
 * - Responsive grid layout (adapts from 1 to 3 columns based on screen width)
 * - Clear visual hierarchy showing most important info first
 * - Action buttons consistently placed for easy access
 */

import React from 'react';
import { InventoryItem } from '../types';
import ItemCard from './ItemCard';

interface ItemListProps {
  items: InventoryItem[];
  onEdit: (item: InventoryItem) => void;
  onDelete: (id: string) => void;
}

const ItemList: React.FC<ItemListProps> = ({ items, onEdit, onDelete }) => {
  return (
    <div className="item-list">
      {items.map(item => (
        <ItemCard
          key={item.id}
          item={item}
          onEdit={() => onEdit(item)}
          onDelete={() => onDelete(item.id)}
        />
      ))}
    </div>
  );
};

export default ItemList;
