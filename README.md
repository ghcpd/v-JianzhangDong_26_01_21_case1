# Home Inventory Tracker

A practical, clean web application for managing household items, tracking warranties, and scheduling maintenance tasks. Built with React.js and TypeScript.

![Application Type](https://img.shields.io/badge/type-Web%20Application-blue)
![Framework](https://img.shields.io/badge/framework-React%2018-61dafb)
![Language](https://img.shields.io/badge/language-TypeScript-3178c6)
![License](https://img.shields.io/badge/license-MIT-green)

## 📋 Project Overview

### Real-World Use Case

The **Home Inventory Tracker** helps homeowners and renters:

- **Record household items** - Keep a comprehensive inventory of appliances, furniture, electronics, and more
- **Track purchase information** - Store purchase dates, prices, and warranty details
- **Monitor warranty periods** - Get alerts for expiring warranties before they lapse
- **Schedule maintenance tasks** - Set up recurring maintenance reminders for each item
- **Track item condition** - Monitor the condition of items over time to plan replacements

This application is perfect for:
- Homeowners managing multiple appliances and systems
- Renters tracking their personal property
- Property managers maintaining rental inventories
- Anyone wanting to stay on top of home maintenance

---

## ✨ Features

### 1. Add an Item
Add new household items with comprehensive details:
- **Item name** and optional brand/model information
- **Category** selection (Appliance, Furniture, Electronics, Kitchen, Bathroom, Outdoor, Tools, Other)
- **Room/Location** assignment (Living Room, Bedroom, Kitchen, Bathroom, Garage, Office, Basement, Outdoor, Other)
- **Purchase date** and **price**
- **Warranty period** in months (automatically calculates expiration date)
- **Condition status** (Excellent, Good, Fair, Poor, Needs Repair)
- **Maintenance notes** for care instructions

**Implementation:** The `ItemForm` component uses controlled form inputs with validation. Upon submission, the `useInventory` hook's `addItem` function creates a new item with auto-generated ID, calculated warranty expiration, and timestamps.

### 2. Edit Item & Maintenance Info
Modify any item's details after creation:
- Update all item fields through the same intuitive form
- Warranty expiration automatically recalculates when purchase date or period changes
- Condition status can be updated as items age
- Maintenance notes can be expanded with new information

**Implementation:** The same `ItemForm` component handles edits by receiving the existing item as a prop and pre-populating form fields. The `updateItem` function from `useInventory` handles partial updates.

### 3. Remove an Item
Delete items from your inventory safely:
- Confirmation dialog prevents accidental deletions
- Shows item name in confirmation for clarity
- Warns that deletion is permanent
- All associated maintenance tasks are removed with the item

**Implementation:** The `DeleteConfirmation` component provides a modal dialog that requires explicit confirmation. The `deleteItem` function removes the item from state and localStorage.

### 4. Item List & Filters
View and organize your inventory efficiently:
- **View modes:** Toggle between card grid and compact list views
- **Search:** Full-text search across item name, brand, model, and notes
- **Filter by category:** Select one or more categories
- **Filter by room:** Select one or more locations
- **Filter by warranty status:** All, Active, Expiring Soon, or Expired
- **Sort options:**
  - Name (A-Z or Z-A)
  - Category
  - Room
  - Warranty expiration (soonest first)
  - Price (low to high or high to low)
  - Condition
  - Purchase date (newest first)

**Implementation:** The `FilterBar` component manages filter state, while the `useInventory` hook's `filterItems` and `sortItems` utility functions process the item list. Filtering is performed client-side for instant results.

### 5. Maintenance & Warranty Overview
Stay informed with dashboard statistics:
- **Total items** in inventory
- **Total value** of all items
- **Active warranties** count
- **Expiring soon** warnings (within 30 days)
- **Expired warranties** alerts
- **Upcoming maintenance** tasks (within 7 days)
- **Overdue maintenance** alerts
- **Category distribution** pie chart
- **Condition summary** breakdown

Maintenance task management:
- Add tasks with description, frequency, and due date
- Mark tasks as complete
- View overdue and upcoming tasks
- Delete completed or unnecessary tasks

**Implementation:** The `Dashboard` component displays statistics calculated by the `calculateStats` utility function. The `MaintenancePanel` component handles task CRUD operations through dedicated hook functions.

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** (version 18.x or later recommended)
  - Download from: https://nodejs.org/
- **npm** (included with Node.js)

### Running the Application

#### Option 1: Using start.bat (Windows - Recommended)

1. **Double-click** `start.bat` in the project folder
   - Or right-click and select "Run as administrator" if you encounter permission issues

2. The script will:
   - Check for Node.js installation
   - Install dependencies automatically (first run only)
   - Start the development server
   - Open your default browser to `http://localhost:3000`

3. To stop the application, press `Ctrl+C` in the command window

#### Option 2: Using Command Line

1. Open a terminal/command prompt in the project directory

2. Install dependencies (first time only):
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open your browser and navigate to `http://localhost:3000`

---

## 📁 Project Structure

```
home-inventory-tracker/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── components/         # React UI components
│   │   ├── Dashboard.tsx      # Stats and charts overview
│   │   ├── DeleteConfirmation.tsx  # Delete confirmation dialog
│   │   ├── FilterBar.tsx      # Search, filter, and sort controls
│   │   ├── Header.tsx         # Application header
│   │   ├── ItemCard.tsx       # Individual item display
│   │   ├── ItemForm.tsx       # Add/Edit item form
│   │   ├── ItemList.tsx       # Item list/grid container
│   │   ├── MaintenancePanel.tsx # Maintenance task management
│   │   ├── Modal.tsx          # Reusable modal component
│   │   └── index.ts           # Component exports
│   ├── data/
│   │   └── sampleData.ts      # Sample inventory items
│   ├── hooks/
│   │   └── useInventory.ts    # Main inventory management hook
│   ├── types/
│   │   └── index.ts           # TypeScript types and interfaces
│   ├── utils/
│   │   └── index.ts           # Utility functions
│   ├── App.tsx                # Main application component
│   ├── index.tsx              # Application entry point
│   └── styles.css             # Global styles
├── package.json               # Dependencies and scripts
├── tsconfig.json              # TypeScript configuration
├── start.bat                  # Windows startup script
└── README.md                  # This file
```

---

## 🎨 Design System

### Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Primary Blue | `#4a6fa5` | Main actions, links, active states |
| Success Green | `#4caf50` | Positive status, completed tasks |
| Warning Orange | `#ff9800` | Expiring soon, due soon warnings |
| Danger Red | `#f44336` | Expired, overdue, delete actions |
| Light Background | `#f8f9fa` | Page background |
| Card Background | `#ffffff` | Card and panel backgrounds |

### Typography

- **Font Family:** System fonts for optimal performance
  - `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif`
- **Base Size:** 16px (1rem)
- **Headings:** 1.5rem - 2rem with semi-bold weight
- **Small Text:** 0.875rem for secondary information

### Spacing System (8px base)

| Token | Size | Pixels |
|-------|------|--------|
| xs | 0.25rem | 4px |
| sm | 0.5rem | 8px |
| md | 1rem | 16px |
| lg | 1.5rem | 24px |
| xl | 2rem | 32px |
| xxl | 3rem | 48px |

### Responsive Breakpoints

- **Mobile:** < 576px
- **Tablet:** 576px - 992px
- **Desktop:** > 992px

---

## 🛠️ Technical Details

### Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^18.2.0 | UI library |
| react-dom | ^18.2.0 | React DOM rendering |
| react-scripts | 5.0.1 | Create React App tooling |
| typescript | ^4.9.5 | Type safety |
| recharts | ^2.10.0 | Chart visualizations |
| uuid | ^9.0.0 | Unique ID generation |

### Data Persistence

- All inventory data is stored in **localStorage**
- Data persists between browser sessions
- Sample data is loaded on first visit
- Clear localStorage to reset to sample data

### Browser Support

The application supports all modern browsers:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

## 📝 Code Organization & Comments

### Component Documentation

Each component file includes:
- Header block explaining the component's purpose
- Layout logic description
- Spacing and typography notes
- Color usage guidelines
- Accessibility considerations

### Type Definitions

All TypeScript types are centralized in `src/types/index.ts`:
- Enums for categories, rooms, and conditions
- Interfaces for items and maintenance tasks
- Type aliases for filters and sorting

### Utility Functions

Pure utility functions in `src/utils/index.ts`:
- Date formatting and calculations
- Warranty status helpers
- Statistics calculation
- Filter and sort implementations

---

## 🔧 Development

### Available Scripts

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test
```

### Adding New Features

1. Define any new types in `src/types/index.ts`
2. Add utility functions to `src/utils/index.ts` if needed
3. Create new components in `src/components/`
4. Update the `useInventory` hook for new data operations
5. Integrate into `App.tsx`

---

## 📄 License

This project is open source and available under the MIT License.

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit issues and pull requests.

---

*Built with ❤️ for home organization enthusiasts*
