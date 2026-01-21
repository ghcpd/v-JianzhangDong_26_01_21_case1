# 🏠 Home Inventory Tracker

A practical web application for managing household items, tracking warranties, and scheduling maintenance tasks.

## 📋 Project Overview

The **Home Inventory Tracker** is a comprehensive solution for homeowners to organize and maintain records of their household possessions. Track purchase information, warranty periods, maintenance schedules, and item conditions all in one place.

### Real-World Use Case

Managing a home involves keeping track of numerous items - appliances, furniture, electronics, tools, and more. This application helps you:

- **Remember important details** about purchases (dates, prices, warranties)
- **Stay on top of maintenance** with scheduled reminders
- **Track warranty expirations** to make timely claims
- **Monitor item conditions** over time
- **Organize by location** for easy reference during maintenance or moves

## ✨ Features

### 1. Add an Item 📝

Easily add new household items to your inventory with comprehensive details:

- **Item Information**: Name, category (Appliance, Furniture, Electronics, Tools, Other)
- **Purchase Details**: Date and price
- **Warranty**: Duration in months with automatic expiration calculation
- **Location**: Room-based organization (Living Room, Kitchen, Bedroom, etc.)
- **Condition**: Track current status (Excellent, Good, Fair, Needs Repair)
- **Maintenance**: Notes and scheduled maintenance dates

**Implementation**: Uses a clean form interface with validation to ensure all required fields are completed. Data is stored in browser localStorage for persistence.

### 2. Edit Item & Maintenance Info ✏️

Update any item details as situations change:

- Modify purchase information
- Update condition status
- Add or edit maintenance notes
- Schedule next maintenance date
- Change location when items are moved

**Implementation**: Modal-based editing interface that loads current item data and validates changes before saving. Preserves item history while allowing updates.

### 3. Remove an Item 🗑️

Delete items from inventory with confirmation:

- Confirmation dialog prevents accidental deletions
- Clean removal from storage
- Immediate UI update

**Implementation**: Simple deletion with browser confirmation to prevent mistakes. Removes item from localStorage and updates display.

### 4. Item List & Filters 🔍

View and organize your inventory with powerful filtering:

- **Search**: Keyword search across item names and maintenance notes
- **Category Filter**: Show only specific types (Appliances, Electronics, etc.)
- **Location Filter**: View items by room
- **Sorting Options**: 
  - By name (alphabetical)
  - By purchase date (newest first)
  - By warranty expiration (soonest first)
  - By category
  - By location

**Implementation**: Real-time filtering using React state management. Filters combine to narrow results, with sort applied after filtering. Responsive card-based layout adapts to screen size.

### 5. Maintenance & Warranty Overview 📊

Dashboard showing critical information at a glance:

- **Statistics Cards**:
  - Total items count
  - Total inventory value
  - Items currently under warranty
  - Warranties expiring soon

- **Alert System**:
  - 🔴 **Overdue Maintenance**: Items past their maintenance date
  - 🟡 **Expiring Warranties**: Items with warranty ending within 30 days
  - 🔵 **Upcoming Maintenance**: Tasks due within 14 days

**Implementation**: Calculates statistics from item array, uses date comparisons to identify items needing attention. Color-coded alerts make priorities clear. Collapsible section saves space.

## 🚀 Getting Started

### Prerequisites

- **Node.js** (version 16 or higher)
  - Download from: https://nodejs.org/
  - Install the LTS (Long Term Support) version
  - Verify installation: Open Command Prompt and run `node --version`

### Installation & Running

1. **Navigate to Project Folder**
   ```
   Open File Explorer and locate the project folder
   ```

2. **Run the Startup Script**
   - Double-click `start.bat`
   - OR open Command Prompt in the project folder and run:
     ```
     start.bat
     ```

3. **First-Time Setup**
   - The script will automatically install dependencies (takes 2-3 minutes)
   - Dependencies are only installed once

4. **Automatic Browser Launch**
   - The application will automatically open in your default browser
   - URL: http://localhost:3000

5. **Using the Application**
   - Sample data is pre-loaded on first visit
   - All changes are saved automatically to your browser

### Stopping the Application

- In the Command Prompt window, press `Ctrl+C`
- Or simply close the Command Prompt window

## 🏗️ Project Structure

