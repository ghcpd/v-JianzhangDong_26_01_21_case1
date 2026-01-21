/**
 * =============================================================================
 * HEADER COMPONENT
 * =============================================================================
 * 
 * The main header/navigation component for the application.
 * Provides branding and quick access to add new items.
 * 
 * Layout Logic:
 * - Flexbox with space-between for logo and actions
 * - Sticky positioning keeps header visible during scroll
 * - Shadow provides depth separation from content
 * 
 * Color Usage:
 * - Primary blue (#4a6fa5) for branding consistency
 * - White text for contrast on dark background
 */

import React from 'react';

interface HeaderProps {
  /** Callback to open the Add Item modal */
  onAddItem: () => void;
}

/**
 * Header - Application header with logo and primary action
 */
const Header: React.FC<HeaderProps> = ({ onAddItem }) => {
  return (
    <header className="header">
      {/* Logo and brand section */}
      <div className="header-brand">
        {/* Home icon using Unicode character for simplicity */}
        <span className="header-icon" role="img" aria-label="home">
          🏠
        </span>
        <div className="header-text">
          <h1 className="header-title">Home Inventory Tracker</h1>
          <p className="header-subtitle">Manage your household items & maintenance</p>
        </div>
      </div>

      {/* Primary action button */}
      <button className="btn btn-primary" onClick={onAddItem}>
        <span className="btn-icon">+</span>
        Add Item
      </button>
    </header>
  );
};

export default Header;
