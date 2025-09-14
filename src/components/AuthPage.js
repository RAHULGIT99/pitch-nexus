import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './AuthPage.css';

const AuthPage = ({ handleAuth }) => {
  const [authMode, setAuthMode] = useState('login');
  const [userType, setUserType] = useState('entrepreneur');
  const [error, setError] = useState('');
  const emailRef = useRef();
  const passwordRef = useRef();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const email = emailRef.current.value;
    const password = passwordRef.current.value;
    if (authMode === 'signup') {
      handleAuth(email, password, userType);
    } else {
      handleAuth(email, password, 'entrepreneur'); // Default for login
    }
    navigate('/dashboard');
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>{authMode === 'login' ? 'Welcome Back' : 'Create Your Account'}</h2>
        {authMode === 'signup' && (
          <div className="user-type-selector">
            <button
              type="button"
              onClick={() => setUserType('entrepreneur')}
              className={userType === 'entrepreneur' ? 'active' : ''}
            >
              Entrepreneur
            </button>
            <button
              type="button"
              onClick={() => setUserType('investor')}
              className={userType === 'investor' ? 'active' : ''}
            >
              Investor
            </button>
            <button
              type="button"
              onClick={() => setUserType('mentor')}
              className={userType === 'mentor' ? 'active' : ''}
            >
              Mentor
            </button>
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input ref={emailRef} type="email" required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input ref={passwordRef} type="password" required />
          </div>
          {error && <p className="error">{error}</p>}
          <button type="submit" className="submit-btn">
            {authMode === 'login' ? 'Login' : 'Sign Up'}
          </button>
        </form>
        <p className="switch-mode">
          {authMode === 'login' ? "Don't have an account?" : 'Already have an account?'}
          <button onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}>
            {authMode === 'login' ? 'Sign Up' : 'Login'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthPage;