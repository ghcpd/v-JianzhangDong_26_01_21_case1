/**
 * =============================================================================
 * COMPONENTS INDEX
 * =============================================================================
 * 
 * Barrel file for exporting all components.
 * Provides clean import paths for consumers.
 */

export { default as Header } from './Header';
export { default as Dashboard } from './Dashboard';
export { default as FilterBar } from './FilterBar';
export { default as ItemList } from './ItemList';
export { default as ItemCard } from './ItemCard';
export { default as ItemForm } from './ItemForm';
export { default as Modal } from './Modal';
export { default as DeleteConfirmation } from './DeleteConfirmation';
export { default as MaintenancePanel } from './MaintenancePanel';

// Re-export form data type for convenience
export type { ItemFormData } from './ItemForm';
