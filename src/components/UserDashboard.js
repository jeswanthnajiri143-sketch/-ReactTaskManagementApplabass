import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { getTasks, updateTaskStatus } from '../utils/storage';

import './UserDashboard.css';

const UserDashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const userTasks = getTasks().filter(task => task.assigneeId === user.id);
    setTasks(userTasks);
  }, [user]);

  const handleCompleteTask = (taskId) => {
    updateTaskStatus(taskId, 'Completed');
    setMessage('Task marked as completed!');
    setTimeout(() => {
      setMessage('');
      // Refresh tasks
      const updatedTasks = getTasks().filter(task => task.assigneeId === user.id);
      setTasks(updatedTasks);
    }, 1500);
  };

  return (
    <div className="user-dashboard">
      <h2>Welcome, {user.username}!</h2>
      {message && <div className="success">{message}</div>}
      
      <div className="tasks-section">
        <h3>Your Tasks ({tasks.length})</h3>
        {tasks.length === 0 ? (
          <p>No tasks assigned to you.</p>
        ) : (
          <div className="user-tasks">
            {tasks.map(task => (
              <div key={task.id} className="user-task">
                <h4>{task.title}</h4>
                <p>{task.description}</p>
                <div className="task-actions">
                  <span className={`status ${task.status.toLowerCase()}`}>
                    {task.status}
                  </span>
                  {task.status === 'Pending' && (
                    <button 
                      onClick={() => handleCompleteTask(task.id)}
                      className="complete-btn"
                    >
                      Mark Complete
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;