import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import Button from '../../common/Button/Button';
import { useAuth } from '../../../hooks/useAuth';
import logoImg from '../../../assets/images/logo.png';
import './Navbar.css';

const Navbar = ({ onLoginClick }) => {
  const location = useLocation();
  const currentPath = location.pathname;
  const { isAuthenticated, member, logout } = useAuth();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Courses', path: '/courses' },
    { name: 'Tutors', path: '/tutors' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Contact Us', path: '/contact' },
  ];

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };
    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [isDropdownOpen]);

  const displayName =
    member?.contact?.firstName ||
    member?.profile?.nickname ||
    member?.loginEmail?.split('@')[0] ||
    'Account';

  return (
    <header className="navbar-wrapper">
      <nav className="navbar-container" aria-label="Main Navigation">
        {/* Brand Logo */}
        <Link to="/" className="navbar-brand">
          <div className="navbar-logo-icon">
            <img src={logoImg} alt="Learn to Shine" className="navbar-logo-img" />
          </div>
          <span className="navbar-brand-name">Learn to Shine</span>
        </Link>

        {/* Center Links */}
        <ul className="navbar-nav">
          {navLinks.map((link) => {
            const isActive = currentPath === link.path || (link.path === '/' && currentPath === '');
            return (
              <li key={link.name} className="navbar-item">
                <Link
                  to={link.path}
                  className={`navbar-link ${isActive ? 'active' : ''}`}
                >
                  {link.name}
                </Link>
                {isActive && <span className="navbar-active-dot" />}
              </li>
            );
          })}
        </ul>

        {/* Right CTA (Auth State Reactive) */}
        <div className="navbar-actions">
          {isAuthenticated ? (
            <div className="navbar-user-menu-wrapper" ref={dropdownRef}>
              <button
                type="button"
                className="navbar-user-btn"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                aria-expanded={isDropdownOpen}
              >
                <div className="navbar-user-avatar">
                  {displayName.charAt(0).toUpperCase()}
                </div>
                <span className="navbar-user-name">{displayName}</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{
                    transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.15s ease',
                  }}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {isDropdownOpen && (
                <div className="navbar-dropdown-menu">
                  <div className="navbar-dropdown-header">
                    <span className="navbar-dropdown-email">
                      {member?.loginEmail || ''}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="navbar-dropdown-item navbar-logout-btn"
                    onClick={() => {
                      setIsDropdownOpen(false);
                      logout();
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                      <polyline points="16 17 21 12 16 7" />
                      <line x1="21" y1="12" x2="9" y2="12" />
                    </svg>
                    <span>Log Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Button
              variant="login"
              onClick={onLoginClick}
              icon={
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M6 20v-1a6 6 0 0 1 12 0v1" />
                </svg>
              }
            >
              Log In
            </Button>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
