import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';

const Header = ({ user, userProfile, handleLogout }) => {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="header">
      <nav className="nav">
        <div className="logo" onClick={() => { navigate(user ? '/dashboard' : '/'); closeMobileMenu(); }}>
          <div className="rocket-icon">🚀</div>
          <span className="logo-text">PitchNexus</span>
        </div>

        {/* Desktop Navigation */}
        <div className="nav-links desktop">
          <Link to="/batches" className="nav-link">
            <span className="nav-icon">🏆</span>
            Batches
          </Link>
          {user ? (
            <>
              {userProfile?.userType === 'entrepreneur' && (
                <Link to="/create-pitch" className="nav-link primary">
                  <span className="nav-icon">✨</span>
                  New Pitch
                </Link>
              )}
              <div className="user-menu">
                <span className="user-name">
                  <span className="user-icon">👤</span>
                  {userProfile?.name}
                </span>
                <button onClick={handleLogout} className="logout-btn">
                  <span className="nav-icon">🚪</span>
                  Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <button onClick={() => navigate('/auth')} className="nav-link login-btn">
                <span className="nav-icon">🔐</span>
                Login
              </button>
              <button onClick={() => navigate('/auth')} className="signup-btn">
                <span className="nav-icon">🌟</span>
                Sign Up
              </button>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className={`mobile-menu-btn ${isMobileMenuOpen ? 'open' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-content">
          <Link to="/batches" className="mobile-nav-link" onClick={closeMobileMenu}>
            <span className="nav-icon">🏆</span>
            Batches
          </Link>
          {user ? (
            <>
              {userProfile?.userType === 'entrepreneur' && (
                <Link to="/create-pitch" className="mobile-nav-link primary" onClick={closeMobileMenu}>
                  <span className="nav-icon">✨</span>
                  New Pitch
                </Link>
              )}
              <div className="mobile-user-info">
                <span className="mobile-user-name">
                  <span className="user-icon">👤</span>
                  {userProfile?.name}
                </span>
                <button onClick={() => { handleLogout(); closeMobileMenu(); }} className="mobile-logout-btn">
                  <span className="nav-icon">🚪</span>
                  Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <button onClick={() => { navigate('/auth'); closeMobileMenu(); }} className="mobile-nav-link login-btn">
                <span className="nav-icon">🔐</span>
                Login
              </button>
              <button onClick={() => { navigate('/auth'); closeMobileMenu(); }} className="mobile-signup-btn">
                <span className="nav-icon">🌟</span>
                Sign Up
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;