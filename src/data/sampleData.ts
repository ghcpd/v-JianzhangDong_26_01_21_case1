/**
 * =============================================================================
 * SAMPLE DATA
 * =============================================================================
 * 
 * Initial sample data for the Home Inventory Tracker.
 * Provides realistic examples to demonstrate application functionality.
 * This data is used when localStorage is empty.
 */

import {
  InventoryItem,
  ItemCategory,
  ItemCondition,
  Room,
  MaintenanceFrequency,
} from '../types';
import { calculateWarrantyExpiration, addMonths } from '../utils';

/**
 * Helper to create dates relative to today for demo purposes
 */
const daysAgo = (days: number): Date => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date;
};

const daysFromNow = (days: number): Date => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date;
};

/**
 * Sample inventory items demonstrating various categories, conditions,
 * and warranty states for testing and demonstration purposes.
 */
export const sampleItems: InventoryItem[] = [
  // Refrigerator - Appliance, Good condition, Active warranty
  {
    id: 'item-001',
    name: 'Samsung French Door Refrigerator',
    category: ItemCategory.APPLIANCE,
    room: Room.KITCHEN,
    purchaseDate: daysAgo(365), // 1 year ago
    price: 1899.99,
    warrantyPeriodMonths: 24,
    warrantyExpirationDate: calculateWarrantyExpiration(daysAgo(365), 24),
    condition: ItemCondition.EXCELLENT,
    brand: 'Samsung',
    model: 'RF28R7551SR',
    serialNumber: 'SN-RF28-001234',
    maintenanceNotes: 'Replace water filter every 6 months. Clean coils annually.',
    maintenanceTasks: [
      {
        id: 'task-001',
        itemId: 'item-001',
        description: 'Replace water filter',
        frequency: MaintenanceFrequency.BIANNUAL,
        lastPerformed: daysAgo(180),
        nextDue: daysFromNow(5),
        isCompleted: false,
        notes: 'Use Samsung DA29-00020B filter',
      },
      {
        id: 'task-002',
        itemId: 'item-001',
        description: 'Clean condenser coils',
        frequency: MaintenanceFrequency.ANNUAL,
        lastPerformed: daysAgo(365),
        nextDue: daysFromNow(30),
        isCompleted: false,
        notes: 'Use coil brush and vacuum',
      },
    ],
    createdAt: daysAgo(365),
    updatedAt: daysAgo(30),
  },

  // Washing Machine - Appliance, Warranty expiring soon
  {
    id: 'item-002',
    name: 'LG Front Load Washer',
    category: ItemCategory.APPLIANCE,
    room: Room.BASEMENT,
    purchaseDate: daysAgo(330), // Almost 11 months ago
    price: 799.99,
    warrantyPeriodMonths: 12,
    warrantyExpirationDate: calculateWarrantyExpiration(daysAgo(330), 12),
    condition: ItemCondition.GOOD,
    brand: 'LG',
    model: 'WM4000HWA',
    serialNumber: 'SN-WM40-005678',
    maintenanceNotes: 'Run cleaning cycle monthly. Check hoses for wear.',
    maintenanceTasks: [
      {
        id: 'task-003',
        itemId: 'item-002',
        description: 'Run tub cleaning cycle',
        frequency: MaintenanceFrequency.MONTHLY,
        lastPerformed: daysAgo(35),
        nextDue: daysAgo(5), // Overdue!
        isCompleted: false,
        notes: 'Use affresh tablets or bleach',
      },
    ],
    createdAt: daysAgo(330),
    updatedAt: daysAgo(60),
  },

  // Sofa - Furniture, Good condition
  {
    id: 'item-003',
    name: 'Sectional Leather Sofa',
    category: ItemCategory.FURNITURE,
    room: Room.LIVING_ROOM,
    purchaseDate: daysAgo(540), // 1.5 years ago
    price: 2499.99,
    warrantyPeriodMonths: 60, // 5-year warranty
    warrantyExpirationDate: calculateWarrantyExpiration(daysAgo(540), 60),
    condition: ItemCondition.GOOD,
    brand: 'Ashley Furniture',
    model: 'Bladen Sectional',
    maintenanceNotes: 'Condition leather quarterly. Vacuum under cushions monthly.',
    maintenanceTasks: [
      {
        id: 'task-004',
        itemId: 'item-003',
        description: 'Apply leather conditioner',
        frequency: MaintenanceFrequency.QUARTERLY,
        lastPerformed: daysAgo(100),
        nextDue: daysFromNow(10),
        isCompleted: false,
        notes: 'Use Leather Honey conditioner',
      },
    ],
    createdAt: daysAgo(540),
    updatedAt: daysAgo(100),
  },

  // TV - Electronics, Warranty expired
  {
    id: 'item-004',
    name: 'Sony 65" 4K Smart TV',
    category: ItemCategory.ELECTRONICS,
    room: Room.LIVING_ROOM,
    purchaseDate: daysAgo(400), // Over 13 months ago
    price: 1299.99,
    warrantyPeriodMonths: 12,
    warrantyExpirationDate: calculateWarrantyExpiration(daysAgo(400), 12),
    condition: ItemCondition.EXCELLENT,
    brand: 'Sony',
    model: 'X85J',
    serialNumber: 'SN-X85J-009012',
    maintenanceNotes: 'Dust screen and vents regularly. Update firmware when available.',
    maintenanceTasks: [],
    createdAt: daysAgo(400),
    updatedAt: daysAgo(200),
  },

  // Lawn Mower - Outdoor, Needs maintenance
  {
    id: 'item-005',
    name: 'Honda Self-Propelled Lawn Mower',
    category: ItemCategory.OUTDOOR,
    room: Room.GARAGE,
    purchaseDate: daysAgo(730), // 2 years ago
    price: 499.99,
    warrantyPeriodMonths: 36,
    warrantyExpirationDate: calculateWarrantyExpiration(daysAgo(730), 36),
    condition: ItemCondition.FAIR,
    brand: 'Honda',
    model: 'HRX217VKA',
    serialNumber: 'SN-HRX-003456',
    maintenanceNotes: 'Change oil annually. Sharpen blade mid-season. Store with fuel stabilizer.',
    maintenanceTasks: [
      {
        id: 'task-005',
        itemId: 'item-005',
        description: 'Change engine oil',
        frequency: MaintenanceFrequency.ANNUAL,
        lastPerformed: daysAgo(400),
        nextDue: daysAgo(35), // Overdue!
        isCompleted: false,
        notes: 'Use SAE 10W-30 oil',
      },
      {
        id: 'task-006',
        itemId: 'item-005',
        description: 'Sharpen mower blade',
        frequency: MaintenanceFrequency.BIANNUAL,
        lastPerformed: daysAgo(200),
        nextDue: daysFromNow(15),
        isCompleted: false,
        notes: 'Remove blade and sharpen with file or grinder',
      },
    ],
    createdAt: daysAgo(730),
    updatedAt: daysAgo(35),
  },

  // Office Chair - Furniture, New
  {
    id: 'item-006',
    name: 'Herman Miller Aeron Chair',
    category: ItemCategory.FURNITURE,
    room: Room.OFFICE,
    purchaseDate: daysAgo(30), // 1 month ago
    price: 1395.00,
    warrantyPeriodMonths: 144, // 12-year warranty
    warrantyExpirationDate: calculateWarrantyExpiration(daysAgo(30), 144),
    condition: ItemCondition.EXCELLENT,
    brand: 'Herman Miller',
    model: 'Aeron Remastered',
    serialNumber: 'SN-AERON-007890',
    maintenanceNotes: 'Wipe mesh with damp cloth. Check casters and cylinder periodically.',
    maintenanceTasks: [],
    createdAt: daysAgo(30),
    updatedAt: daysAgo(30),
  },

  // Microwave - Kitchen, Fair condition
  {
    id: 'item-007',
    name: 'Panasonic Countertop Microwave',
    category: ItemCategory.KITCHEN,
    room: Room.KITCHEN,
    purchaseDate: daysAgo(1095), // 3 years ago
    price: 179.99,
    warrantyPeriodMonths: 12,
    warrantyExpirationDate: calculateWarrantyExpiration(daysAgo(1095), 12),
    condition: ItemCondition.FAIR,
    brand: 'Panasonic',
    model: 'NN-SN966S',
    maintenanceNotes: 'Clean interior weekly. Replace if door seal deteriorates.',
    maintenanceTasks: [],
    createdAt: daysAgo(1095),
    updatedAt: daysAgo(60),
  },

  // Power Drill - Tools, Good condition
  {
    id: 'item-008',
    name: 'DeWalt 20V MAX Drill Kit',
    category: ItemCategory.TOOLS,
    room: Room.GARAGE,
    purchaseDate: daysAgo(180), // 6 months ago
    price: 179.00,
    warrantyPeriodMonths: 36,
    warrantyExpirationDate: calculateWarrantyExpiration(daysAgo(180), 36),
    condition: ItemCondition.GOOD,
    brand: 'DeWalt',
    model: 'DCD771C2',
    serialNumber: 'SN-DCD7-002345',
    maintenanceNotes: 'Keep battery charged. Clean chuck regularly.',
    maintenanceTasks: [],
    createdAt: daysAgo(180),
    updatedAt: daysAgo(180),
  },

  // Bathroom Vanity - Bathroom, Needs repair
  {
    id: 'item-009',
    name: 'Double Sink Bathroom Vanity',
    category: ItemCategory.BATHROOM,
    room: Room.BATHROOM,
    purchaseDate: daysAgo(900), // 2.5 years ago
    price: 899.99,
    warrantyPeriodMonths: 24,
    warrantyExpirationDate: calculateWarrantyExpiration(daysAgo(900), 24),
    condition: ItemCondition.NEEDS_REPAIR,
    brand: 'Home Decorators',
    model: 'Stratfield 60"',
    maintenanceNotes: 'Faucet dripping - needs new cartridge. Drawer slides sticking.',
    maintenanceTasks: [
      {
        id: 'task-007',
        itemId: 'item-009',
        description: 'Replace faucet cartridge',
        frequency: MaintenanceFrequency.AS_NEEDED,
        lastPerformed: null,
        nextDue: daysAgo(10), // Overdue
        isCompleted: false,
        notes: 'Need Moen 1255 cartridge',
      },
    ],
    createdAt: daysAgo(900),
    updatedAt: daysAgo(10),
  },

  // Gaming Console - Electronics, Excellent
  {
    id: 'item-010',
    name: 'PlayStation 5 Console',
    category: ItemCategory.ELECTRONICS,
    room: Room.LIVING_ROOM,
    purchaseDate: daysAgo(60), // 2 months ago
    price: 499.99,
    warrantyPeriodMonths: 12,
    warrantyExpirationDate: calculateWarrantyExpiration(daysAgo(60), 12),
    condition: ItemCondition.EXCELLENT,
    brand: 'Sony',
    model: 'CFI-1215A',
    serialNumber: 'SN-PS5-001122',
    maintenanceNotes: 'Keep vents clear. Clean dust filters monthly.',
    maintenanceTasks: [
      {
        id: 'task-008',
        itemId: 'item-010',
        description: 'Clean dust filters',
        frequency: MaintenanceFrequency.MONTHLY,
        lastPerformed: daysAgo(25),
        nextDue: daysFromNow(5),
        isCompleted: false,
        notes: 'Use vacuum on low setting',
      },
    ],
    createdAt: daysAgo(60),
    updatedAt: daysAgo(25),
  },
];
