/**
 * =============================================================================
 * CUSTOM REACT HOOKS
 * =============================================================================
 * 
 * This file contains custom React hooks for managing application state and
 * side effects. Hooks encapsulate reusable stateful logic.
 * 
 * Hooks:
 * - useLocalStorage: Persists state to localStorage
 * - useInventory: Main inventory management hook
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  InventoryItem,
  FilterOptions,
  SortOption,
  InventoryStats,
  MaintenanceTask,
} from '../types';
import {
  filterItems,
  sortItems,
  calculateStats,
  generateId,
  calculateWarrantyExpiration,
} from '../utils';
import { sampleItems } from '../data/sampleData';

// =============================================================================
// useLocalStorage Hook
// =============================================================================

/**
 * Custom hook for persisting state to localStorage
 * Automatically syncs state with localStorage and handles serialization
 * 
 * @param key - localStorage key
 * @param initialValue - Default value if nothing in storage
 * @returns [storedValue, setValue] tuple similar to useState
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((val: T) => T)) => void] {
  // Get initial value from localStorage or use provided initial value
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Update localStorage when state changes
  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      try {
        const valueToStore = value instanceof Function ? value(storedValue) : value;
        setStoredValue(valueToStore);
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      } catch (error) {
        console.error(`Error setting localStorage key "${key}":`, error);
      }
    },
    [key, storedValue]
  );

  return [storedValue, setValue];
}

// =============================================================================
// useInventory Hook
// =============================================================================

/**
 * Main inventory management hook
 * Provides all CRUD operations and filtering/sorting capabilities
 * 
 * Features:
 * - Add, update, and delete items
 * - Filter by multiple criteria
 * - Sort by various fields
 * - Calculate statistics
 * - Persist to localStorage
 */
