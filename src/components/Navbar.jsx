import React, { useState } from 'react';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { BrandLogoMark } from './Icons';
import { navLinks, profileData } from '../data/portfolioData';

export default function Navbar({ activeSection, theme, onToggleTheme, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="site-header">
      <div className="container">
        <nav className="nav-pill" aria-label="Primary Navigation">
          <a
            href="#home"
            className="nav-brand"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
          >
            <BrandLogoMark size={32} />
            <span>{profileData.brand}</span>
          </a>

          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={activeSection === link.id ? 'nav-link active' : 'nav-link'}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>

            <a
              href="#contact"
              className="nav-cta-btn"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact');
              }}
            >
              Let&apos;s Talk
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>

        {mobileOpen && (
          <div className="mobile-drawer" role="dialog" aria-label="Mobile Navigation">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={activeSection === link.id ? 'mobile-link active' : 'mobile-link'}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="mobile-cta"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact');
              }}
            >
              Let&apos;s Talk
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
