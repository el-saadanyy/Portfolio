import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TECH_STACK } from '../data/portfolio';

const EASE = [0.22, 1, 0.36, 1];

function TechLogo({ id }) {
  switch (id) {
    case 'python':
      return (
        <svg className="marquee-logo" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M11.9 2C8.8 2 9 3.3 9 3.3v1.9h3v.6H7.2S5 5.5 5 8.7s1.9 3.1 1.9 3.1h1.1v-1.5s-.1-1.9 1.9-1.9h3.2s1.8 0 1.8-1.7V3.8S15.2 2 11.9 2zm-1.7 1.1c.3 0 .6.3.6.6s-.3.6-.6.6-.6-.3-.6-.6.3-.6.6-.6z" />
          <path d="M12.1 22c3.1 0 2.9-1.3 2.9-1.3v-1.9h-3v-.6h4.8s2.2.3 2.2-2.9-1.9-3.1-1.9-3.1H16v1.5s.1 1.9-1.9 1.9h-3.2s-1.8 0-1.8 1.7v2.9s-.3 1.8 3 1.8zm1.7-1.1c-.3 0-.6-.3-.6-.6s.3-.6.6-.6.6.3.6.6-.3.6-.6.6z" />
        </svg>
      );
    case 'django':
      return (
        <svg className="marquee-logo" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M10.5 3h2.8v13.2c-1.4.3-2.5.4-3.7.4-3.5 0-5.3-1.6-5.3-4.6 0-2.9 1.9-4.8 4.9-4.8.5 0 .8 0 1.3.2V3zm0 6.7c-.4-.1-.7-.2-1.1-.2-1.6 0-2.5 1-2.5 2.7 0 1.7.9 2.6 2.5 2.6.4 0 .7 0 1.1-.1V9.7zm5.1-2.4h2.8v6.8c0 2.4-.2 3.5-.7 4.5-.5 1-1.2 1.6-2.6 2.3l-2.6-1.2c1.4-.6 2.1-1.2 2.5-2.1.4-.8.5-1.7.5-4.3V7.3zm0-4.3h2.8v2.9h-2.8V3z" />
        </svg>
      );
    case 'react':
      return (
        <svg className="marquee-logo" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'postgresql':
      return (
        <svg className="marquee-logo" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7" ry="3" />
          <path d="M5 6.5v5.5c0 1.66 3.13 3 7 3s7-1.34 7-3V6.5" />
          <path d="M5 12v5.5c0 1.66 3.13 3 7 3s7-1.34 7-3V12" />
        </svg>
      );
    case 'javascript':
      return (
        <svg className="marquee-logo" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M10.5 16.2c0 1.3-.8 2-2 2-.8 0-1.4-.4-1.8-1l1.1-.7c.2.4.4.6.7.6.4 0 .6-.2.6-.9v-4.7h1.4v4.7zm4.8 2c-1.4 0-2.3-.7-2.7-1.6l1.1-.7c.3.5.8.9 1.6.9.7 0 1.1-.3 1.1-.8 0-.6-.4-.8-1.2-1.1l-.4-.2c-1.2-.5-2-1.1-2-2.4 0-1.2.9-2.1 2.3-2.1 1 0 1.8.4 2.3 1.3l-1.1.7c-.3-.5-.6-.7-1.2-.7-.5 0-.9.3-.9.7 0 .5.3.7 1.1 1l.4.2c1.4.6 2.2 1.2 2.2 2.5 0 1.4-1.1 2.3-2.6 2.3z" />
        </svg>
      );
    case 'html5':
      return (
        <svg className="marquee-logo" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3z" />
          <path d="M8 7.5h8l-.3 3H8.5l.3 3.2 3.2.9 3.2-.9.2-2.2" />
        </svg>
      );
    case 'css3':
      return (
        <svg className="marquee-logo" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3z" />
          <path d="M8 7.5h8l-.5 3.5H9.5m6 0l-.4 3.5L12 15.5l-3.1-1-.2-1.5" />
        </svg>
      );
    case 'git':
      return (
        <svg className="marquee-logo" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="6" cy="6" r="2.2" />
          <circle cx="18" cy="8" r="2.2" />
          <circle cx="6" cy="18" r="2.2" />
          <path d="M6 8.2v7.6M8.2 6.4c4.5 0 7.6 1.2 8 1.6" />
        </svg>
      );
    case 'docker':
      return (
        <svg className="marquee-logo" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 13.5h15.5c1.5 0 2.5-.8 3-2-.7-.4-1.6-.4-2.2 0-.2-1.1-.9-1.9-1.8-2.3-.5.8-.5 1.8 0 2.6H3z" />
          <path d="M3 13.5c0 3.6 3 6.5 7.5 6.5 4.9 0 8.5-2.7 9.5-6.5" />
          <rect x="6" y="10" width="2.5" height="2.2" />
          <rect x="9.5" y="10" width="2.5" height="2.2" />
          <rect x="13" y="10" width="2.5" height="2.2" />
          <rect x="9.5" y="6.8" width="2.5" height="2.2" />
        </svg>
      );
    case 'gsap':
      return (
        <svg className="marquee-logo" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3a9 9 0 1 0 9 9h-4.5" />
          <path d="M12 12h4.5v4.5" />
          <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
        </svg>
      );
    default:
      return null;
  }
}

export function TechMarquee() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      className="marquee-section"
      aria-label="Technology stack"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.36, ease: EASE }}
    >
      <div className="marquee-viewport">
        <div className="marquee-track">
          {[0, 1].map((groupIndex) => (
            <div
              key={groupIndex}
              className="marquee-group"
              aria-hidden={groupIndex === 1}
            >
              {TECH_STACK.map((tech) => (
                <div key={`${groupIndex}-${tech.id}`} className="marquee-item">
                  <TechLogo id={tech.id} />
                  <span className="marquee-label">{tech.name}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
