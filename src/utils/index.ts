/**
 * =============================================================================
 * UTILITY FUNCTIONS
 * =============================================================================
 * 
 * This file contains pure utility functions used throughout the application.
 * All functions are stateless and have no side effects.
 * 
 * Categories:
 * - Date Utilities: Date formatting and calculations
 * - Warranty Utilities: Warranty status and expiration logic
 * - Statistics Utilities: Data aggregation for dashboard
 * - Filter & Sort Utilities: List manipulation helpers
 */

import {
  InventoryItem,
  InventoryStats,
  ItemCategory,
  ItemCondition,
  Room,
  FilterOptions,
  SortOption,
  ChartDataPoint,
} from '../types';

// =============================================================================
// DATE UTILITIES
// =============================================================================

/**
 * Formats a Date object to a human-readable string
 * @param date - The date to format
 * @returns Formatted date string (e.g., "Jan 15, 2025")
 */
export const formatDate = (date: Date): string => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

/**
 * Formats a Date object to an ISO date string for input fields
 * @param date - The date to format
 * @returns ISO date string (e.g., "2025-01-15")
 */
export const formatDateForInput = (date: Date): string => {
  return new Date(date).toISOString().split('T')[0];
};

/**
 * Calculates the number of days between two dates
 * @param date1 - Start date
 * @param date2 - End date
 * @returns Number of days between dates (can be negative if date1 > date2)
 */
export const daysBetween = (date1: Date, date2: Date): number => {
  const oneDay = 24 * 60 * 60 * 1000;
  return Math.round((new Date(date2).getTime() - new Date(date1).getTime()) / oneDay);
};

/**
 * Adds months to a date
 * @param date - Base date
 * @param months - Number of months to add
 * @returns New date with months added
 */
export const addMonths = (date: Date, months: number): Date => {
  const result = new Date(date);
  result.setMonth(result.getMonth() + months);
  return result;
};

// =============================================================================
// WARRANTY UTILITIES
// =============================================================================

/**
 * Calculates warranty expiration date from purchase date and warranty period
 * @param purchaseDate - Date of purchase
 * @param warrantyMonths - Warranty period in months
 * @returns Warranty expiration date
 */
export const calculateWarrantyExpiration = (
  purchaseDate: Date,
  warrantyMonths: number
): Date => {
  return addMonths(new Date(purchaseDate), warrantyMonths);
};

/**
 * Determines if a warranty is still active
 * @param expirationDate - Warranty expiration date
 * @returns true if warranty is still active
 */
export const isWarrantyActive = (expirationDate: Date): boolean => {
  return new Date(expirationDate) > new Date();
};

/**
 * Determines if a warranty is expiring soon (within 30 days)
 * @param expirationDate - Warranty expiration date
 * @returns true if warranty expires within 30 days
 */
export const isWarrantyExpiringSoon = (expirationDate: Date): boolean => {
  const daysUntilExpiration = daysBetween(new Date(), new Date(expirationDate));
  return daysUntilExpiration > 0 && daysUntilExpiration <= 30;
};

/**
 * Gets a human-readable warranty status
 * @param expirationDate - Warranty expiration date
 * @returns Status string with remaining time or expired status
 */
export const getWarrantyStatus = (expirationDate: Date): string => {
  const daysRemaining = daysBetween(new Date(), new Date(expirationDate));
  
  if (daysRemaining < 0) {
    return `Expired ${Math.abs(daysRemaining)} days ago`;
  } else if (daysRemaining === 0) {
    return 'Expires today';
  } else if (daysRemaining <= 30) {
    return `Expires in ${daysRemaining} days`;
  } else if (daysRemaining <= 365) {
    const months = Math.floor(daysRemaining / 30);
    return `Expires in ${months} month${months > 1 ? 's' : ''}`;
  } else {
    const years = Math.floor(daysRemaining / 365);
    return `Expires in ${years} year${years > 1 ? 's' : ''}`;
  }
};

