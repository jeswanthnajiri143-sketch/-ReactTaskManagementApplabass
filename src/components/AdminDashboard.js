import React, { useState, useEffect, useCallback } from 'react';
import TaskForm from './TaskForm';
import TaskList from './TaskList';
import UserList from './UserList';
import { getTasks, getUsers } from '../utils/storage';

import './AdminDashboard.css'

const AdminDashboard = () => {
  const [tasks, setTasks,saveTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [notification, setNotification] = useState('');
  const [selectedTasks, setSelectedTasks,updateTaskStatus] = useState([]);

const handleToggleSelect = (taskId) => {
  setSelectedTasks(prev => 
    prev.includes(taskId) 
      ? prev.filter(id => id !== taskId)
      : [...prev, taskId]
  );
};

const handleBulkComplete = () => {
  selectedTasks.forEach(taskId => {
    updateTaskStatus(taskId, 'Completed');
  });
  setTasks(getTasks());
  setSelectedTasks([]);
  setNotification(`✅ ${selectedTasks.length} tasks marked complete!`);
  setTimeout(() => setNotification(''), 3000);
};

const handleBulkDelete = () => {
  if (window.confirm(`Delete ${selectedTasks.length} tasks?`)) {
    const tasks = getTasks();
    const updatedTasks = tasks.filter(task => !selectedTasks.includes(task.id));
    saveTasks(updatedTasks);
    setTasks(updatedTasks);
    setSelectedTasks([]);
    setNotification(`🗑️ ${selectedTasks.length} tasks deleted!`);
    setTimeout(() => setNotification(''), 3000);
  }
};


{selectedTasks.length > 0 && (
  <div className="bulk-controls">
    <button onClick={handleBulkComplete} className="bulk-btn complete">
      ✅ Complete ({selectedTasks.length})
    </button>
    <button onClick={handleBulkDelete} className="bulk-btn delete">
      🗑️ Delete ({selectedTasks.length})
    </button>
    <button onClick={() => setSelectedTasks([])} className="bulk-btn clear">
      Clear Selection
    </button>
  </div>
)}


  const refreshData = useCallback(() => {
    setTasks(getTasks());
    setUsers(getUsers());
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  const handleTaskCreated = (newTask) => {
    setNotification('✅ Task created successfully!');
    setTasks(prev => [newTask, ...prev]);
    setTimeout(() => setNotification(''), 3000);
  };

  const handleTaskReassigned = (updatedTasks) => {
    setNotification('🔄 Task reassigned successfully!');
    setTasks(updatedTasks);
    setTimeout(() => setNotification(''), 3000);
  };

  const handleDeleteTask = (taskId) => {
  const tasks = getTasks();
  const updatedTasks = tasks.filter(task => task.id !== taskId);
  saveTasks(updatedTasks);
  setTasks(updatedTasks);
  setNotification('🗑️ Task deleted successfully!');
  setTimeout(() => setNotification(''), 3000);
};

  return (
    <div className="admin-dashboard">
      <h1 className="admin-title">🛠️ Admin Dashboard</h1>
      
      {notification && (
        <div className={`notification ${notification.includes('✅') ? 'success' : 
                          notification.includes('🔄') ? 'info' : 'error'}`}>
          {notification}
        </div>
      )}
      
      <TaskForm onTaskCreated={handleTaskCreated} />
      
      <div className="boards">
        <UserList users={users} onTaskReassigned={handleTaskReassigned} />
        <TaskList 
            tasks={tasks} 
            users={users} 
            showDelete={true}
            showBulkActions={true}
            onDeleteTask={handleDeleteTask}
            selectedTasks={selectedTasks}
            onToggleSelect={handleToggleSelect}
         />
      </div>
    </div>
  );
};

export default AdminDashboard;