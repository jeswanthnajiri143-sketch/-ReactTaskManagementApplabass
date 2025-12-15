import React, { useState } from 'react';
import { useDrag } from 'react-dnd';
import { getUsers } from '../utils/storage';

import "./TaskList.css"

const TaskItem = ({ task, users, onDelete, selectedTasks, onToggleSelect }) => {
  const user = users.find(u => u.id == task.assigneeId);
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'task',
    item: { id: task.id },
    collect: (monitor) => ({ isDragging: !!monitor.isDragging() }),
  }));

  return (
    <div className={`task-item ${isDragging ? 'dragging' : ''} ${task.status.toLowerCase()} ${selectedTasks.includes(task.id) ? 'selected' : ''}`}>
      {onToggleSelect && (
        <input 
          type="checkbox" 
          checked={selectedTasks.includes(task.id)}
          onChange={() => onToggleSelect(task.id)}
          className="task-checkbox"
        />
      )}
      <div ref={drag} className="draggable-content">
        <div className="task-header">
          <h4>{task.title}</h4>
          {onDelete && (
            <button className="delete-btn" onClick={() => onDelete(task.id)}>
              🗑️
            </button>
          )}
        </div>
        <p>{task.description}</p>
        <div className="task-footer">
          <span className={`status-badge ${task.status.toLowerCase()}`}>
            {task.status}
          </span>
          {user && <span className="assignee">👤 {user.username}</span>}
        </div>
      </div>
    </div>
  );
};

const TaskList = ({ 
  tasks, 
  users, 
  showDelete = false, 
  onDeleteTask,
  showBulkActions = false,
  onToggleSelect,
  selectedTasks = [],
  filterStatus = 'all',
  sortBy = 'created'
}) => {
  const [localFilter, setLocalFilter] = useState(filterStatus);
  const [localSort, setLocalSort] = useState(sortBy);

  const filteredTasks = tasks.filter(task => 
    localFilter === 'all' || task.status === localFilter
  );

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    switch (localSort) {
      case 'title': return a.title.localeCompare(b.title);
      case 'assignee': 
        const userA = users.find(u => u.id == a.assigneeId)?.username || '';
        const userB = users.find(u => u.id == b.assigneeId)?.username || '';
        return userA.localeCompare(userB);
      case 'status': return a.status.localeCompare(b.status);
      default: return 0;
    }
  });

  return (
    <div className="task-list">
      <div className="list-header">
        <h3>📋 All Tasks ({sortedTasks.length})</h3>
        
        {showBulkActions && selectedTasks.length > 0 && (
          <div className="bulk-actions">
            {selectedTasks.length} selected
          </div>
        )}
      </div>

      {(showBulkActions || showDelete) && (
        <div className="list-controls">
          <div className="filter-sort">
            <select 
              value={localFilter} 
              onChange={(e) => setLocalFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
            </select>
            <select 
              value={localSort} 
              onChange={(e) => setLocalSort(e.target.value)}
              className="sort-select"
            >
              <option value="created">Newest First</option>
              <option value="title">Title</option>
              <option value="assignee">Assignee</option>
              <option value="status">Status</option>
            </select>
          </div>
        </div>
      )}

      <div className="tasks-container">
        {sortedTasks.length === 0 ? (
          <div className="empty-state">
            <p>📭 No tasks match your filter</p>
          </div>
        ) : (
          sortedTasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              users={users}
              onDelete={showDelete ? onDeleteTask : null}
              selectedTasks={selectedTasks}
              onToggleSelect={showBulkActions ? onToggleSelect : null}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default TaskList;