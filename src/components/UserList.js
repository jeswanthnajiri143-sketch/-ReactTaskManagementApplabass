import React from 'react';
import { useDrop } from 'react-dnd';
import { updateTaskAssignee } from '../utils/storage';
import { getTasks } from '../utils/storage';

import './UserList.css'

const UserCard = ({ user, onTaskReassigned }) => {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: 'task',
    drop: (item) => {
      updateTaskAssignee(item.id, user.id);
      // Update parent state instead of reload
      const updatedTasks = getTasks();
      onTaskReassigned(updatedTasks);
    },
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
    }),
  }), [user.id, onTaskReassigned]);

  return (
    <div 
      ref={drop}
      className={`user-card ${isOver ? 'drag-over' : ''}`}
    >
      <div className="user-avatar">👤</div>
      <h1>{user.username}</h1>
      <div className="drop-zone">
        {isOver ? 'Drop here to assign!' : 'Drop tasks here'}
      </div>
      <div className="user-tasks-count">
        Tasks: {getTasks().filter(t => t.assigneeId == user.id).length}
      </div>
    </div>
  );
};

const UserList = ({ users, onTaskReassigned }) => {
  return (
    <div className="user-list">
      <h1>👥 Users ({users.filter(u => u.role === 'user').length})</h1>
      <div className="users-container">
        {users.filter(u => u.role === 'user').map(user => (
          <UserCard 
            key={user.id} 
            user={user} 
            onTaskReassigned={onTaskReassigned}
          />
        ))}
      </div>
    </div>
  );
};

export default UserList;