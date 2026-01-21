/**
 * =============================================================================
 * DELETE CONFIRMATION COMPONENT
 * =============================================================================
 * 
 * Simple confirmation dialog for delete actions.
 * Shows item name and requires explicit confirmation.
 * 
 * Layout Logic:
 * - Centered text with warning icon
 * - Clear action buttons (Cancel / Delete)
 * - Danger styling on delete button
 */

import React from 'react';
import { InventoryItem } from '../types';

interface DeleteConfirmationProps {
  /** Item to be deleted */
  item: InventoryItem;
  /** Callback to confirm deletion */
  onConfirm: () => void;
  /** Callback to cancel */
  onCancel: () => void;
}

/**
 * DeleteConfirmation - Confirmation dialog for item deletion
 */
const DeleteConfirmation: React.FC<DeleteConfirmationProps> = ({
  item,
  onConfirm,
  onCancel,
}) => {
  return (
    <div className="delete-confirmation">
      {/* Warning icon */}
      <div className="delete-confirmation-icon">⚠️</div>

      {/* Confirmation message */}
      <p className="delete-confirmation-message">
        Are you sure you want to delete <strong>"{item.name}"</strong>?
      </p>
      <p className="delete-confirmation-subtext">
        This action cannot be undone. The item and all its maintenance tasks will be
        permanently removed from your inventory.
      </p>

      {/* Action buttons */}
      <div className="delete-confirmation-actions">
        <button className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button className="btn btn-danger" onClick={onConfirm}>
          Delete Item
        </button>
      </div>
    </div>
  );
};

export default DeleteConfirmation;
