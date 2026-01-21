export type Category = 'Appliance' | 'Furniture' | 'Electronics' | 'Tools' | 'Other';
export type Condition = 'Excellent' | 'Good' | 'Attention' | 'Needs repair';

export interface InventoryItem {
  id: string;
  name: string;
  category: Category;
  location: string;
  purchaseDate: string; // ISO string for simplicity in local demo
  price: number;
  warrantyMonths: number;
  maintenanceNotes?: string;
  nextMaintenanceDate?: string; // ISO date
  condition: Condition;
}

export interface Filters {
  search: string;
  category: 'All' | Category;
  room: 'All' | string;
  sort: 'category' | 'room' | 'warranty';
}
