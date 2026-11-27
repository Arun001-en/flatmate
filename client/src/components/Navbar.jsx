
import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';

import {
  Sparkles,
  MapPin,
  MessageSquare,
  Heart,
  Building,
  Users,
  ShieldCheck,
  Bot,
  LogOut,
  Menu,
  X,
  ChevronDown
} from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { unreadCount } = useData();

  const [menuOpen, setMenuOpen] = useState(false);
  const [roleDropdown, setRoleDropdown] = useState(false);

  const navigate = useNavigate();

  const isGuest = !user || user.role === 'guest';

  const links = [
    { to: '/matches', label: 'AI Matches', icon: Sparkles },
    { to: '/flats', label: 'Flats & PGs', icon: Building },
    { to: '/map', label: 'Map View', icon: MapPin },
    {
      to: '/chat',
      label: 'Chat',
      icon: MessageSquare,
      badge: unreadCount
    },
    { to: '/saved', label: 'Saved', icon: Heart },
    { to: '/ai-hub', label: 'AI Tools', icon: Bot }
  ];

  // Show owner-specific navigation
  if (user?.role === 'owner') {
    links.push({
      to: '/my-properties',
      label: 'My Properties',
      icon: Building
    });
  }

  // Admin navigation
  if (user?.role === 'admin') {
    links.push({
      to: '/admin',
      label: 'Admin Panel',
      icon: ShieldCheck
    });
  }

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    setRoleDropdown(false);
    navigate('/');
  };

  const openRegistration = (role) => {
    setRoleDropdown(false);
    setMenuOpen(false);
    navigate(`/auth?mode=signup&role=${role}`);
  };

  const closeMobileMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="fm-nav">
      <style>{`
        .fm-nav {
          position: sticky;
          top: 0;
          z-index: 50;
          background: rgba(10, 13, 20, 0.88);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border-bottom: 1px solid var(--border-subtle);
        }

        .fm-nav-wrap {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 20px;
          height: 72px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .fm-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: var(--font-display);
          font-weight: 800;
          font-size: 22px;
          color: #FFFFFF;
          text-decoration: none;
          letter-spacing: -0.02em;
        }

        .fm-brand-tag {
          font-size: 10px;
          background: rgba(255, 90, 60, 0.15);
          color: #FF735A;
          border: 1px solid rgba(255, 90, 60, 0.3);
          padding: 2px 6px;
          border-radius: 6px;
          font-weight: 700;
          margin-left: 4px;
        }

        .fm-mark {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: linear-gradient(135deg, #FF5A3C, #E03E22);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 15px rgba(255, 90, 60, 0.4);
          color: #FFF;
        }

        .fm-links {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .fm-link {
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 8px 14px;
          border-radius: 999px;
          font-size: 13.5px;
          font-weight: 600;
          text-decoration: none;
          color: var(--text-muted);
          transition: all 0.2s ease;
          position: relative;
          white-space: nowrap;
        }

        .fm-link:hover {
          color: #FFFFFF;
          background: rgba(255, 255, 255, 0.06);
        }

        .fm-link.active {
          color: #FFFFFF;
          background: rgba(255, 90, 60, 0.18);
          border: 1px solid rgba(255, 90, 60, 0.3);
        }

        .fm-badge {
          background: var(--accent-primary);
          color: #FFF;
          font-size: 10px;
          font-weight: 800;
          padding: 1px 6px;
          border-radius: 999px;
        }

        .role-selector {
          position: relative;
        }

        .role-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          background: rgba(255, 255, 255, 0.07);
          border: 1px solid var(--border-subtle);
          color: #FFF;
          padding: 6px 12px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          text-decoration: none;
          white-space: nowrap;
        }

        .role-btn:hover {
          background: rgba(255, 255, 255, 0.12);
        }

        .role-dropdown {
          position: absolute;
          top: 42px;
          right: 0;
          background: #121824;
          border: 1px solid var(--border-subtle);
          border-radius: 12px;
          width: 205px;
          padding: 6px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.5);
          z-index: 100;
        }

        .role-opt {
          width: 100%;
          text-align: left;
          padding: 10px 12px;
          background: transparent;
          border: none;
          color: var(--text-muted);
          font-size: 13px;
          font-weight: 600;
          border-radius: 8px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .role-opt:hover {
          background: rgba(255, 90, 60, 0.15);
          color: #FFF;
        }

        .fm-avatar-wrap {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .fm-auth-btns {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .fm-burger {
          display: none;
          background: none;
          border: none;
          color: #FFF;
          cursor: pointer;
        }

        .fm-mobile-menu {
          display: none;
          flex-direction: column;
          padding: 16px 20px;
          background: #0A0D14;
          border-bottom: 1px solid var(--border-subtle);
        }

        .fm-mobile-menu.open {
          display: flex;
        }

        .fm-mobile-action {
          background: none;
          border: none;
          text-align: left;
          cursor: pointer;
          width: 100%;
        }

        @media (max-width: 920px) {
          .fm-links {
            display: none;
          }

          .fm-burger {
            display: block;
          }
        }

        @media (max-width: 560px) {
          .role-selector {
            display: none;
          }

          .fm-brand {
            font-size: 19px;
          }

          .fm-brand-tag {
            display: none;
          }

          .fm-nav-wrap {
            padding: 0 12px;
          }
        }
      `}</style>

      <div className="fm-nav-wrap">

        {/* BRAND */}
        <NavLink to="/" className="fm-brand">
          <span className="fm-mark">
            <Sparkles size={20} />
          </span>

          FlatMate

          <span className="fm-brand-tag">
            Greater Noida
          </span>
        </NavLink>

        {/* DESKTOP NAVIGATION */}
        <nav className="fm-links">
          {links.map((link) => {
            const Icon = link.icon;

            return (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `fm-link${isActive ? ' active' : ''}`
                }
              >
                <Icon size={16} />

                {link.label}

                {link.badge > 0 && (
                  <span className="fm-badge">
                    {link.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* ACCOUNT ACTIONS */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px'
        }}>

          {/* GUEST REGISTRATION ROLE SELECTOR */}
          {isGuest && (
            <div className="role-selector">

              <button
                type="button"
                className="role-btn"
                onClick={() => setRoleDropdown((v) => !v)}
              >
                <span style={{ color: '#FF735A' }}>
                  Create Account
                </span>

                <ChevronDown size={14} />
              </button>

              {roleDropdown && (
                <div className="role-dropdown">

                  <div style={{
                    fontSize: '11px',
                    color: '#6B7280',
                    padding: '6px 10px',
                    textTransform: 'uppercase',
                    fontWeight: 700
                  }}>
                    Register as
                  </div>

                  <button
                    type="button"
                    className="role-opt"
                    onClick={() => openRegistration('user')}
                  >
                    <Users size={15} />
                    Student / Roommate
                  </button>

                  <button
                    type="button"
                    className="role-opt"
                    onClick={() => openRegistration('owner')}
                  >
                    <Building size={15} />
                    Property Owner
                  </button>

                </div>
              )}
            </div>
          )}

          {/* LOGGED-IN USER */}
          {!isGuest ? (
            <div className="fm-avatar-wrap">

              <NavLink
                to="/profile"
                title="My Profile"
                className="role-btn"
              >
                {user.name?.split(' ')[0] || 'Profile'}
              </NavLink>

              <button
                type="button"
                className="role-btn"
                onClick={handleLogout}
              >
                <LogOut size={14} />
                Logout
              </button>

            </div>
          ) : (

            /* GUEST LOGIN / SIGNUP */
            <div className="fm-auth-btns">

              <NavLink
                to="/auth"
                className="role-btn"
              >
                Sign In
              </NavLink>

              <NavLink
                to="/auth?mode=signup&role=user"
                className="btn btn-primary"
                style={{
                  padding: '8px 16px',
                  fontSize: '13px',
                  whiteSpace: 'nowrap'
                }}
              >
                Sign Up
              </NavLink>

            </div>
          )}

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            className="fm-burger"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation"
          >
            {menuOpen
              ? <X size={24} />
              : <Menu size={24} />
            }
          </button>

        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      <div className={`fm-mobile-menu ${menuOpen ? 'open' : ''}`}>

        {links.map((link) => {
          const Icon = link.icon;

          return (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `fm-link${isActive ? ' active' : ''}`
              }
              onClick={closeMobileMenu}
              style={{
                marginBottom: '8px',
                padding: '10px 16px'
              }}
            >
              <Icon size={18} />

              {link.label}

              {link.badge > 0 && (
                <span className="fm-badge">
                  {link.badge}
                </span>
              )}
            </NavLink>
          );
        })}

        {/* MOBILE GUEST OPTIONS */}
        {isGuest ? (
          <>
            <div style={{
              color: '#6B7280',
              fontSize: '11px',
              fontWeight: 700,
              padding: '12px 16px 6px'
            }}>
              CREATE ACCOUNT
            </div>

            <button
              className="fm-link fm-mobile-action"
              onClick={() => openRegistration('user')}
              style={{ padding: '10px 16px', marginBottom: '8px' }}
            >
              <Users size={18} />
              Student / Roommate
            </button>

            <button
              className="fm-link fm-mobile-action"
              onClick={() => openRegistration('owner')}
              style={{ padding: '10px 16px', marginBottom: '8px' }}
            >
              <Building size={18} />
              Property Owner
            </button>

            <NavLink
              to="/auth"
              className="fm-link"
              onClick={closeMobileMenu}
              style={{ padding: '10px 16px', marginBottom: '8px' }}
            >
              Sign In
            </NavLink>

            <NavLink
              to="/auth?mode=signup&role=user"
              className="fm-link"
              onClick={closeMobileMenu}
              style={{ padding: '10px 16px' }}
            >
              Sign Up
            </NavLink>
          </>
        ) : (

          /* MOBILE LOGGED-IN OPTIONS */
          <>
            <NavLink
              to="/profile"
              className="fm-link"
              onClick={closeMobileMenu}
              style={{
                marginBottom: '8px',
                padding: '10px 16px'
              }}
            >
              My Profile
            </NavLink>

            <button
              type="button"
              className="fm-link fm-mobile-action"
              onClick={handleLogout}
              style={{
                padding: '10px 16px'
              }}
            >
              <LogOut size={18} />
              Logout
            </button>
          </>
        )}

      </div>
    </header>
  );
}
