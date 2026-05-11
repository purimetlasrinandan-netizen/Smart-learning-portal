import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!isAuthenticated) return null;

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="nav-brand">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
          </svg>
          Smart Learning Portal
        </Link>
        <div className="nav-links">
          <button onClick={toggleTheme} className="btn btn-outline" style={{ padding: '0.25rem', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }} title="Toggle Theme">
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
          <span className="text-muted">
            Welcome, <strong>{user?.name}</strong> ({user?.role})
          </span>
          {user?.role === 'teacher' ? (
            <Link to="/teacher/dashboard" className="nav-link">Dashboard</Link>
          ) : (
            <Link to="/student/dashboard" className="nav-link">Dashboard</Link>
          )}
          <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
