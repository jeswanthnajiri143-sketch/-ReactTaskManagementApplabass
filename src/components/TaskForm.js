import React, { useState, useEffect } from 'react';
import { createTask } from '../utils/storage';
import { getUsers } from '../utils/storage';

import './TaskForm.css';

const TaskForm = ({ onTaskCreated }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [assigneeId, setAssigneeId] = useState('');
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    setUsers(getUsers().filter(u => u.role === 'user'));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title && description && assigneeId) {
      const task = createTask(title, description, assigneeId);
      onTaskCreated(task);
      setTitle('');
      setDescription('');
      setAssigneeId('');
      setMessage('Task created successfully!');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  return (
    <div className="task-form">
      <h1 className='create-title'>Create New Task</h1>
      {message && <div className="success">{message}</div>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className='task-field'
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <br />
        <textarea
         className='task-field'
          placeholder="Task Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <br />
        <select
         className='create-button'
          value={assigneeId}
          onChange={(e) => setAssigneeId(e.target.value)}
          required
        >
          <option value="select">Select User</option>
          {users.map(user => (
            <option key={user.id} value={user.id}>
              {user.username}
            </option>
          ))}
        </select>
        <br />
        <button type="submit" className='create-button'>Create Task</button>
      </form>
    </div>
  );
};

export default TaskForm;