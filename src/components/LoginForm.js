import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

import './LoginForm.css';

const LoginForm = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (login(username, password)) {
      setError('');
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="login-form">
      <h1 className='login-title'>Login</h1>
      <p>Admin: admin/admin123 | User: user1/user123</p>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          className='name-input-field'
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <br />
        <input
          type="password"
          className='name-input-field'
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <br />
        <button type="submit" className='login-button'>Login</button>
      </form>
      {error && <p className="error">{error}</p>}
    </div>
  );
};

export default LoginForm;