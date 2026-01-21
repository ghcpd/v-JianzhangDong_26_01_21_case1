/**
 * Main Application Component
 * 
 * This is the root component that manages the entire application state and orchestrates
 * all child components. It handles:
 * - Item CRUD operations (Create, Read, Update, Delete)
 * - Filter and search state
 * - Modal state for editing items
 * - Local storage persistence
 * 
 * Architecture Notes:
 * - Uses React hooks for state management (useState, useEffect)
 * - Data persists to localStorage for demonstration purposes
 * - In production, this would integrate with a backend API
 */

import React, { useState, useEffect } from 'react';
import { InventoryItem, FilterCriteria } from './types';
import AddItemForm from './components/AddItemForm';
import ItemList from './components/ItemList';
import FilterBar from './components/FilterBar';
import MaintenanceOverview from './components/MaintenanceOverview';
import EditItemModal from './components/EditItemModal';
import './styles/App.css';

const App: React.FC = () => {
  // State Management
  // ================
  
  // Main inventory data - array of all items
  const [items, setItems] = useState<InventoryItem[]>([]);
  
  // Filter and search criteria
  const [filters, setFilters] = useState<FilterCriteria>({
    searchTerm: '',
    category: 'All',
    location: 'All',
    sortBy: 'purchaseDate'
  });
  
  // Modal state for editing items
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  
  // Show/hide add item form
  const [showAddForm, setShowAddForm] = useState(false);

  // Data Persistence
  // ================
  
  // Load items from localStorage on mount
  useEffect(() => {
    const savedItems = localStorage.getItem('inventoryItems');
    if (savedItems) {
      try {
        setItems(JSON.parse(savedItems));
      } catch (error) {
        console.error('Error loading saved items:', error);
      }
    } else {
      // Load sample data if no saved data exists
      loadSampleData();
    }
  }, []);

  // Save items to localStorage whenever they change
  useEffect(() => {
    if (items.length > 0) {
      localStorage.setItem('inventoryItems', JSON.stringify(items));
    }
  }, [items]);

  // CRUD Operations
  // ===============

  /**
   * Feature 1: Add an Item
   * Adds a new item to the inventory with a unique ID
   */
  const handleAddItem = (newItem: Omit<InventoryItem, 'id'>) => {
    const itemWithId: InventoryItem = {
      ...newItem,
      id: Date.now().toString() // Simple ID generation
    };
    setItems(prev => [itemWithId, ...prev]); // Add to beginning of array
    setShowAddForm(false);
  };

  /**
   * Feature 2: Edit Item & Maintenance Info
   * Opens the edit modal for a specific item
   */
  const handleEditItem = (item: InventoryItem) => {
    setEditingItem(item);
    setShowEditModal(true);
  };

  /**
   * Saves the edited item back to the inventory
   */
  const handleSaveEdit = (updatedItem: InventoryItem) => {
    setItems(prev => 
      prev.map(item => item.id === updatedItem.id ? updatedItem : item)
    );
    setShowEditModal(false);
    setEditingItem(null);
  };

  /**
   * Feature 3: Remove an Item
   * Deletes an item after confirmation
   */
  const handleDeleteItem = (id: string) => {
    const item = items.find(i => i.id === id);
    if (item && window.confirm(`Are you sure you want to delete "${item.name}"?`)) {
      setItems(prev => prev.filter(item => item.id !== id));
    }
  };

  /**
   * Feature 4: Item List & Filters
   * Applies search, category, location filters and sorting
   */
  const getFilteredItems = (): InventoryItem[] => {
    let filtered = [...items];

    // Apply search filter (searches name and maintenance notes)
    if (filters.searchTerm) {
      const searchLower = filters.searchTerm.toLowerCase();
      filtered = filtered.filter(item => 
        item.name.toLowerCase().includes(searchLower) ||
        item.maintenanceNotes.toLowerCase().includes(searchLower)
      );
    }

    // Apply category filter
    if (filters.category !== 'All') {
      filtered = filtered.filter(item => item.category === filters.category);
    }

    // Apply location filter
    if (filters.location !== 'All') {
      filtered = filtered.filter(item => item.location === filters.location);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'purchaseDate':
          return new Date(b.purchaseDate).getTime() - new Date(a.purchaseDate).getTime();
        case 'warrantyExpiration':
          const aExpiry = getWarrantyExpirationDate(a);
          const bExpiry = getWarrantyExpirationDate(b);
          return aExpiry.getTime() - bExpiry.getTime();
        case 'category':
          return a.category.localeCompare(b.category);
        case 'location':
          return a.location.localeCompare(b.location);
        default:
          return 0;
      }
    });

    return filtered;
  };

  // Utility Functions
  // =================

  /**
   * Calculates warranty expiration date
   */
  const getWarrantyExpirationDate = (item: InventoryItem): Date => {
    const purchaseDate = new Date(item.purchaseDate);
    const expirationDate = new Date(purchaseDate);
    expirationDate.setMonth(expirationDate.getMonth() + item.warrantyMonths);
    return expirationDate;
  };

  /**
   * Load sample data for demonstration
   */
  const loadSampleData = () => {
    const sampleItems: InventoryItem[] = [
      {
        id: '1',
        name: 'Samsung Refrigerator',
        category: 'Appliance',
        purchaseDate: '2023-03-15',
        price: 1299.99,
        warrantyMonths: 24,
        location: 'Kitchen',
        condition: 'Excellent',
        maintenanceNotes: 'Clean coils every 6 months. Last cleaned: Dec 2025',
        nextMaintenanceDate: '2026-06-15'
      },
      {
        id: '2',
        name: 'LG 55" OLED TV',
        category: 'Electronics',
        purchaseDate: '2024-11-20',
        price: 1499.00,
        warrantyMonths: 12,
        location: 'Living Room',
        condition: 'Excellent',
        maintenanceNotes: 'Run pixel refresher monthly',
        nextMaintenanceDate: '2026-02-20'
      },
      {
        id: '3',
        name: 'Leather Sofa',
        category: 'Furniture',
        purchaseDate: '2022-06-10',
        price: 2100.00,
        warrantyMonths: 60,
        location: 'Living Room',
        condition: 'Good',
        maintenanceNotes: 'Apply leather conditioner quarterly. Last applied: Jan 2026',
        nextMaintenanceDate: '2026-04-10'
      },
      {
        id: '4',
        name: 'DeWalt Drill Set',
        category: 'Tools',
        purchaseDate: '2025-01-05',
        price: 249.99,
        warrantyMonths: 36,
        location: 'Garage',
        condition: 'Excellent',
        maintenanceNotes: 'Check battery health, clean after dusty projects',
        nextMaintenanceDate: '2026-07-05'
      },
      {
        id: '5',
        name: 'Dyson Vacuum Cleaner',
        category: 'Appliance',
        purchaseDate: '2023-09-01',
        price: 599.00,
        warrantyMonths: 24,
        location: 'Other',
        condition: 'Good',
        maintenanceNotes: 'Clean filter monthly, replace annually. Last filter change: Sep 2025',
        nextMaintenanceDate: '2026-02-01'
      }
    ];
    setItems(sampleItems);
  };

  // Render
  // ======

  const filteredItems = getFilteredItems();

  return (
    <div className="app">
      {/* Header Section */}
      <header className="app-header">
        <div className="header-content">
          <h1>🏠 Home Inventory Tracker</h1>
          <p className="subtitle">Manage your household items, warranties, and maintenance schedules</p>
        </div>
      </header>

      {/* Main Content */}
      <div className="app-container">
        {/* Feature 5: Maintenance & Warranty Overview */}
        <MaintenanceOverview items={items} />

        {/* Controls Section */}
        <div className="controls-section">
          <button 
            className="btn btn-primary"
            onClick={() => setShowAddForm(!showAddForm)}
          >
            {showAddForm ? '✕ Cancel' : '+ Add New Item'}
          </button>
        </div>

        {/* Feature 1: Add Item Form */}
        {showAddForm && (
          <div className="form-container">
            <AddItemForm onAddItem={handleAddItem} />
          </div>
        )}

        {/* Feature 4: Filter Bar */}
        <FilterBar 
          filters={filters}
          onFilterChange={setFilters}
        />

        {/* Feature 4: Item List */}
        <div className="results-summary">
          <p>Showing {filteredItems.length} of {items.length} items</p>
        </div>

        <ItemList 
          items={filteredItems}
          onEdit={handleEditItem}
          onDelete={handleDeleteItem}
        />

        {filteredItems.length === 0 && items.length > 0 && (
          <div className="empty-state">
            <p>No items match your current filters.</p>
            <button className="btn btn-secondary" onClick={() => setFilters({
              searchTerm: '',
              category: 'All',
              location: 'All',
              sortBy: 'purchaseDate'
            })}>
              Clear Filters
            </button>
          </div>
        )}

        {items.length === 0 && (
          <div className="empty-state">
            <h3>No items yet</h3>
            <p>Start by adding your first household item to track.</p>
          </div>
        )}
      </div>

      {/* Feature 2: Edit Item Modal */}
      {showEditModal && editingItem && (
        <EditItemModal
          item={editingItem}
          onSave={handleSaveEdit}
          onClose={() => {
            setShowEditModal(false);
            setEditingItem(null);
          }}
        />
      )}
    </div>
  );
};

export default App;
