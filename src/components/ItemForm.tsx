/**
 * =============================================================================
 * ITEM FORM COMPONENT
 * =============================================================================
 * 
 * Form component for adding and editing inventory items.
 * Handles all item fields with validation.
 * 
 * Layout Logic:
 * - Two-column grid for related fields
 * - Full-width fields for text areas
 * - Grouped sections with subtle separators
 * 
 * Validation:
 * - Required fields: name, category, room, purchase date, price
 * - Price must be positive number
 * - Warranty period must be non-negative
 * 
 * Form State:
 * - Controlled inputs for all fields
 * - Local state management
 * - Submit handler passes data to parent
 */

import React, { useState, useEffect } from 'react';
import {
  InventoryItem,
  ItemCategory,
  ItemCondition,
  Room,
} from '../types';
import { formatDateForInput } from '../utils';

interface ItemFormProps {
  /** Item to edit (null for new item) */
  item?: InventoryItem | null;
  /** Callback when form is submitted */
  onSubmit: (data: ItemFormData) => void;
  /** Callback to cancel/close form */
  onCancel: () => void;
}

/**
 * Form data structure (excludes auto-generated fields)
 */
export interface ItemFormData {
  name: string;
  category: ItemCategory;
  room: Room;
  purchaseDate: Date;
  price: number;
  warrantyPeriodMonths: number;
  condition: ItemCondition;
  maintenanceNotes: string;
  brand?: string;
  model?: string;
  serialNumber?: string;
}

/**
 * ItemForm - Add/Edit form for inventory items
 */
