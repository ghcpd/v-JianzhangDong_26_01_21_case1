/**
 * =============================================================================
 * MAIN APPLICATION COMPONENT
 * =============================================================================
 * 
 * Root component that orchestrates all application functionality.
 * Manages global state and modal visibility.
 * 
 * Architecture:
 * - Uses custom useInventory hook for data management
 * - Local state for UI concerns (modals, view mode)
 * - Composition of child components
 * 
 * Layout Structure:
 * - Fixed header at top
 * - Dashboard overview section
 * - Filter bar for search/sort
 * - Item list/grid as main content
 * - Modals overlay for forms
 * 
 * State Flow:
 * - useInventory hook provides data and actions
 * - Modal state controls which modal is visible
 * - Selected item tracks item being edited/deleted
 */

import React, { useState } from 'react';
import { InventoryItem, ViewMode, ModalType } from './types';
import { useInventory } from './hooks/useInventory';
import {
  Header,
  Dashboard,
  FilterBar,
  ItemList,
  ItemForm,
  Modal,
  DeleteConfirmation,
  MaintenancePanel,
  ItemFormData,
} from './components';
import './styles.css';

/**
 * App - Main application component
 */
const App: React.FC = () => {
  // =========================================================================
  // INVENTORY DATA & ACTIONS (Custom Hook)
  // =========================================================================
  const {
    items,
    filteredItems,
    stats,
    addItem,
    updateItem,
    deleteItem,
    addMaintenanceTask,
    completeMaintenanceTask,
    deleteMaintenanceTask,
    filters,
    setFilters,
    resetFilters,
    sortBy,
    setSortBy,
  } = useInventory();

  // =========================================================================
  // LOCAL UI STATE
  // =========================================================================
  
  /** Current view mode (list or card grid) */
  const [viewMode, setViewMode] = useState<ViewMode>('card');
  
  /** Active modal type */
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  
  /** Currently selected item for editing/deleting/maintenance */
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);

  // =========================================================================
  // MODAL HANDLERS
  // =========================================================================

  /**
   * Opens the Add Item modal
   */
  const handleAddItemClick = () => {
    setSelectedItem(null);
    setActiveModal('add');
  };

  /**
   * Opens the Edit Item modal with selected item
   */
  const handleEditItem = (item: InventoryItem) => {
    setSelectedItem(item);
    setActiveModal('edit');
  };

  /**
   * Opens the Delete Confirmation modal
   */
  const handleDeleteItem = (item: InventoryItem) => {
    setSelectedItem(item);
    setActiveModal('delete');
  };

  /**
   * Opens the Maintenance Panel modal
   */
  const handleViewMaintenance = (item: InventoryItem) => {
    setSelectedItem(item);
    setActiveModal('maintenance');
  };

  /**
   * Closes any open modal
   */
  const handleCloseModal = () => {
    setActiveModal(null);
    setSelectedItem(null);
  };

  // =========================================================================
  // FORM SUBMISSION HANDLERS
  // =========================================================================

  /**
   * Handles adding a new item
   */
  const handleAddItemSubmit = (data: ItemFormData) => {
    addItem(data);
    handleCloseModal();
  };

  /**
   * Handles updating an existing item
   */
  const handleEditItemSubmit = (data: ItemFormData) => {
    if (selectedItem) {
      updateItem(selectedItem.id, data);
      handleCloseModal();
    }
  };

  /**
   * Handles confirming item deletion
   */
  const handleConfirmDelete = () => {
    if (selectedItem) {
      deleteItem(selectedItem.id);
      handleCloseModal();
    }
  };

  // =========================================================================
  // RENDER
  // =========================================================================

  return (
    <div className="app">
      {/* ================================================================== */}
      {/* HEADER */}
      {/* Fixed header with branding and add button */}
      {/* ================================================================== */}
      <Header onAddItem={handleAddItemClick} />

      {/* ================================================================== */}
      {/* MAIN CONTENT */}
      {/* ================================================================== */}
      <main className="main-content">
        {/* Dashboard Overview - Stats and charts */}
        <Dashboard stats={stats} />

        {/* Inventory Section */}
        <section className="inventory-section">
          <h2 className="section-title">Inventory Items</h2>

          {/* Filter Bar - Search, filters, and sort */}
          <FilterBar
            filters={filters}
            setFilters={setFilters}
            sortBy={sortBy}
            setSortBy={setSortBy}
            viewMode={viewMode}
            setViewMode={setViewMode}
            onResetFilters={resetFilters}
            filteredCount={filteredItems.length}
            totalCount={items.length}
          />

          {/* Item List/Grid */}
          <ItemList
            items={filteredItems}
            viewMode={viewMode}
            onEditItem={handleEditItem}
            onDeleteItem={handleDeleteItem}
            onViewMaintenance={handleViewMaintenance}
          />
        </section>
      </main>

      {/* ================================================================== */}
      {/* MODALS */}
      {/* ================================================================== */}

      {/* Add Item Modal */}
      <Modal
        isOpen={activeModal === 'add'}
        onClose={handleCloseModal}
        title="Add New Item"
        size="large"
      >
        <ItemForm
          onSubmit={handleAddItemSubmit}
          onCancel={handleCloseModal}
        />
      </Modal>

      {/* Edit Item Modal */}
      <Modal
        isOpen={activeModal === 'edit'}
        onClose={handleCloseModal}
        title="Edit Item"
        size="large"
      >
        <ItemForm
          item={selectedItem}
          onSubmit={handleEditItemSubmit}
          onCancel={handleCloseModal}
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={activeModal === 'delete'}
        onClose={handleCloseModal}
        title="Delete Item"
        size="small"
      >
        {selectedItem && (
          <DeleteConfirmation
            item={selectedItem}
            onConfirm={handleConfirmDelete}
            onCancel={handleCloseModal}
          />
        )}
      </Modal>

      {/* Maintenance Panel Modal */}
      <Modal
        isOpen={activeModal === 'maintenance'}
        onClose={handleCloseModal}
        title="Maintenance Tasks"
        size="medium"
      >
        {selectedItem && (
          <MaintenancePanel
            item={selectedItem}
            onAddTask={addMaintenanceTask}
            onCompleteTask={completeMaintenanceTask}
            onDeleteTask={deleteMaintenanceTask}
            onClose={handleCloseModal}
          />
        )}
      </Modal>

      {/* ================================================================== */}
      {/* FOOTER */}
      {/* ================================================================== */}
      <footer className="footer">
        <p>Home Inventory Tracker • Manage your household items with ease</p>
      </footer>
    </div>
  );
};

export default App;