export function useInventory() {
  // Main inventory state with localStorage persistence
  const [items, setItems] = useLocalStorage<InventoryItem[]>(
    'home-inventory-items',
    sampleItems
  );

  // Filter state
  const [filters, setFilters] = useState<FilterOptions>({
    searchQuery: '',
    categories: [],
    rooms: [],
    conditions: [],
    warrantyStatus: 'all',
  });

  // Sort state
  const [sortBy, setSortBy] = useState<SortOption>('name-asc');

  // ==========================================================================
  // CRUD Operations
  // ==========================================================================

  /**
   * Adds a new item to the inventory
   * Automatically generates ID and timestamps
   */
  const addItem = useCallback(
    (
      itemData: Omit<InventoryItem, 'id' | 'warrantyExpirationDate' | 'createdAt' | 'updatedAt' | 'maintenanceTasks'>
    ) => {
      const now = new Date();
      const newItem: InventoryItem = {
        ...itemData,
        id: generateId(),
        warrantyExpirationDate: calculateWarrantyExpiration(
          itemData.purchaseDate,
          itemData.warrantyPeriodMonths
        ),
        maintenanceTasks: [],
        createdAt: now,
        updatedAt: now,
      };

      setItems((prevItems) => [...prevItems, newItem]);
      return newItem;
    },
    [setItems]
  );

  /**
   * Updates an existing item in the inventory
   * Recalculates warranty expiration if purchase date or period changes
   */
  const updateItem = useCallback(
    (id: string, updates: Partial<InventoryItem>) => {
      setItems((prevItems) =>
        prevItems.map((item) => {
          if (item.id !== id) return item;

          const updatedItem = {
            ...item,
            ...updates,
            updatedAt: new Date(),
          };

          // Recalculate warranty expiration if relevant fields changed
          if (updates.purchaseDate || updates.warrantyPeriodMonths) {
            updatedItem.warrantyExpirationDate = calculateWarrantyExpiration(
              updatedItem.purchaseDate,
              updatedItem.warrantyPeriodMonths
            );
          }

          return updatedItem;
        })
      );
    },
    [setItems]
  );

  /**
   * Deletes an item from the inventory
   */
  const deleteItem = useCallback(
    (id: string) => {
      setItems((prevItems) => prevItems.filter((item) => item.id !== id));
    },
    [setItems]
  );

  // ==========================================================================
  // Maintenance Task Operations
  // ==========================================================================

  /**
   * Adds a maintenance task to an item
   */
  const addMaintenanceTask = useCallback(
    (itemId: string, taskData: Omit<MaintenanceTask, 'id' | 'itemId'>) => {
      const newTask: MaintenanceTask = {
        ...taskData,
        id: generateId(),
        itemId,
      };

      setItems((prevItems) =>
        prevItems.map((item) => {
          if (item.id !== itemId) return item;
          return {
            ...item,
            maintenanceTasks: [...item.maintenanceTasks, newTask],
            updatedAt: new Date(),
          };
        })
      );

      return newTask;
    },
    [setItems]
  );

  /**
   * Updates a maintenance task
   */
  const updateMaintenanceTask = useCallback(
    (itemId: string, taskId: string, updates: Partial<MaintenanceTask>) => {
      setItems((prevItems) =>
        prevItems.map((item) => {
          if (item.id !== itemId) return item;
          return {
            ...item,
            maintenanceTasks: item.maintenanceTasks.map((task) =>
              task.id === taskId ? { ...task, ...updates } : task
            ),
            updatedAt: new Date(),
          };
        })
      );
    },
    [setItems]
  );

  /**
   * Marks a maintenance task as complete
   */
  const completeMaintenanceTask = useCallback(
    (itemId: string, taskId: string) => {
      setItems((prevItems) =>
        prevItems.map((item) => {
          if (item.id !== itemId) return item;
          return {
            ...item,
            maintenanceTasks: item.maintenanceTasks.map((task) =>
              task.id === taskId
                ? { ...task, isCompleted: true, lastPerformed: new Date() }
                : task
            ),
            updatedAt: new Date(),
          };
        })
      );
    },
    [setItems]
  );

  /**
   * Deletes a maintenance task
   */
  const deleteMaintenanceTask = useCallback(
    (itemId: string, taskId: string) => {
      setItems((prevItems) =>
        prevItems.map((item) => {
          if (item.id !== itemId) return item;
          return {
            ...item,
            maintenanceTasks: item.maintenanceTasks.filter(
              (task) => task.id !== taskId
            ),
            updatedAt: new Date(),
          };
        })
      );
    },
    [setItems]
  );

  // ==========================================================================
  // Computed Values (Memoized)
  // ==========================================================================

  /**
   * Filtered and sorted items based on current filter/sort state
   */
  const filteredItems = useMemo(() => {
    const filtered = filterItems(items, filters);
    return sortItems(filtered, sortBy);
  }, [items, filters, sortBy]);

  /**
   * Statistics calculated from all items
   */
  const stats: InventoryStats = useMemo(() => calculateStats(items), [items]);

  /**
   * Gets a single item by ID
   */
  const getItemById = useCallback(
    (id: string): InventoryItem | undefined => {
      return items.find((item) => item.id === id);
    },
    [items]
  );

  // ==========================================================================
  // Filter & Sort Helpers
  // ==========================================================================

  /**
   * Updates search query in filters
   */
  const setSearchQuery = useCallback((query: string) => {
    setFilters((prev) => ({ ...prev, searchQuery: query }));
  }, []);

  /**
   * Resets all filters to default values
   */
  const resetFilters = useCallback(() => {
    setFilters({
      searchQuery: '',
      categories: [],
      rooms: [],
      conditions: [],
      warrantyStatus: 'all',
    });
  }, []);

  return {
    // Data
    items,
    filteredItems,
    stats,
    
    // Item CRUD
    addItem,
    updateItem,
    deleteItem,
    getItemById,
    
    // Maintenance tasks
    addMaintenanceTask,
    updateMaintenanceTask,
    completeMaintenanceTask,
    deleteMaintenanceTask,
    
    // Filtering & Sorting
    filters,
    setFilters,
    setSearchQuery,
    resetFilters,
    sortBy,
    setSortBy,
  };
}
