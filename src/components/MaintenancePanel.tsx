/**
 * =============================================================================
 * MAINTENANCE PANEL COMPONENT
 * =============================================================================
 * 
 * Panel for viewing and managing maintenance tasks for an item.
 * Displays task list, allows adding new tasks, and marking complete.
 * 
 * Layout Logic:
 * - Task list with clear status indicators
 * - Inline task form for quick additions
 * - Action buttons for each task
 * 
 * Color Coding:
 * - Red: Overdue tasks
 * - Yellow/Orange: Due soon
 * - Green: Completed tasks
 * - Gray: Future tasks
 */

import React, { useState } from 'react';
import {
  InventoryItem,
  MaintenanceTask,
  MaintenanceFrequency,
} from '../types';
import {
  formatDate,
  isMaintenanceOverdue,
  isMaintenanceDueSoon,
  daysBetween,
} from '../utils';

interface MaintenancePanelProps {
  /** The item whose maintenance we're managing */
  item: InventoryItem;
  /** Callback to add a new maintenance task */
  onAddTask: (itemId: string, task: Omit<MaintenanceTask, 'id' | 'itemId'>) => void;
  /** Callback to mark a task as complete */
  onCompleteTask: (itemId: string, taskId: string) => void;
  /** Callback to delete a task */
  onDeleteTask: (itemId: string, taskId: string) => void;
  /** Callback to close the panel */
  onClose: () => void;
}

/**
 * MaintenancePanel - View and manage maintenance tasks
 */
