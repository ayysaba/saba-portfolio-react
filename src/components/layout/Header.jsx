/* Header — ნავიგაცია, თემის გადამრთველი, ბურგერ მენიუ */
import React, { useState } from 'react';
import { navItems } from '../../data/portfolioData';

const SunIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" />
    <line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" />
    <line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
);

const MoonIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

export default function Header({ theme, onThemeToggle, activeSection, onNavClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isDark = theme === 'dark';

  const handleNavClick = (id) => {
    onNavClick(id);
    setMenuOpen(false);
  };

  return (
    <header id="header">
      <div className="header-top">
        <div className="header-titles">
          <h1>
            <button
              className="brand-link"
              onClick={() => handleNavClick('all')}
              style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', font: 'inherit', color: 'inherit' }}
            >
              საბა მჭედლიშვილი
            </button>
          </h1>
          <p className="subtitle">
            <strong>დამწყები ვებ-დეველოპერი (16 წლის) | Frontend ენთუზიასტი</strong>
          </p>
        </div>

        <div className="header-controls">
          {/* Light / Dark გადამრთველი */}
          <button
            className="theme-toggle-btn"
            type="button"
            aria-label={isDark ? 'Light თემაზე გადართვა' : 'Dark თემაზე გადართვა'}
            title={isDark ? 'Light რეჟიმი' : 'Dark რეჟიმი'}
            onClick={onThemeToggle}
          >
            <span className="theme-icon" style={{ display: 'inline-flex', alignItems: 'center' }}>
              {isDark ? <SunIcon /> : <MoonIcon />}
            </span>
          </button>

          {/* ბურგერ მენიუ (მობილური) */}
          <button
            className={`burger-btn${menuOpen ? ' is-active' : ''}`}
            type="button"
            aria-label={menuOpen ? 'მენიუს დახურვა' : 'მენიუს გახსნა'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(o => !o)}
          >
            <span className="burger-line" />
            <span className="burger-line" />
            <span className="burger-line" />
          </button>
        </div>
      </div>

      {/* ნავიგაცია */}
      <nav id="main-nav" className={menuOpen ? 'is-open' : ''} aria-label="მთავარი ნავიგაცია">
        <ul>
          {navItems.map(item => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`nav-filter-btn${activeSection === item.id ? ' active' : ''}`}
                onClick={(e) => { e.preventDefault(); handleNavClick(item.id); }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

