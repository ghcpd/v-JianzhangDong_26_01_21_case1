import React, { useMemo, useState } from 'react';
import { FilterBar } from './components/FilterBar';
import { InventoryForm } from './components/InventoryForm';
import { ItemCard } from './components/ItemCard';
import { Overview } from './components/Overview';
import { Category, Filters, InventoryItem } from './types';
import { warrantyExpiresOn } from './utils/date';

const initialItems: InventoryItem[] = [
  {
    id: '1',
    name: 'Washer & Dryer Combo',
    category: 'Appliance',
    location: 'Laundry',
    purchaseDate: '2023-08-10',
    price: 1850,
    warrantyMonths: 36,
    maintenanceNotes: 'Lint trap every use; deep clean quarterly.',
    nextMaintenanceDate: '2026-02-10',
    condition: 'Good'
  },
  {
    id: '2',
    name: 'Living Room Sofa',
    category: 'Furniture',
    location: 'Living Room',
    purchaseDate: '2021-11-05',
    price: 1400,
    warrantyMonths: 24,
    maintenanceNotes: 'Vacuum monthly; fabric protection applied once a year.',
    nextMaintenanceDate: '2026-03-01',
    condition: 'Excellent'
  },
  {
    id: '3',
    name: 'Air Purifier',
    category: 'Electronics',
    location: 'Bedroom',
    purchaseDate: '2024-04-20',
    price: 320,
    warrantyMonths: 12,
    maintenanceNotes: 'Filter change every 90 days. Check PM2.5 sensor.',
    nextMaintenanceDate: '2026-02-05',
    condition: 'Attention'
  },
  {
    id: '4',
    name: 'Cordless Drill',
    category: 'Tools',
    location: 'Garage',
    purchaseDate: '2022-05-15',
    price: 220,
    warrantyMonths: 24,
    maintenanceNotes: 'Charge battery monthly; inspect chuck.',
    nextMaintenanceDate: '2026-01-25',
    condition: 'Needs repair'
  }
];

const uniqueRooms = (items: InventoryItem[]): string[] =>
  Array.from(new Set(items.map((i) => i.location))).sort();

const App: React.FC = () => {
  const [items, setItems] = useState<InventoryItem[]>(initialItems);
  const [filters, setFilters] = useState<Filters>({
    search: '',
    category: 'All',
    room: 'All',
    sort: 'warranty'
  });
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<InventoryItem | null>(null);
  const [confirming, setConfirming] = useState<InventoryItem | null>(null);

  const filtered = useMemo(() => {
    const search = filters.search.toLowerCase();
    const list = items
      .filter((item) =>
        [item.name, item.maintenanceNotes, item.location].some((field) =>
          (field || '').toLowerCase().includes(search)
        )
      )
      .filter((item) => (filters.category === 'All' ? true : item.category === filters.category))
      .filter((item) => (filters.room === 'All' ? true : item.location === filters.room));

    const sorted = [...list].sort((a, b) => {
      if (filters.sort === 'category') return a.category.localeCompare(b.category);
      if (filters.sort === 'room') return a.location.localeCompare(b.location);
      const aExpiry = warrantyExpiresOn(a.purchaseDate, a.warrantyMonths);
      const bExpiry = warrantyExpiresOn(b.purchaseDate, b.warrantyMonths);
      return new Date(aExpiry).getTime() - new Date(bExpiry).getTime();
    });

    return sorted;
  }, [items, filters]);

  const handleAdd = (item: Omit<InventoryItem, 'id'>) => {
    const newItem: InventoryItem = { ...item, id: crypto.randomUUID() };
    setItems((prev) => [newItem, ...prev]);
    setShowForm(false);
  };

  const handleUpdate = (item: Omit<InventoryItem, 'id'>) => {
    if (!editing) return;
    setItems((prev) => prev.map((i) => (i.id === editing.id ? { ...i, ...item } : i)));
    setEditing(null);
  };

  const handleRemove = () => {
    if (!confirming) return;
    setItems((prev) => prev.filter((i) => i.id !== confirming.id));
    setConfirming(null);
  };

  return (
    <div className="app-shell">
      <header className="header">
        <div className="brand">
          <h1>Home Inventory & Maintenance</h1>
          <p>Stay ahead of warranties, upkeep, and replacements.</p>
        </div>
        <div className="tablet-stack">
          <button className="secondary-btn" onClick={() => setFilters({ ...filters, search: '' })}>
            Clear search
          </button>
          <button className="primary-btn" onClick={() => setShowForm(true)}>
            Add an item
          </button>
        </div>
      </header>

      <Overview items={items} />

      <div className="section">
        <h2>Item list & filters</h2>
        <p className="subtle">Filter by category, room, or expiration to focus on what matters.</p>
        <FilterBar filters={filters} rooms={uniqueRooms(items)} onChange={setFilters} />
      </div>

      <div className="items-grid">
        {filtered.map((item) => (
          <ItemCard
            key={item.id}
            item={item}
            onEdit={(i) => {
              setEditing(i);
              setShowForm(true);
            }}
            onRemove={(i) => setConfirming(i)}
          />
        ))}
        {filtered.length === 0 && (
          <div className="section" style={{ gridColumn: '1 / -1', textAlign: 'center' }}>
            No items match the current filters.
          </div>
        )}
      </div>

      {showForm && (
        <div className="dialog-backdrop">
          <div className="dialog">
            <div>
              <h2>{editing ? 'Edit item' : 'Add new item'}</h2>
              <p className="subtle">
                Capture purchase details, warranty, and next maintenance so nothing slips.
              </p>
            </div>
            <InventoryForm
              initial={editing || undefined}
              onSubmit={editing ? handleUpdate : handleAdd}
              onCancel={() => {
                setShowForm(false);
                setEditing(null);
              }}
            />
          </div>
        </div>
      )}

      {confirming && (
        <div className="dialog-backdrop">
          <div className="dialog">
            <h3>Remove {confirming.name}?</h3>
            <p className="subtle">
              This action removes the item from your inventory. Warranty and maintenance notes will
              be deleted.
            </p>
            <div className="form-footer">
              <button className="secondary-btn" onClick={() => setConfirming(null)}>
                Keep item
              </button>
              <button className="primary-btn" style={{ background: '#ef4444' }} onClick={handleRemove}>
                Confirm remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