const MaintenancePanel: React.FC<MaintenancePanelProps> = ({
  item,
  onAddTask,
  onCompleteTask,
  onDeleteTask,
  onClose,
}) => {
  // =========================================================================
  // NEW TASK FORM STATE
  // =========================================================================
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTask, setNewTask] = useState({
    description: '',
    frequency: MaintenanceFrequency.MONTHLY,
    nextDue: new Date(),
    notes: '',
  });

  // =========================================================================
  // TASK STATUS HELPERS
  // =========================================================================
  const getTaskStatusClass = (task: MaintenanceTask): string => {
    if (task.isCompleted) return 'task-status--completed';
    if (isMaintenanceOverdue(task.nextDue)) return 'task-status--overdue';
    if (isMaintenanceDueSoon(task.nextDue)) return 'task-status--upcoming';
    return 'task-status--future';
  };

  const getTaskStatusLabel = (task: MaintenanceTask): string => {
    if (task.isCompleted) return 'Completed';
    if (isMaintenanceOverdue(task.nextDue)) {
      const daysOverdue = Math.abs(daysBetween(new Date(), new Date(task.nextDue)));
      return `Overdue by ${daysOverdue} days`;
    }
    if (isMaintenanceDueSoon(task.nextDue)) {
      const daysUntil = daysBetween(new Date(), new Date(task.nextDue));
      return `Due in ${daysUntil} days`;
    }
    const daysUntil = daysBetween(new Date(), new Date(task.nextDue));
    return `Due in ${daysUntil} days`;
  };

  // =========================================================================
  // FORM HANDLERS
  // =========================================================================
  const handleNewTaskChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    let processedValue: string | Date = value;

    if (type === 'date') {
      processedValue = new Date(value);
    }

    setNewTask((prev) => ({ ...prev, [name]: processedValue }));
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();

    if (!newTask.description.trim()) return;

    onAddTask(item.id, {
      description: newTask.description,
      frequency: newTask.frequency,
      nextDue: newTask.nextDue,
      lastPerformed: null,
      isCompleted: false,
      notes: newTask.notes,
    });

    // Reset form
    setNewTask({
      description: '',
      frequency: MaintenanceFrequency.MONTHLY,
      nextDue: new Date(),
      notes: '',
    });
    setShowAddForm(false);
  };

  // =========================================================================
  // TASK LISTS
  // =========================================================================
  const pendingTasks = item.maintenanceTasks.filter((t) => !t.isCompleted);
  const completedTasks = item.maintenanceTasks.filter((t) => t.isCompleted);

  return (
    <div className="maintenance-panel">
      {/* ================================================================== */}
      {/* ITEM HEADER */}
      {/* ================================================================== */}
      <div className="maintenance-panel-header">
        <h3 className="maintenance-panel-title">{item.name}</h3>
        <p className="maintenance-panel-subtitle">
          Maintenance Tasks ({pendingTasks.length} pending)
        </p>
      </div>

      {/* ================================================================== */}
      {/* MAINTENANCE NOTES */}
      {/* ================================================================== */}
      {item.maintenanceNotes && (
        <div className="maintenance-notes-section">
          <h4 className="maintenance-section-title">General Notes</h4>
          <p className="maintenance-notes">{item.maintenanceNotes}</p>
        </div>
      )}

      {/* ================================================================== */}
      {/* PENDING TASKS */}
      {/* ================================================================== */}
      <div className="maintenance-section">
        <div className="maintenance-section-header">
          <h4 className="maintenance-section-title">Pending Tasks</h4>
          <button
            className="btn btn-sm btn-primary"
            onClick={() => setShowAddForm(!showAddForm)}
          >
            {showAddForm ? 'Cancel' : '+ Add Task'}
          </button>
        </div>

        {/* Add Task Form */}
        {showAddForm && (
          <form className="add-task-form" onSubmit={handleAddTask}>
            <div className="form-group">
              <label htmlFor="description" className="form-label">
                Task Description
              </label>
              <input
                type="text"
                id="description"
                name="description"
                className="form-input"
                value={newTask.description}
                onChange={handleNewTaskChange}
                placeholder="e.g., Replace water filter"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="frequency" className="form-label">
                  Frequency
                </label>
                <select
                  id="frequency"
                  name="frequency"
                  className="form-select"
                  value={newTask.frequency}
                  onChange={handleNewTaskChange}
                >
                  {Object.values(MaintenanceFrequency).map((freq) => (
                    <option key={freq} value={freq}>
                      {freq}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="nextDue" className="form-label">
                  Next Due
                </label>
                <input
                  type="date"
                  id="nextDue"
                  name="nextDue"
                  className="form-input"
                  value={newTask.nextDue.toISOString().split('T')[0]}
                  onChange={handleNewTaskChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="notes" className="form-label">
                Notes (optional)
              </label>
              <textarea
                id="notes"
                name="notes"
                className="form-textarea"
                value={newTask.notes}
                onChange={handleNewTaskChange}
                rows={2}
                placeholder="Any additional notes..."
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary btn-sm">
                Add Task
              </button>
            </div>
          </form>
        )}

        {/* Pending Tasks List */}
        {pendingTasks.length === 0 ? (
          <p className="no-tasks-message">No pending maintenance tasks</p>
        ) : (
          <ul className="task-list">
            {pendingTasks
              .sort(
                (a, b) =>
                  new Date(a.nextDue).getTime() - new Date(b.nextDue).getTime()
              )
              .map((task) => (
                <li key={task.id} className={`task-item ${getTaskStatusClass(task)}`}>
                  <div className="task-info">
                    <span className="task-description">{task.description}</span>
                    <span className="task-meta">
                      {task.frequency} • {getTaskStatusLabel(task)}
                    </span>
                    {task.notes && (
                      <span className="task-notes">{task.notes}</span>
                    )}
                  </div>
                  <div className="task-actions">
                    <button
                      className="btn btn-sm btn-success"
                      onClick={() => onCompleteTask(item.id, task.id)}
                      title="Mark as complete"
                    >
                      ✓ Done
                    </button>
                    <button
                      className="btn btn-sm btn-icon btn-icon--danger"
                      onClick={() => onDeleteTask(item.id, task.id)}
                      title="Delete task"
                    >
                      🗑️
                    </button>
                  </div>
                </li>
              ))}
          </ul>
        )}
      </div>

      {/* ================================================================== */}
      {/* COMPLETED TASKS */}
      {/* ================================================================== */}
      {completedTasks.length > 0 && (
        <div className="maintenance-section">
          <h4 className="maintenance-section-title">
            Completed Tasks ({completedTasks.length})
          </h4>
          <ul className="task-list task-list--completed">
            {completedTasks.map((task) => (
              <li key={task.id} className="task-item task-status--completed">
                <div className="task-info">
                  <span className="task-description">{task.description}</span>
                  <span className="task-meta">
                    Completed{' '}
                    {task.lastPerformed
                      ? formatDate(task.lastPerformed)
                      : 'recently'}
                  </span>
                </div>
                <button
                  className="btn btn-sm btn-icon btn-icon--danger"
                  onClick={() => onDeleteTask(item.id, task.id)}
                  title="Delete task"
                >
                  🗑️
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* ================================================================== */}
      {/* CLOSE BUTTON */}
      {/* ================================================================== */}
      <div className="maintenance-panel-footer">
        <button className="btn btn-secondary" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

export default MaintenancePanel;
