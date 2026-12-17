import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';
import { Magnetic } from './CustomCursor';

const EASE = [0.22, 1, 0.36, 1];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.header
      className="nav-wrapper"
      initial={shouldReduceMotion ? false : { opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: EASE }}
    >
      <nav className="nav-bar" aria-label="Primary navigation">
        <a href="#top" className="nav-brand">
          <span className="nav-monogram" aria-hidden="true">
            {PROFILE.monogram}
          </span>
          <span className="nav-name">{PROFILE.name}</span>
        </a>

        <ul className="nav-links">
          {NAV_ITEMS.map((item) => (
            <li key={item.label} className="nav-link-item">
              {item.available ? (
                <a href={item.href} className="nav-link-btn">
                  {item.label}
                </a>
              ) : (
                <>
                  <button
                    type="button"
                    className="nav-link-btn"
                    aria-disabled="true"
                    title={`${item.label} — Coming in Phase 2`}
                  >
                    {item.label}
                  </button>
                  <span className="nav-link-tooltip" role="tooltip">
                    Coming in Phase 2
                  </span>
                </>
              )}
            </li>
          ))}
        </ul>

        <div className="nav-cta-desktop">
          <Magnetic strength={0.22}>
            <a href="#contact" className="nav-cta">
              Let&apos;s Talk
            </a>
          </Magnetic>
        </div>

        <button
          type="button"
          className="nav-mobile-toggle"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            {mobileOpen ? (
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {mobileOpen && (
        <div className="nav-mobile-drawer">
          <ul className="nav-mobile-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                {item.available ? (
                  <a
                    href={item.href}
                    className="nav-mobile-link"
                    onClick={() => setMobileOpen(false)}
                  >
                    <span>{item.label}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    className="nav-mobile-link"
                    aria-disabled="true"
                  >
                    <span>{item.label}</span>
                    <span className="nav-mobile-badge">Phase 2</span>
                  </button>
                )}
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="btn-primary"
            style={{ width: '100%' }}
            onClick={() => setMobileOpen(false)}
          >
            Let&apos;s Talk
          </a>
        </div>
      )}
    </motion.header>
  );
}
