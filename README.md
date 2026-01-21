# Home Inventory & Maintenance Tracker (React + TypeScript)

A practical single-page UI to log household items, track purchase and warranty details, schedule maintenance, and spot what needs attention next. Built for clarity-first workflows with responsive cards, filters, and overview stats.

## Real-world use case
- Homeowners or renters who want a lightweight control center for appliances, furniture, electronics, and tools.
- Keeps purchase info, warranty timelines, and maintenance notes together so nothing slips through the cracks.

## Features
1. **Add an item** – Form captures name, category, room, purchase date, price, warranty period, condition, and optional maintenance notes or next maintenance date.
2. **Edit item & maintenance info** – Reuse the same form in a modal to adjust details, notes, or condition state.
3. **Remove an item** – Confirmation dialog ensures accidental deletions are avoided.
4. **Item list & filters** – Responsive card grid with search, category filter, room filter, and sorting (category, room, warranty expiration).
5. **Maintenance & warranty overview** – Dashboard tiles highlight expiring warranties, upcoming maintenance, and items needing attention, with simple bar indicators.

## Project structure
```
.
├─ index.html
├─ start.bat              # One-click start on Windows
├─ src/
│  ├─ App.tsx             # Main page layout, state, and flows
│  ├─ main.tsx            # React entry point
│  ├─ styles.css          # Design tokens, spacing, and responsive layout
│  ├─ types.ts            # Shared domain types
│  ├─ utils/date.ts       # Formatting and warranty helpers
│  └─ components/
│     ├─ FilterBar.tsx    # Search/filter controls
│     ├─ InventoryForm.tsx# Add/edit form
│     └─ ItemCard.tsx     # Item card with actions
└─ package.json
```

## Running the UI
**Fast path (Windows, recommended):**
1. Double-click `start.bat` (or run it in a terminal). It will install dependencies if missing, start the Vite dev server, and open your browser automatically.
2. When you are done, stop the server with `Ctrl + C` in the terminal window.

**Manual path (any OS):**
```bash
npm install
npm run dev -- --open
```

## Tech stack
- React 18 + TypeScript
- Vite for fast dev server and bundling
- Vanilla CSS with a small token system for spacing, color, and typography

## Notes on design choices
- **Palette:** Light neutral base (`--bg`, `--card`) with subtle blues/ambers/greens for state cues; avoids heavy chrome to keep content first.
- **Typography:** Manrope for a modern, highly readable UI; sizes and weights chosen for scan-ability.
- **Spacing:** Uses a small scale (`--space-1` to `--space-10`) to keep vertical rhythm consistent across sections.
- **Layout:** Max-width container for comfortable reading; responsive grids collapse gracefully on small screens.
- **Components:** Lean, purpose-built components—no external UI kit—to keep the code easy to trace and modify.

## Data & state
- Local, in-memory state only (no backend). Seed data shows a mix of warranty and maintenance scenarios.
- Filtering, sorting, and stats are all computed client-side for simplicity.

## Requirements
- Node.js 18+ (includes npm). No other global dependencies.

Enjoy keeping your home assets tidy and maintenance-ready!
