/**
 * =============================================================================
 * TYPES & INTERFACES
 * =============================================================================
 * 
 * This file defines all TypeScript types and interfaces used throughout the
 * Home Inventory Tracker application. Centralizing types ensures consistency
 * and makes maintenance easier.
 * 
 * Organization:
 * - Enums: Predefined categories and status values
 * - Interfaces: Core data structures for items and maintenance
 * - Types: Utility types for filtering and sorting
 */

/**
 * ItemCategory - Predefined categories for household items
 * Using an enum ensures type safety and provides autocomplete in the IDE
 */
export enum ItemCategory {
  APPLIANCE = 'Appliance',
  FURNITURE = 'Furniture',
  ELECTRONICS = 'Electronics',
  KITCHEN = 'Kitchen',
  BATHROOM = 'Bathroom',
  OUTDOOR = 'Outdoor',
  TOOLS = 'Tools',
  OTHER = 'Other',
}

/**
 * Room - Predefined locations within the home
 * Helps organize items by their physical location
 */
export enum Room {
  LIVING_ROOM = 'Living Room',
  BEDROOM = 'Bedroom',
  KITCHEN = 'Kitchen',
  BATHROOM = 'Bathroom',
  GARAGE = 'Garage',
  OFFICE = 'Office',
  BASEMENT = 'Basement',
  OUTDOOR = 'Outdoor',
  OTHER = 'Other',
}

/**
 * ItemCondition - Status of an item's current condition
 * Used for tracking wear and determining maintenance needs
 */
export enum ItemCondition {
  EXCELLENT = 'Excellent',
  GOOD = 'Good',
  FAIR = 'Fair',
  POOR = 'Poor',
  NEEDS_REPAIR = 'Needs Repair',
}

/**
 * MaintenanceFrequency - How often maintenance should be performed
 */
export enum MaintenanceFrequency {
  WEEKLY = 'Weekly',
  MONTHLY = 'Monthly',
  QUARTERLY = 'Quarterly',
  BIANNUAL = 'Biannual',
  ANNUAL = 'Annual',
  AS_NEEDED = 'As Needed',
}

/**
 * MaintenanceTask - Represents a scheduled or completed maintenance task
 */
export interface MaintenanceTask {
  id: string;
  itemId: string;
  description: string;
  frequency: MaintenanceFrequency;
  lastPerformed: Date | null;
  nextDue: Date;
  isCompleted: boolean;
  notes: string;
}

/**
 * InventoryItem - Core data structure for a household item
 * Contains all information about a single inventory item including
 * purchase details, warranty info, and maintenance history
 */
export interface InventoryItem {
  id: string;                         // Unique identifier (UUID)
  name: string;                       // Item name/description
  category: ItemCategory;             // Type of item
  room: Room;                         // Location in home
  purchaseDate: Date;                 // When the item was purchased
  price: number;                      // Purchase price
  warrantyPeriodMonths: number;       // Warranty duration in months
  warrantyExpirationDate: Date;       // Calculated expiration date
  condition: ItemCondition;           // Current condition
  maintenanceNotes: string;           // General maintenance notes
  maintenanceTasks: MaintenanceTask[];// Scheduled maintenance tasks
  imageUrl?: string;                  // Optional image URL
  serialNumber?: string;              // Optional serial number
  brand?: string;                     // Optional brand name
  model?: string;                     // Optional model number
  createdAt: Date;                    // When item was added to inventory
  updatedAt: Date;                    // Last update timestamp
}

/**
 * SortOption - Available sorting options for the item list
 */
export type SortOption = 
  | 'name-asc' 
  | 'name-desc' 
  | 'category' 
  | 'room' 
  | 'warranty-expiring' 
  | 'price-asc' 
  | 'price-desc'
  | 'condition'
  | 'purchase-date';

/**
 * FilterOptions - Criteria for filtering the item list
 */
export interface FilterOptions {
  searchQuery: string;
  categories: ItemCategory[];
  rooms: Room[];
  conditions: ItemCondition[];
  warrantyStatus: 'all' | 'active' | 'expiring-soon' | 'expired';
}

/**
 * ViewMode - Toggle between list and card view layouts
 */
export type ViewMode = 'list' | 'card';

/**
 * ModalType - Types of modals used in the application
 */
export type ModalType = 'add' | 'edit' | 'delete' | 'maintenance' | null;

/**
 * InventoryStats - Summary statistics for the dashboard
 */
export interface InventoryStats {
  totalItems: number;
  totalValue: number;
  expiringWarranties: number;       // Warranties expiring within 30 days
  expiredWarranties: number;
  upcomingMaintenance: number;       // Maintenance due within 7 days
  overdueMaintenance: number;
  itemsByCategory: Record<ItemCategory, number>;
  itemsByRoom: Record<Room, number>;
  itemsByCondition: Record<ItemCondition, number>;
}

/**
 * ChartDataPoint - Data structure for chart visualization
 */
export interface ChartDataPoint {
  name: string;
  value: number;
  color?: string;
}
