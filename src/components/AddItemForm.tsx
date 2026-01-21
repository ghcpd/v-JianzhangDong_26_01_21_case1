/**
 * AddItemForm Component
 * 
 * Feature 1: Add an Item
 * 
 * Form for adding new household items to the inventory.
 * Includes validation and all required fields:
 * - Name, category, purchase date, price, warranty period, location
 * - Optional: condition status and maintenance notes
 * 
 * Design Notes:
 * - Clean grid layout for better form organization
 * - All fields have clear labels and appropriate input types
 * - Provides default values where sensible (e.g., today's date, Excellent condition)
 */

import React, { useState } from 'react';
import { InventoryItem, ItemCategory, RoomLocation, ConditionStatus } from '../types';

interface AddItemFormProps {
  onAddItem: (item: Omit<InventoryItem, 'id'>) => void;
}

const AddItemForm: React.FC<AddItemFormProps> = ({ onAddItem }) => {
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    category: 'Electronics' as ItemCategory,
    purchaseDate: new Date().toISOString().split('T')[0], // Today's date
    price: '',
    warrantyMonths: '12',
    location: 'Living Room' as RoomLocation,
    condition: 'Excellent' as ConditionStatus,
    maintenanceNotes: '',
    nextMaintenanceDate: ''
  });

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate required fields
    if (!formData.name.trim()) {
      alert('Please enter an item name');
      return;
    }

    if (!formData.price || parseFloat(formData.price) <= 0) {
      alert('Please enter a valid price');
      return;
    }

    // Create new item
    const newItem: Omit<InventoryItem, 'id'> = {
      name: formData.name.trim(),
      category: formData.category,
      purchaseDate: formData.purchaseDate,
      price: parseFloat(formData.price),
      warrantyMonths: parseInt(formData.warrantyMonths),
      location: formData.location,
      condition: formData.condition,
      maintenanceNotes: formData.maintenanceNotes.trim(),
      nextMaintenanceDate: formData.nextMaintenanceDate || undefined
    };

    onAddItem(newItem);

    // Reset form
    setFormData({
      name: '',
      category: 'Electronics',
      purchaseDate: new Date().toISOString().split('T')[0],
      price: '',
      warrantyMonths: '12',
      location: 'Living Room',
      condition: 'Excellent',
      maintenanceNotes: '',
      nextMaintenanceDate: ''
    });
  };

  return (
    <form className="add-item-form" onSubmit={handleSubmit}>
      <h2>Add New Item</h2>
      
      {/* Grid layout for organized form fields */}
      <div className="form-grid">
        {/* Item Name - Full width */}
        <div className="form-group full-width">
          <label htmlFor="name">Item Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g., Samsung Refrigerator"
            required
          />
        </div>

        {/* Category */}
        <div className="form-group">
          <label htmlFor="category">Category *</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="Appliance">Appliance</option>
            <option value="Furniture">Furniture</option>
            <option value="Electronics">Electronics</option>
            <option value="Tools">Tools</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Location */}
        <div className="form-group">
          <label htmlFor="location">Location *</label>
          <select
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
          >
            <option value="Living Room">Living Room</option>
            <option value="Kitchen">Kitchen</option>
            <option value="Bedroom">Bedroom</option>
            <option value="Bathroom">Bathroom</option>
            <option value="Garage">Garage</option>
            <option value="Office">Office</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Purchase Date */}
        <div className="form-group">
          <label htmlFor="purchaseDate">Purchase Date *</label>
          <input
            type="date"
            id="purchaseDate"
            name="purchaseDate"
            value={formData.purchaseDate}
            onChange={handleChange}
            required
          />
        </div>

        {/* Price */}
        <div className="form-group">
          <label htmlFor="price">Price ($) *</label>
          <input
            type="number"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="0.00"
            step="0.01"
            min="0"
            required
          />
        </div>

        {/* Warranty Period */}
        <div className="form-group">
          <label htmlFor="warrantyMonths">Warranty (months) *</label>
          <input
            type="number"
            id="warrantyMonths"
            name="warrantyMonths"
            value={formData.warrantyMonths}
            onChange={handleChange}
            min="0"
            required
          />
        </div>

        {/* Condition */}
        <div className="form-group">
          <label htmlFor="condition">Condition *</label>
          <select
            id="condition"
            name="condition"
            value={formData.condition}
            onChange={handleChange}
            required
          >
            <option value="Excellent">Excellent</option>
            <option value="Good">Good</option>
            <option value="Fair">Fair</option>
            <option value="Needs Repair">Needs Repair</option>
          </select>
        </div>

        {/* Next Maintenance Date */}
        <div className="form-group">
          <label htmlFor="nextMaintenanceDate">Next Maintenance Date</label>
          <input
            type="date"
            id="nextMaintenanceDate"
            name="nextMaintenanceDate"
            value={formData.nextMaintenanceDate}
            onChange={handleChange}
          />
        </div>

        {/* Maintenance Notes - Full width */}
        <div className="form-group full-width">
          <label htmlFor="maintenanceNotes">Maintenance Notes</label>
          <textarea
            id="maintenanceNotes"
            name="maintenanceNotes"
            value={formData.maintenanceNotes}
            onChange={handleChange}
            placeholder="e.g., Clean filters monthly, check batteries quarterly..."
            rows={3}
          />
        </div>
      </div>

      {/* Form Actions */}
      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          Add Item
        </button>
      </div>
    </form>
  );
};

export default AddItemForm;
