import React, { useContext, useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/auth-context';
import Logo from './Logo';

function Header() {
  const auth = useContext(AuthContext);
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const dropdownRef = useRef(null);

  const isActive = (path) => {
    if (path === '/' && (location.pathname === '/' || location.pathname === '/home')) return true;
    return location.pathname === path;
  };

  // Scroll listener for sticky navbar elevation
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Click outside to close profile dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setProfileDropdownOpen(false);
  };

  return (
    <header className={`share-navbar-sticky ${isScrolled ? 'is-scrolled' : ''}`}>
      <div className="container" style={{ maxWidth: '1240px', padding: isScrolled ? '10px 20px' : '14px 20px', transition: 'padding 0.25s ease' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          
          {/* Brand Logo */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <Logo size={isScrolled ? 38 : 42} showTagline={false} linkTo="/" />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="d-none d-lg-flex" style={{ alignItems: 'center', gap: '4px' }}>
            <Link to="/" className={`share-nav-link ${isActive('/') ? 'active' : ''}`}>
              Home
            </Link>
            <Link to="/donate" className={`share-nav-link ${isActive('/donate') ? 'active' : ''}`}>
              Donate Food
            </Link>
            <Link to="/reqforfood" className={`share-nav-link ${isActive('/reqforfood') ? 'active' : ''}`}>
              Request Food
            </Link>
            <a href="/#how-it-works" className="share-nav-link">
              How It Works
            </a>
            <Link to="/contributors" className={`share-nav-link ${isActive('/contributors') ? 'active' : ''}`}>
              Contributors
            </Link>
            <Link to="/about" className={`share-nav-link ${isActive('/about') ? 'active' : ''}`}>
              About Us
            </Link>
            <Link to="/contact" className={`share-nav-link ${isActive('/contact') ? 'active' : ''}`}>
              Contact
            </Link>
          </nav>

          {/* Desktop Right Actions */}
          <div className="d-none d-lg-flex" style={{ alignItems: 'center', gap: '12px' }}>
            {!auth.isLoggedIn ? (
              <>
                <Link to="/login" className="btn-share btn-share-ghost btn-share-sm">
                  <i className="fas fa-sign-in-alt"></i> Sign In
                </Link>
                <Link to="/signup" className="btn-share btn-share-primary btn-share-sm">
                  <i className="fas fa-user-plus"></i> Get Started
                </Link>
              </>
            ) : (
              <>
                <Link to="/dashboard" className={`share-nav-link ${isActive('/dashboard') ? 'active' : ''}`}>
                  <i className="fas fa-chart-pie" style={{ color: 'var(--primary)' }}></i> Dashboard
                </Link>
                <Link to="/userdonfood" className={`share-nav-link ${isActive('/userdonfood') ? 'active' : ''}`}>
                  <i className="fas fa-hand-holding-heart" style={{ color: 'var(--accent)' }}></i> My Donations
                </Link>
                <Link to="/userrecfood" className={`share-nav-link ${isActive('/userrecfood') ? 'active' : ''}`}>
                  <i className="fas fa-utensils" style={{ color: 'var(--primary)' }}></i> My Requests
                </Link>

                {/* Profile Dropdown Container */}
                <div style={{ position: 'relative' }} ref={dropdownRef}>
                  <button
                    onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      background: profileDropdownOpen ? 'var(--primary-subtle)' : 'var(--primary-light)',
                      border: '1.5px solid var(--primary-subtle)',
                      borderRadius: 'var(--radius-full)',
                      padding: '5px 12px 5px 6px',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      outline: 'none'
                    }}
                    aria-label="User Profile Menu"
                    aria-expanded={profileDropdownOpen}
                  >
                    <div
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        backgroundColor: 'var(--primary)',
                        color: '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 700,
                        fontSize: '14px'
                      }}
                    >
                      {auth.userName ? auth.userName.charAt(0).toUpperCase() : <i className="fas fa-user"></i>}
                    </div>
                    <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--secondary)' }}>
                      {auth.userName ? auth.userName.split(' ')[0] : 'Account'}
                    </span>
                    <i
                      className="fas fa-chevron-down"
                      style={{
                        fontSize: '10px',
                        color: 'var(--text-muted)',
                        transform: profileDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease'
                      }}
                    ></i>
                  </button>

                  {/* Dropdown Menu */}
                  {profileDropdownOpen && (
                    <div
                      className="share-card-static animate-fade-in"
                      style={{
                        position: 'absolute',
                        right: 0,
                        top: 'calc(100% + 8px)',
                        minWidth: '230px',
                        zIndex: 1050,
                        padding: '10px',
                        borderRadius: 'var(--radius-md)',
                        boxShadow: '0 10px 30px rgba(16, 84, 61, 0.15)',
                        border: '1px solid var(--border-light)'
                      }}
                    >
                      <div style={{ padding: '8px 12px', borderBottom: '1px solid var(--border-light)', marginBottom: '8px' }}>
                        <div style={{ fontWeight: 700, color: 'var(--secondary)', fontSize: '0.94rem' }}>
                          {auth.userName || 'Member'}
                        </div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', wordBreak: 'break-all' }}>
                          {auth.userEmail || 'Active User'}
                        </div>
                        <div style={{ marginTop: '6px' }}>
                          <span className="share-badge share-badge-primary" style={{ fontSize: '0.7rem' }}>
                            <i className="fas fa-id-badge" style={{ marginRight: '4px' }}></i>
                            {auth.userType || 'Food Donor'}
                          </span>
                        </div>
                      </div>

                      <Link
                        to="/dashboard"
                        onClick={closeMobileMenu}
                        className="share-nav-link"
                        style={{ width: '100%', borderRadius: '6px', padding: '9px 12px', fontSize: '0.9rem' }}
                      >
                        <i className="fas fa-th-large" style={{ width: '18px', color: 'var(--primary)' }}></i> Dashboard
                      </Link>

                      <Link
                        to="/viewprofile"
                        onClick={closeMobileMenu}
                        className="share-nav-link"
                        style={{ width: '100%', borderRadius: '6px', padding: '9px 12px', fontSize: '0.9rem' }}
                      >
                        <i className="fas fa-id-card" style={{ width: '18px', color: 'var(--primary)' }}></i> View Profile
                      </Link>

                      <Link
                        to="/editprofile"
                        onClick={closeMobileMenu}
                        className="share-nav-link"
                        style={{ width: '100%', borderRadius: '6px', padding: '9px 12px', fontSize: '0.9rem' }}
                      >
                        <i className="fas fa-user-edit" style={{ width: '18px', color: 'var(--primary)' }}></i> Edit Profile
                      </Link>

                      <div style={{ height: '1px', backgroundColor: 'var(--border-light)', margin: '8px 0' }}></div>

                      <button
                        onClick={() => {
                          closeMobileMenu();
                          auth.logout();
                        }}
                        style={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          padding: '9px 12px',
                          border: 'none',
                          background: 'transparent',
                          color: 'var(--danger)',
                          fontSize: '0.9rem',
                          fontWeight: 600,
                          borderRadius: '6px',
                          cursor: 'pointer',
                          textAlign: 'left',
                          transition: 'background-color 0.2s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--danger-bg)'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                      >
                        <i className="fas fa-sign-out-alt" style={{ width: '18px' }}></i> Logout
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Mobile Menu Hamburger Button */}
          <button
            onClick={toggleMobileMenu}
            className="d-lg-none"
            aria-label="Toggle navigation"
            style={{
              background: mobileMenuOpen ? 'var(--primary-light)' : 'transparent',
              border: 'none',
              fontSize: '1.35rem',
              color: 'var(--secondary)',
              cursor: 'pointer',
              padding: '6px 12px',
              borderRadius: 'var(--radius-sm)',
              transition: 'background-color 0.2s'
            }}
          >
            <i className={`fas ${mobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            className="d-lg-none animate-fade-in"
            style={{
              marginTop: '16px',
              paddingTop: '16px',
              borderTop: '1px solid var(--border-light)',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px'
            }}
          >
            <Link to="/" onClick={closeMobileMenu} className={`share-nav-link ${isActive('/') ? 'active' : ''}`}>
              <i className="fas fa-home" style={{ width: '20px' }}></i> Home
            </Link>
            <Link to="/donate" onClick={closeMobileMenu} className={`share-nav-link ${isActive('/donate') ? 'active' : ''}`}>
              <i className="fas fa-hand-holding-heart" style={{ width: '20px', color: 'var(--accent)' }}></i> Donate Food
            </Link>
            <Link to="/reqforfood" onClick={closeMobileMenu} className={`share-nav-link ${isActive('/reqforfood') ? 'active' : ''}`}>
              <i className="fas fa-utensils" style={{ width: '20px', color: 'var(--primary)' }}></i> Request Food
            </Link>
            <a href="/#how-it-works" onClick={closeMobileMenu} className="share-nav-link">
              <i className="fas fa-info-circle" style={{ width: '20px' }}></i> How It Works
            </a>
            <Link to="/contributors" onClick={closeMobileMenu} className={`share-nav-link ${isActive('/contributors') ? 'active' : ''}`}>
              <i className="fas fa-award" style={{ width: '20px' }}></i> Contributors
            </Link>
            <Link to="/about" onClick={closeMobileMenu} className={`share-nav-link ${isActive('/about') ? 'active' : ''}`}>
              <i className="fas fa-users" style={{ width: '20px' }}></i> About Us
            </Link>
            <Link to="/contact" onClick={closeMobileMenu} className={`share-nav-link ${isActive('/contact') ? 'active' : ''}`}>
              <i className="fas fa-envelope" style={{ width: '20px' }}></i> Contact
            </Link>

            <div style={{ height: '1px', backgroundColor: 'var(--border-light)', margin: '8px 0' }}></div>

            {!auth.isLoggedIn ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '6px' }}>
                <Link to="/login" onClick={closeMobileMenu} className="btn-share btn-share-outline" style={{ width: '100%' }}>
                  <i className="fas fa-sign-in-alt"></i> Sign In
                </Link>
                <Link to="/signup" onClick={closeMobileMenu} className="btn-share btn-share-primary" style={{ width: '100%' }}>
                  <i className="fas fa-user-plus"></i> Get Started
                </Link>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <Link to="/dashboard" onClick={closeMobileMenu} className={`share-nav-link ${isActive('/dashboard') ? 'active' : ''}`}>
                  <i className="fas fa-chart-pie" style={{ width: '20px', color: 'var(--primary)' }}></i> Dashboard
                </Link>
                <Link to="/userdonfood" onClick={closeMobileMenu} className={`share-nav-link ${isActive('/userdonfood') ? 'active' : ''}`}>
                  <i className="fas fa-heart" style={{ width: '20px', color: 'var(--accent)' }}></i> My Donations
                </Link>
                <Link to="/userrecfood" onClick={closeMobileMenu} className={`share-nav-link ${isActive('/userrecfood') ? 'active' : ''}`}>
                  <i className="fas fa-clipboard-list" style={{ width: '20px' }}></i> My Requests
                </Link>
                <Link to="/viewprofile" onClick={closeMobileMenu} className={`share-nav-link ${isActive('/viewprofile') ? 'active' : ''}`}>
                  <i className="fas fa-user-circle" style={{ width: '20px' }}></i> Profile Details
                </Link>
                <button
                  onClick={() => {
                    closeMobileMenu();
                    auth.logout();
                  }}
                  className="btn-share btn-share-sm"
                  style={{
                    backgroundColor: 'var(--danger-bg)',
                    color: 'var(--danger)',
                    marginTop: '8px',
                    width: '100%',
                    justifyContent: 'center',
                    fontWeight: 700
                  }}
                >
                  <i className="fas fa-sign-out-alt"></i> Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
