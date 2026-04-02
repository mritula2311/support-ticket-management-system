import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { isAuthenticated, role, logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="top-nav">
      <div className="top-nav__inner">
        <div className="top-nav__left">
          <div className="top-nav__brand-wrap">
            <Link to="/" className="top-nav__brand">
                SupportTickets
            </Link>
          </div>
          {isAuthenticated && (
            <Link
              to={role === 'AGENT' ? '/agent-dashboard' : '/customer-dashboard'}
              className="top-nav__link"
            >
              Dashboard
            </Link>
          )}
        </div>

        <div className="top-nav__right">
          {isAuthenticated ? (
            <>
              <span className="top-nav__welcome">
                Welcome, <strong>{user?.name}</strong> ({role})
              </span>
              <button onClick={handleLogout} className="btn btn--small btn--primary">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="top-nav__link">
                Login
              </Link>
              <Link to="/register" className="btn btn--small btn--ghost">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
