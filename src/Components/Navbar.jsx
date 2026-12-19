import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useChatModal } from '../lib/chatModalContext.js';
import '../Styles/Navbar.css';

const NAV_LINKS = [
  { name: 'Models', path: '/models' },
  { name: 'Features', path: '/features' },
  { name: 'Technology', path: '/technology' },
  { name: 'Pricing', path: '/pricing' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

function SparkMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
      <path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  // The menu is tied to the path it was opened on, so navigating (even with
  // browser back/forward) closes it automatically without an extra effect.
  const [menuState, setMenuState] = useState({ open: false, path: null });
  const location = useLocation();
  const { openChat } = useChatModal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const menuOpen = menuState.open && menuState.path === location.pathname;

  const toggleMenu = () => {
    setMenuState((prev) => {
      const isCurrentlyOpen = prev.open && prev.path === location.pathname;
      return { open: !isCurrentlyOpen, path: location.pathname };
    });
  };

  const closeMenu = () => {
    setMenuState({ open: false, path: null });
  };

  const handleLaunch = () => {
    closeMenu();
    openChat();
  };

  return (
    <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-mark">
            <SparkMark />
          </span>
          <span className="brand-name">
            OpenRent<span className="brand-ai">AI</span>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <span
            className="nav-pay-pill"
            title="Hedera (HBAR) is a supported payment option for the upcoming Crypto Rental Pass (advertisement preview only)"
          >
            <span className="nav-pay-dot" aria-hidden="true" />
            HBAR accepted
          </span>

          <button type="button" className="btn btn-primary btn-sm nav-launch-btn" onClick={handleLaunch}>
            Launch Chat
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>

          <button
            type="button"
            className="nav-burger"
            onClick={toggleMenu}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="18" y1="6" x2="6" y2="18" />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-drawer animate-fade-in">
          <nav className="mobile-links" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) => `mobile-link ${isActive ? 'active' : ''}`}
                onClick={closeMenu}
              >
                {link.name}
              </NavLink>
            ))}
          </nav>
          <div className="mobile-drawer-footer">
            <span className="nav-pay-pill">
              <span className="nav-pay-dot" aria-hidden="true" />
              HBAR accepted · crypto rentals coming soon
            </span>
            <button type="button" className="btn btn-primary full-width" onClick={handleLaunch}>
              Launch Chat
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
