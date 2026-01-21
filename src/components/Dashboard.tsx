/**
 * =============================================================================
 * DASHBOARD COMPONENT
 * =============================================================================
 * 
 * Displays summary statistics and visual charts for the inventory.
 * Provides at-a-glance overview of items, warranties, and maintenance.
 * 
 * Layout Logic:
 * - CSS Grid for responsive stat cards (auto-fit with minmax)
 * - Consistent card styling with subtle shadows
 * - Color-coded status indicators for quick visual scanning
 * 
 * Typography:
 * - Large numbers for key metrics (2rem)
 * - Smaller labels for context (0.875rem)
 * 
 * Color Usage:
 * - Green (#4caf50) for healthy/active status
 * - Yellow/Orange (#ff9800) for warnings
 * - Red (#f44336) for alerts/overdue
 * - Blue (#4a6fa5) for neutral/informational
 */

import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from 'recharts';
import { InventoryStats, ChartDataPoint } from '../types';
import { formatCurrency, getCategoryChartData } from '../utils';

interface DashboardProps {
  /** Statistics calculated from inventory items */
  stats: InventoryStats;
}

/**
 * StatCard - Reusable component for displaying a single statistic
 */
interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  variant?: 'default' | 'success' | 'warning' | 'danger';
  icon?: string;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  variant = 'default',
  icon,
}) => (
  <div className={`stat-card stat-card--${variant}`}>
    {icon && <span className="stat-card-icon">{icon}</span>}
    <div className="stat-card-content">
      <h3 className="stat-card-title">{title}</h3>
      <p className="stat-card-value">{value}</p>
      {subtitle && <p className="stat-card-subtitle">{subtitle}</p>}
    </div>
  </div>
);

/**
 * Dashboard - Main dashboard component with stats and charts
 */
const Dashboard: React.FC<DashboardProps> = ({ stats }) => {
  // Prepare chart data from category statistics
  const categoryData: ChartDataPoint[] = getCategoryChartData(stats.itemsByCategory);

  // Custom colors for the pie chart
  const CHART_COLORS = [
    '#4a6fa5', // Primary blue
    '#6b8e23', // Olive green
    '#9370db', // Medium purple
    '#ff7f50', // Coral
    '#20b2aa', // Light sea green
    '#32cd32', // Lime green
    '#708090', // Slate gray
    '#a9a9a9', // Dark gray
  ];

  return (
    <section className="dashboard">
      {/* Section title */}
      <h2 className="section-title">Dashboard Overview</h2>

      {/* =================================================================== */}
      {/* SUMMARY STATISTICS */}
      {/* Grid layout with responsive columns */}
      {/* =================================================================== */}
      <div className="stats-grid">
        {/* Total items count */}
        <StatCard
          title="Total Items"
          value={stats.totalItems}
          subtitle="in inventory"
          icon="📦"
          variant="default"
        />

        {/* Total inventory value */}
        <StatCard
          title="Total Value"
          value={formatCurrency(stats.totalValue)}
          subtitle="estimated"
          icon="💰"
          variant="default"
        />

        {/* Active warranties (healthy) */}
        <StatCard
          title="Active Warranties"
          value={stats.totalItems - stats.expiredWarranties}
          subtitle="protected items"
          icon="✅"
          variant="success"
        />

        {/* Expiring soon warnings */}
        <StatCard
          title="Expiring Soon"
          value={stats.expiringWarranties}
          subtitle="within 30 days"
          icon="⚠️"
          variant={stats.expiringWarranties > 0 ? 'warning' : 'default'}
        />

        {/* Expired warranties (needs attention) */}
        <StatCard
          title="Expired Warranties"
          value={stats.expiredWarranties}
          subtitle="no coverage"
          icon="❌"
          variant={stats.expiredWarranties > 0 ? 'danger' : 'default'}
        />

        {/* Upcoming maintenance */}
        <StatCard
          title="Upcoming Tasks"
          value={stats.upcomingMaintenance}
          subtitle="due in 7 days"
          icon="🔧"
          variant={stats.upcomingMaintenance > 0 ? 'warning' : 'default'}
        />

        {/* Overdue maintenance (urgent) */}
        <StatCard
          title="Overdue Tasks"
          value={stats.overdueMaintenance}
          subtitle="needs attention"
          icon="🚨"
          variant={stats.overdueMaintenance > 0 ? 'danger' : 'default'}
        />
      </div>

      {/* =================================================================== */}
      {/* CHARTS SECTION */}
      {/* Visual breakdown of inventory by category */}
      {/* =================================================================== */}
      <div className="charts-grid">
        {/* Category distribution pie chart */}
        <div className="chart-card">
          <h3 className="chart-title">Items by Category</h3>
          {categoryData.length > 0 ? (
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    label={({ name, percent }) =>
                      `${name} (${(percent * 100).toFixed(0)}%)`
                    }
                    labelLine={true}
                  >
                    {categoryData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.color || CHART_COLORS[index % CHART_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number) => [`${value} items`, 'Count']}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <p className="chart-empty">No items in inventory</p>
          )}
        </div>

        {/* Quick status summary */}
        <div className="chart-card">
          <h3 className="chart-title">Condition Summary</h3>
          <div className="condition-list">
            {Object.entries(stats.itemsByCondition)
              .filter(([_, count]) => count > 0)
              .map(([condition, count]) => (
                <div key={condition} className="condition-item">
                  <span className={`condition-badge condition-badge--${condition.toLowerCase().replace(' ', '-')}`}>
                    {condition}
                  </span>
                  <span className="condition-count">{count} items</span>
                </div>
              ))}
            {Object.values(stats.itemsByCondition).every((count) => count === 0) && (
              <p className="chart-empty">No items in inventory</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