```
home-inventory-tracker/
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── components/             # React components
│   │   ├── AddItemForm.tsx     # Add new item form
│   │   ├── EditItemModal.tsx   # Edit item modal dialog
│   │   ├── FilterBar.tsx       # Search and filter controls
│   │   ├── ItemCard.tsx        # Individual item display card
│   │   ├── ItemList.tsx        # Grid of item cards
│   │   └── MaintenanceOverview.tsx  # Dashboard statistics
│   ├── types/
│   │   └── index.ts            # TypeScript type definitions
│   ├── styles/
│   │   └── App.css             # Application styles
│   ├── App.tsx                 # Main application component
│   └── index.tsx               # Application entry point
├── package.json                # Dependencies and scripts
├── tsconfig.json               # TypeScript configuration
├── vite.config.ts              # Vite build configuration
├── start.bat                   # Windows startup script
└── README.md                   # This file
```

## 🎨 Design Philosophy

### Color System

- **Primary Blue** (#4A90E2): Main actions and header
- **Success Green** (#27AE60): Active warranties, good condition
- **Warning Orange** (#F39C12): Items needing attention soon
- **Danger Red** (#E74C3C): Expired warranties, overdue maintenance
- **Neutral Gray** (#95A5A6): Secondary elements

### Layout Principles

- **Clean & Uncluttered**: White backgrounds with ample spacing
- **Card-Based Design**: Information grouped logically in cards
- **Responsive Grid**: Adapts from 1 to 3 columns based on screen size
- **Visual Hierarchy**: Important information (status badges) prominently displayed

### Typography

- System fonts for fast loading and readability
- Clear heading sizes: 2rem → 1.5rem → 1.25rem
- 16px base size for accessibility

### Spacing System

Consistent 8px-based spacing:
- Small: 8px
- Medium: 16px
- Large: 24px
- Extra Large: 32px

## 🛠️ Technical Implementation

### Technology Stack

- **React 18**: Component-based UI framework
- **TypeScript**: Type-safe JavaScript for fewer bugs
- **Vite**: Fast build tool and dev server
- **CSS3**: Modern styling with Grid and Flexbox
- **LocalStorage**: Browser-based data persistence

### Key Technical Features

1. **Type Safety**: All components fully typed with TypeScript interfaces
2. **State Management**: React hooks (useState, useEffect) for local state
3. **Data Persistence**: Automatic save to localStorage on every change
4. **Responsive Design**: Mobile-first CSS with media queries
5. **Date Calculations**: Automatic warranty and maintenance date handling
6. **Form Validation**: Client-side validation for all inputs

### Code Organization

- **Component-Based**: Each feature in its own component file
- **Type Definitions**: Centralized in `types/index.ts`
- **Comprehensive Comments**: Every file includes purpose and usage notes
- **Consistent Naming**: Clear, descriptive variable and function names

## 📊 Data Model

### InventoryItem

```typescript
{
  id: string;                    // Unique identifier
  name: string;                  // Item name
  category: ItemCategory;        // Classification
  purchaseDate: string;          // ISO date string
  price: number;                 // Purchase price
  warrantyMonths: number;        // Warranty duration
  location: RoomLocation;        // Physical location
  condition: ConditionStatus;    // Current condition
  maintenanceNotes: string;      // Maintenance history
  nextMaintenanceDate?: string;  // Optional scheduled date
}
```

## 🔄 Future Enhancements

Potential features for future versions:

- Export data to CSV/PDF
- Image attachments for items
- Receipt storage
- Cloud backup/sync
- Mobile app version
- Barcode scanning
- Maintenance cost tracking
- Insurance value calculations

## 🐛 Troubleshooting

### Application won't start

- **Check Node.js**: Run `node --version` in Command Prompt
- **Reinstall dependencies**: Delete `node_modules` folder and run `start.bat` again
- **Check port**: Make sure port 3000 is not already in use

### Browser doesn't open automatically

- Manually navigate to: http://localhost:3000
- Try a different browser

### Changes not saving

- Check browser localStorage is enabled
- Clear browser cache and reload
- Check browser console for errors (F12)

## 📝 License

This project is provided as-is for educational and personal use.

## 👤 Author

Created as a demonstration of modern React/TypeScript development practices.

---

**Enjoy organizing your home inventory! 🏡**