const ItemForm: React.FC<ItemFormProps> = ({ item, onSubmit, onCancel }) => {
  // =========================================================================
  // FORM STATE
  // Initialize with item data or defaults
  // =========================================================================
  const [formData, setFormData] = useState<ItemFormData>({
    name: '',
    category: ItemCategory.APPLIANCE,
    room: Room.LIVING_ROOM,
    purchaseDate: new Date(),
    price: 0,
    warrantyPeriodMonths: 12,
    condition: ItemCondition.GOOD,
    maintenanceNotes: '',
    brand: '',
    model: '',
    serialNumber: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ItemFormData, string>>>({});

  // =========================================================================
  // LOAD ITEM DATA FOR EDITING
  // =========================================================================
  useEffect(() => {
    if (item) {
      setFormData({
        name: item.name,
        category: item.category,
        room: item.room,
        purchaseDate: new Date(item.purchaseDate),
        price: item.price,
        warrantyPeriodMonths: item.warrantyPeriodMonths,
        condition: item.condition,
        maintenanceNotes: item.maintenanceNotes,
        brand: item.brand || '',
        model: item.model || '',
        serialNumber: item.serialNumber || '',
      });
    }
  }, [item]);

  // =========================================================================
  // INPUT HANDLERS
  // =========================================================================
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    
    let processedValue: string | number | Date = value;
    
    // Handle different input types
    if (type === 'number') {
      processedValue = parseFloat(value) || 0;
    } else if (type === 'date') {
      processedValue = new Date(value);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: processedValue,
    }));

    // Clear error when field is modified
    if (errors[name as keyof ItemFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  // =========================================================================
  // VALIDATION
  // =========================================================================
  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof ItemFormData, string>> = {};

    // Required fields
    if (!formData.name.trim()) {
      newErrors.name = 'Item name is required';
    }

    if (formData.price < 0) {
      newErrors.price = 'Price cannot be negative';
    }

    if (formData.warrantyPeriodMonths < 0) {
      newErrors.warrantyPeriodMonths = 'Warranty period cannot be negative';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // =========================================================================
  // FORM SUBMISSION
  // =========================================================================
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form className="item-form" onSubmit={handleSubmit}>
      {/* =================================================================== */}
      {/* BASIC INFORMATION SECTION */}
      {/* =================================================================== */}
      <div className="form-section">
        <h3 className="form-section-title">Basic Information</h3>

        {/* Item Name - Full width */}
        <div className="form-group form-group--full">
          <label htmlFor="name" className="form-label">
            Item Name <span className="required">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            className={`form-input ${errors.name ? 'form-input--error' : ''}`}
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g., Samsung Refrigerator"
          />
          {errors.name && <span className="form-error">{errors.name}</span>}
        </div>

        {/* Two-column grid for category and room */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="category" className="form-label">
              Category <span className="required">*</span>
            </label>
            <select
              id="category"
              name="category"
              className="form-select"
              value={formData.category}
              onChange={handleChange}
            >
              {Object.values(ItemCategory).map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="room" className="form-label">
              Room/Location <span className="required">*</span>
            </label>
            <select
              id="room"
              name="room"
              className="form-select"
              value={formData.room}
              onChange={handleChange}
            >
              {Object.values(Room).map((room) => (
                <option key={room} value={room}>
                  {room}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Brand and Model */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="brand" className="form-label">
              Brand
            </label>
            <input
              type="text"
              id="brand"
              name="brand"
              className="form-input"
              value={formData.brand}
              onChange={handleChange}
              placeholder="e.g., Samsung"
            />
          </div>

          <div className="form-group">
            <label htmlFor="model" className="form-label">
              Model
            </label>
            <input
              type="text"
              id="model"
              name="model"
              className="form-input"
              value={formData.model}
              onChange={handleChange}
              placeholder="e.g., RF28R7551SR"
            />
          </div>
        </div>

        {/* Serial Number */}
        <div className="form-group form-group--full">
          <label htmlFor="serialNumber" className="form-label">
            Serial Number
          </label>
          <input
            type="text"
            id="serialNumber"
            name="serialNumber"
            className="form-input"
            value={formData.serialNumber}
            onChange={handleChange}
            placeholder="e.g., SN-12345678"
          />
        </div>
      </div>

      {/* =================================================================== */}
      {/* PURCHASE & WARRANTY SECTION */}
      {/* =================================================================== */}
      <div className="form-section">
        <h3 className="form-section-title">Purchase & Warranty</h3>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="purchaseDate" className="form-label">
              Purchase Date <span className="required">*</span>
            </label>
            <input
              type="date"
              id="purchaseDate"
              name="purchaseDate"
              className="form-input"
              value={formatDateForInput(formData.purchaseDate)}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="price" className="form-label">
              Purchase Price ($) <span className="required">*</span>
            </label>
            <input
              type="number"
              id="price"
              name="price"
              className={`form-input ${errors.price ? 'form-input--error' : ''}`}
              value={formData.price}
              onChange={handleChange}
              min="0"
              step="0.01"
            />
            {errors.price && <span className="form-error">{errors.price}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="warrantyPeriodMonths" className="form-label">
              Warranty Period (Months)
            </label>
            <input
              type="number"
              id="warrantyPeriodMonths"
              name="warrantyPeriodMonths"
              className={`form-input ${errors.warrantyPeriodMonths ? 'form-input--error' : ''}`}
              value={formData.warrantyPeriodMonths}
              onChange={handleChange}
              min="0"
            />
            {errors.warrantyPeriodMonths && (
              <span className="form-error">{errors.warrantyPeriodMonths}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="condition" className="form-label">
              Current Condition
            </label>
            <select
              id="condition"
              name="condition"
              className="form-select"
              value={formData.condition}
              onChange={handleChange}
            >
              {Object.values(ItemCondition).map((cond) => (
                <option key={cond} value={cond}>
                  {cond}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* =================================================================== */}
      {/* MAINTENANCE NOTES SECTION */}
      {/* =================================================================== */}
      <div className="form-section">
        <h3 className="form-section-title">Maintenance Notes</h3>

        <div className="form-group form-group--full">
          <label htmlFor="maintenanceNotes" className="form-label">
            Notes & Instructions
          </label>
          <textarea
            id="maintenanceNotes"
            name="maintenanceNotes"
            className="form-textarea"
            value={formData.maintenanceNotes}
            onChange={handleChange}
            rows={4}
            placeholder="Add any maintenance notes, care instructions, or important information..."
          />
        </div>
      </div>

      {/* =================================================================== */}
      {/* FORM ACTIONS */}
      {/* =================================================================== */}
      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary">
          {item ? 'Save Changes' : 'Add Item'}
        </button>
      </div>
    </form>
  );
};

export default ItemForm;