/**
 * Gets the appropriate CSS class for warranty status indicator
 * @param expirationDate - Warranty expiration date
 * @returns CSS class name for styling
 */
export const getWarrantyStatusClass = (expirationDate: Date): string => {
  const daysRemaining = daysBetween(new Date(), new Date(expirationDate));
  
  if (daysRemaining < 0) return 'status-expired';
  if (daysRemaining <= 30) return 'status-warning';
  return 'status-active';
};

// =============================================================================
// MAINTENANCE UTILITIES
// =============================================================================

/**
 * Checks if a maintenance task is due soon (within 7 days)
 * @param nextDue - Next due date for maintenance
 * @returns true if maintenance is due within 7 days
 */
export const isMaintenanceDueSoon = (nextDue: Date): boolean => {
  const daysUntilDue = daysBetween(new Date(), new Date(nextDue));
  return daysUntilDue >= 0 && daysUntilDue <= 7;
};

/**
 * Checks if a maintenance task is overdue
 * @param nextDue - Next due date for maintenance
 * @returns true if maintenance is overdue
 */
export const isMaintenanceOverdue = (nextDue: Date): boolean => {
  return daysBetween(new Date(), new Date(nextDue)) < 0;
};

// =============================================================================
// STATISTICS UTILITIES
// =============================================================================

/**
 * Calculates comprehensive statistics from the inventory
 * @param items - Array of inventory items
 * @returns InventoryStats object with all calculated statistics
 */
export const calculateStats = (items: InventoryItem[]): InventoryStats => {
  const now = new Date();
  
  // Initialize category and room counts
  const itemsByCategory = Object.values(ItemCategory).reduce(
    (acc, cat) => ({ ...acc, [cat]: 0 }),
    {} as Record<ItemCategory, number>
  );
  
  const itemsByRoom = Object.values(Room).reduce(
    (acc, room) => ({ ...acc, [room]: 0 }),
    {} as Record<Room, number>
  );
  
  const itemsByCondition = Object.values(ItemCondition).reduce(
    (acc, cond) => ({ ...acc, [cond]: 0 }),
    {} as Record<ItemCondition, number>
  );

  let totalValue = 0;
  let expiringWarranties = 0;
  let expiredWarranties = 0;
  let upcomingMaintenance = 0;
  let overdueMaintenance = 0;

  items.forEach((item) => {
    // Accumulate totals
    totalValue += item.price;
    
    // Count by category, room, and condition
    itemsByCategory[item.category]++;
    itemsByRoom[item.room]++;
    itemsByCondition[item.condition]++;
    
    // Check warranty status
    const daysUntilWarrantyExpires = daysBetween(now, new Date(item.warrantyExpirationDate));
    if (daysUntilWarrantyExpires < 0) {
      expiredWarranties++;
    } else if (daysUntilWarrantyExpires <= 30) {
      expiringWarranties++;
    }
    
    // Check maintenance tasks
    item.maintenanceTasks.forEach((task) => {
      if (!task.isCompleted) {
        const daysUntilDue = daysBetween(now, new Date(task.nextDue));
        if (daysUntilDue < 0) {
          overdueMaintenance++;
        } else if (daysUntilDue <= 7) {
          upcomingMaintenance++;
        }
      }
    });
  });

  return {
    totalItems: items.length,
    totalValue,
    expiringWarranties,
    expiredWarranties,
    upcomingMaintenance,
    overdueMaintenance,
    itemsByCategory,
    itemsByRoom,
    itemsByCondition,
  };
};

/**
 * Converts category counts to chart data format
 * @param itemsByCategory - Record of category counts
 * @returns Array of chart data points
 */
