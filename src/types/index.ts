/**
 * Type Definitions for Home Inventory Tracker
 * 
 * This file contains all TypeScript interfaces and types used throughout the application.
 * Organized for clear data modeling and type safety.
 */

// Item categories available in the system
export type ItemCategory = 
  | 'Appliance' 
  | 'Furniture' 
  | 'Electronics' 
  | 'Tools' 
  | 'Other';

// Room locations for organizing items
export type RoomLocation = 
  | 'Living Room' 
  | 'Kitchen' 
  | 'Bedroom' 
  | 'Bathroom' 
  | 'Garage' 
  | 'Office' 
  | 'Other';

// Item condition status
export type ConditionStatus = 
  | 'Excellent' 
  | 'Good' 
  | 'Fair' 
  | 'Needs Repair';

// Main item interface representing a household item
export interface InventoryItem {
  id: string;                          // Unique identifier
  name: string;                        // Item name
  category: ItemCategory;              // Category classification
  purchaseDate: string;                // ISO date string
  price: number;                       // Purchase price
  warrantyMonths: number;              // Warranty duration in months
  location: RoomLocation;              // Physical location
  condition: ConditionStatus;          // Current condition
  maintenanceNotes: string;            // Maintenance history and notes
  nextMaintenanceDate?: string;        // Optional: next scheduled maintenance (ISO date)
}

// Filter criteria for item list
export interface FilterCriteria {
  searchTerm: string;                  // Keyword search
  category: ItemCategory | 'All';      // Category filter
  location: RoomLocation | 'All';      // Location filter
  sortBy: 'name' | 'purchaseDate' | 'warrantyExpiration' | 'category' | 'location';
}

// Statistics for overview dashboard
export interface OverviewStats {
  totalItems: number;                  // Total item count
  totalValue: number;                  // Sum of all item prices
  itemsUnderWarranty: number;          // Count of items with active warranty
  itemsNeedingMaintenance: number;     // Count of items with upcoming maintenance
  expiringWarranties: InventoryItem[]; // Items with warranty expiring soon (within 30 days)
  upcomingMaintenance: InventoryItem[]; // Items with maintenance due soon (within 14 days)
}
