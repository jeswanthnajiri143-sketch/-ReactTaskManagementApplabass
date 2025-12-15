import React, { useEffect } from 'react';
import { useAuth } from './contexts/AuthContext';
import LoginForm from './components/LoginForm';
import AdminDashboard from './components/AdminDashboard';
import UserDashboard from './components/UserDashboard';
import './App.css';

function App() {
  const { user, logout } = useAuth();

  return (
    <div className="App">
      <header>
        <h1 className='form-title'>Task Management</h1>
        {user && (
          <button onClick={logout} className='loginout-button'>Logout ({user.username})</button>
        )}
      </header>
      
      {!user ? (
        <LoginForm />
      ) : user.role === 'admin' ? (
        <AdminDashboard />
      ) : (
        <UserDashboard />
      )}
    </div>
  );
}

export default App;