export const getCategoryChartData = (
  itemsByCategory: Record<ItemCategory, number>
): ChartDataPoint[] => {
  const colors: Record<ItemCategory, string> = {
    [ItemCategory.APPLIANCE]: '#4a6fa5',
    [ItemCategory.FURNITURE]: '#6b8e23',
    [ItemCategory.ELECTRONICS]: '#9370db',
    [ItemCategory.KITCHEN]: '#ff7f50',
    [ItemCategory.BATHROOM]: '#20b2aa',
    [ItemCategory.OUTDOOR]: '#32cd32',
    [ItemCategory.TOOLS]: '#708090',
    [ItemCategory.OTHER]: '#a9a9a9',
  };

  return Object.entries(itemsByCategory)
    .filter(([_, count]) => count > 0)
    .map(([category, count]) => ({
      name: category,
      value: count,
      color: colors[category as ItemCategory],
    }));
};

// =============================================================================
// FILTER & SORT UTILITIES
// =============================================================================

/**
 * Filters inventory items based on filter options
 * @param items - Array of inventory items
 * @param filters - Filter criteria
 * @returns Filtered array of items
 */
export const filterItems = (
  items: InventoryItem[],
  filters: FilterOptions
): InventoryItem[] => {
  return items.filter((item) => {
    // Search query filter (searches name, brand, model, notes)
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      const searchableText = [
        item.name,
        item.brand || '',
        item.model || '',
        item.maintenanceNotes,
      ]
        .join(' ')
        .toLowerCase();
      
      if (!searchableText.includes(query)) {
        return false;
      }
    }

    // Category filter
    if (filters.categories.length > 0 && !filters.categories.includes(item.category)) {
      return false;
    }

    // Room filter
    if (filters.rooms.length > 0 && !filters.rooms.includes(item.room)) {
      return false;
    }

    // Condition filter
    if (filters.conditions.length > 0 && !filters.conditions.includes(item.condition)) {
      return false;
    }

    // Warranty status filter
    if (filters.warrantyStatus !== 'all') {
      const daysRemaining = daysBetween(new Date(), new Date(item.warrantyExpirationDate));
      
      switch (filters.warrantyStatus) {
        case 'active':
          if (daysRemaining < 0) return false;
          break;
        case 'expiring-soon':
          if (daysRemaining < 0 || daysRemaining > 30) return false;
          break;
        case 'expired':
          if (daysRemaining >= 0) return false;
          break;
      }
    }

    return true;
  });
};

/**
 * Sorts inventory items based on sort option
 * @param items - Array of inventory items
 * @param sortBy - Sort option
 * @returns Sorted array of items
 */
export const sortItems = (
  items: InventoryItem[],
  sortBy: SortOption
): InventoryItem[] => {
  const sorted = [...items];

  switch (sortBy) {
    case 'name-asc':
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case 'name-desc':
      return sorted.sort((a, b) => b.name.localeCompare(a.name));
    case 'category':
      return sorted.sort((a, b) => a.category.localeCompare(b.category));
    case 'room':
      return sorted.sort((a, b) => a.room.localeCompare(b.room));
    case 'warranty-expiring':
      return sorted.sort(
        (a, b) =>
          new Date(a.warrantyExpirationDate).getTime() -
          new Date(b.warrantyExpirationDate).getTime()
      );
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price);
    case 'condition':
      const conditionOrder = [
        ItemCondition.NEEDS_REPAIR,
        ItemCondition.POOR,
        ItemCondition.FAIR,
        ItemCondition.GOOD,
        ItemCondition.EXCELLENT,
      ];
      return sorted.sort(
        (a, b) => conditionOrder.indexOf(a.condition) - conditionOrder.indexOf(b.condition)
      );
    case 'purchase-date':
      return sorted.sort(
        (a, b) =>
          new Date(b.purchaseDate).getTime() - new Date(a.purchaseDate).getTime()
      );
    default:
      return sorted;
  }
};

/**
 * Formats a number as currency (USD)
 * @param value - Number to format
 * @returns Formatted currency string
 */
export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
};

/**
 * Generates a unique ID for new items
 * Simple implementation using timestamp + random
 * In production, consider using UUID library
 */
export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};
