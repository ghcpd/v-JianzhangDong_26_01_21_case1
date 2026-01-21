import React, { useEffect, useState } from 'react';
import { Category, Condition, InventoryItem } from '../types';

interface Props {
  initial?: InventoryItem;
  onSubmit: (item: Omit<InventoryItem, 'id'>) => void;
  onCancel: () => void;
}

const categories: Category[] = ['Appliance', 'Furniture', 'Electronics', 'Tools', 'Other'];
const conditions: Condition[] = ['Excellent', 'Good', 'Attention', 'Needs repair'];

// Form stays intentionally compact; it reuses the same layout for create/edit.
export const InventoryForm: React.FC<Props> = ({ initial, onSubmit, onCancel }) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<Category>('Appliance');
  const [location, setLocation] = useState('Living Room');
  const [purchaseDate, setPurchaseDate] = useState('');
  const [price, setPrice] = useState(0);
  const [warrantyMonths, setWarrantyMonths] = useState(12);
  const [maintenanceNotes, setMaintenanceNotes] = useState('');
  const [nextMaintenanceDate, setNextMaintenanceDate] = useState('');
  const [condition, setCondition] = useState<Condition>('Good');

  useEffect(() => {
    if (initial) {
      setName(initial.name);
      setCategory(initial.category);
      setLocation(initial.location);
      setPurchaseDate(initial.purchaseDate);
      setPrice(initial.price);
      setWarrantyMonths(initial.warrantyMonths);
      setMaintenanceNotes(initial.maintenanceNotes ?? '');
      setNextMaintenanceDate(initial.nextMaintenanceDate ?? '');
      setCondition(initial.condition);
    }
  }, [initial]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      name,
      category,
      location,
      purchaseDate,
      price,
      warrantyMonths,
      maintenanceNotes: maintenanceNotes || undefined,
      nextMaintenanceDate: nextMaintenanceDate || undefined,
      condition
    });
  };

  return (
    <form className="inline-form" onSubmit={handleSubmit}>
      <div className="grid-two">
        <div>
          <label className="label" htmlFor="name">
            Item name
          </label>
          <input
            id="name"
            className="input"
            value={name}
            required
            placeholder="Air purifier, sofa, TV…"
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <label className="label" htmlFor="category">
            Category
          </label>
          <select
            id="category"
            className="select"
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid-two">
        <div>
          <label className="label" htmlFor="location">
            Location / Room
          </label>
          <input
            id="location"
            className="input"
            value={location}
            placeholder="Kitchen, Living Room, Bedroom…"
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>
        <div>
          <label className="label" htmlFor="condition">
            Condition
          </label>
          <select
            id="condition"
            className="select"
            value={condition}
            onChange={(e) => setCondition(e.target.value as Condition)}
          >
            {conditions.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid-two">
        <div>
          <label className="label" htmlFor="purchaseDate">
            Purchase date
          </label>
          <input
            id="purchaseDate"
            type="date"
            className="input"
            value={purchaseDate}
            onChange={(e) => setPurchaseDate(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="label" htmlFor="price">
            Price (USD)
          </label>
          <input
            id="price"
            type="number"
            min="0"
            className="input"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            required
          />
        </div>
      </div>

      <div className="grid-two">
        <div>
          <label className="label" htmlFor="warrantyMonths">
            Warranty period (months)
          </label>
          <input
            id="warrantyMonths"
            type="number"
            min="0"
            className="input"
            value={warrantyMonths}
            onChange={(e) => setWarrantyMonths(Number(e.target.value))}
            required
          />
        </div>
        <div>
          <label className="label" htmlFor="nextMaintenanceDate">
            Next maintenance (optional)
          </label>
          <input
            id="nextMaintenanceDate"
            type="date"
            className="input"
            value={nextMaintenanceDate}
            onChange={(e) => setNextMaintenanceDate(e.target.value)}
          />
        </div>
      </div>

      <div>
        <label className="label" htmlFor="maintenanceNotes">
          Maintenance notes
        </label>
        <textarea
          id="maintenanceNotes"
          className="textarea"
          rows={3}
          placeholder="Filter replaced quarterly; check seal next visit"
          value={maintenanceNotes}
          onChange={(e) => setMaintenanceNotes(e.target.value)}
        />
      </div>

      <div className="form-footer">
        <button type="button" className="secondary-btn" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="primary-btn">
          {initial ? 'Save changes' : 'Add item'}
        </button>
      </div>
    </form>
  );
};
