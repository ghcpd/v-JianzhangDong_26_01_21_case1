/**
 * EditItemModal Component
 * 
 * Feature 2: Edit Item & Maintenance Info
 * 
 * Modal dialog for editing existing item details.
 * Allows updating all item properties including maintenance information.
 * 
 * Design Notes:
 * - Overlay modal with backdrop to focus user attention
 * - Same form layout as AddItemForm for consistency
 * - Pre-populated with current item values
 * - Close on backdrop click or cancel button
 */

import React, { useState } from 'react';
import { InventoryItem, ItemCategory, RoomLocation, ConditionStatus } from '../types';

interface EditItemModalProps {
  item: InventoryItem;
  onSave: (item: InventoryItem) => void;
  onClose: () => void;
}

const EditItemModal: React.FC<EditItemModalProps> = ({ item, onSave, onClose }) => {
  // Initialize form with current item values
  const [formData, setFormData] = useState({
    name: item.name,
    category: item.category,
    purchaseDate: item.purchaseDate,
    price: item.price.toString(),
    warrantyMonths: item.warrantyMonths.toString(),
    location: item.location,
    condition: item.condition,
    maintenanceNotes: item.maintenanceNotes,
    nextMaintenanceDate: item.nextMaintenanceDate || ''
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

    // Create updated item
    const updatedItem: InventoryItem = {
      ...item, // Keep the ID
      name: formData.name.trim(),
      category: formData.category as ItemCategory,
      purchaseDate: formData.purchaseDate,
      price: parseFloat(formData.price),
      warrantyMonths: parseInt(formData.warrantyMonths),
      location: formData.location as RoomLocation,
      condition: formData.condition as ConditionStatus,
      maintenanceNotes: formData.maintenanceNotes.trim(),
      nextMaintenanceDate: formData.nextMaintenanceDate || undefined
    };

    onSave(updatedItem);
  };

  // Close modal when clicking backdrop
  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-content">
        <div className="modal-header">
          <h2>Edit Item</h2>
          <button className="close-button" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            {/* Item Name */}
            <div className="form-group full-width">
              <label htmlFor="edit-name">Item Name *</label>
              <input
                type="text"
                id="edit-name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            {/* Category */}
            <div className="form-group">
              <label htmlFor="edit-category">Category *</label>
              <select
                id="edit-category"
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
              <label htmlFor="edit-location">Location *</label>
              <select
                id="edit-location"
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
              <label htmlFor="edit-purchaseDate">Purchase Date *</label>
              <input
                type="date"
                id="edit-purchaseDate"
                name="purchaseDate"
                value={formData.purchaseDate}
                onChange={handleChange}
                required
              />
            </div>

            {/* Price */}
            <div className="form-group">
              <label htmlFor="edit-price">Price ($) *</label>
              <input
                type="number"
                id="edit-price"
                name="price"
                value={formData.price}
                onChange={handleChange}
                step="0.01"
                min="0"
                required
              />
            </div>

            {/* Warranty Period */}
            <div className="form-group">
              <label htmlFor="edit-warrantyMonths">Warranty (months) *</label>
              <input
                type="number"
                id="edit-warrantyMonths"
                name="warrantyMonths"
                value={formData.warrantyMonths}
                onChange={handleChange}
                min="0"
                required
              />
            </div>

            {/* Condition */}
            <div className="form-group">
              <label htmlFor="edit-condition">Condition *</label>
              <select
                id="edit-condition"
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
              <label htmlFor="edit-nextMaintenanceDate">Next Maintenance Date</label>
              <input
                type="date"
                id="edit-nextMaintenanceDate"
                name="nextMaintenanceDate"
                value={formData.nextMaintenanceDate}
                onChange={handleChange}
              />
            </div>

            {/* Maintenance Notes */}
            <div className="form-group full-width">
              <label htmlFor="edit-maintenanceNotes">Maintenance Notes</label>
              <textarea
                id="edit-maintenanceNotes"
                name="maintenanceNotes"
                value={formData.maintenanceNotes}
                onChange={handleChange}
                rows={4}
              />
            </div>
          </div>

          {/* Modal Actions */}
          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditItemModal;
