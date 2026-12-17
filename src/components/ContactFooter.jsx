import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CONTACT_LINKS, PROFILE } from '../data/portfolio';
import { Magnetic } from './CustomCursor';

const EASE = [0.22, 1, 0.36, 1];

function ChannelIcon({ id }) {
  switch (id) {
    case 'whatsapp':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      );
    case 'email':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="M4 7l8 6 8-6" />
        </svg>
      );
    case 'github':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M8 11v5M8 8v.01M12 16v-5c0-1 .8-2 2-2s2 1 2 2v5" />
        </svg>
      );
    case 'resume':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
          <path d="M14 3v5h5M12 12v5M9.5 14.5L12 17l2.5-2.5" />
        </svg>
      );
    default:
      return null;
  }
}

function ConnectionDiagram({ shouldReduceMotion }) {
  return (
    <motion.div
      className="contact-diagram-wrap"
      initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, ease: EASE }}
      aria-hidden="true"
    >
      <svg className="contact-diagram-svg" viewBox="0 0 360 280" fill="none">
        <circle cx="180" cy="140" r="110" stroke="rgba(168, 201, 240, 0.1)" strokeDasharray="4 8" />
        <circle cx="180" cy="140" r="76" stroke="rgba(81, 70, 117, 0.26)" />
        <circle cx="180" cy="140" r="42" stroke="rgba(168, 201, 240, 0.24)" strokeDasharray="2 6" />
        <path d="M40 140 H138 M222 140 H320 M180 28 V98 M180 182 V252" stroke="rgba(168, 201, 240, 0.16)" />
        <circle cx="180" cy="140" r="10" fill="#101827" stroke="#A8C9F0" strokeWidth="1.5" />
        <circle cx="180" cy="140" r="3.5" fill="#E1EDFF" />
        <circle cx="70" cy="140" r="3" fill="#A8C9F0" />
        <circle cx="290" cy="140" r="3" fill="#A8C9F0" />
        <circle cx="180" cy="64" r="3" fill="#8BB8EE" />
        <circle cx="180" cy="216" r="3" fill="#514675" />
      </svg>
    </motion.div>
  );
}

export function ContactFooter() {
  const shouldReduceMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (!navigator.clipboard?.writeText) return;
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer id="contact" className="contact-footer" aria-labelledby="contact-heading">
      <div className="contact-atmosphere" aria-hidden="true" />

      <div className="contact-container">
        {/* ZONE A — Establish Connection */}
        <div className="contact-zone-a">
          <motion.div
            className="contact-intro"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.72, ease: EASE }}
          >
            <span className="contact-eyebrow">ESTABLISH CONNECTION</span>
            <h2 id="contact-heading" className="contact-headline">
              <span className="contact-headline-top">Have a problem</span>
              <span className="contact-headline-accent">worth solving?</span>
            </h2>
            <p className="contact-lead">Let&apos;s turn ideas into something meaningful.</p>

            <div className="contact-actions">
              <Magnetic strength={0.2}>
                <a
                  href={PROFILE.gmailCompose}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Send Email
                </a>
              </Magnetic>

              <Magnetic strength={0.2}>
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFilename}
                  className="btn-secondary"
                >
                  <span>Download Resume</span>
                </a>
              </Magnetic>
            </div>

            <div className="contact-email-fallback">
              <button
                type="button"
                className="contact-copy-btn"
                onClick={handleCopyEmail}
              >
                {copied ? 'Copied!' : `Copy Email (${PROFILE.email})`}
              </button>
              <span className="contact-fallback-sep" aria-hidden="true">·</span>
              <a href={PROFILE.mailto} className="contact-mailto-link">
                Default Mail App
              </a>
              <span className="sr-only" aria-live="polite">
                {copied ? 'Email address copied to clipboard.' : ''}
              </span>
            </div>

            <p className="contact-location">Tanta, Egypt</p>
          </motion.div>

          <ConnectionDiagram shouldReduceMotion={shouldReduceMotion} />
        </div>

        {/* ZONE B — Communication Channels */}
        <div className="contact-channels" role="navigation" aria-label="Communication channels">
          {CONTACT_LINKS.map((item, idx) => (
            <motion.a
              key={item.id}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              download={item.download || undefined}
              className={`contact-channel contact-channel-${item.id}`}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.06, ease: EASE }}
            >
              <div className="contact-channel-top">
                <span className="contact-channel-num">{item.num}</span>
                <span className="contact-channel-icon">
                  <ChannelIcon id={item.id} />
                </span>
              </div>
              <div className="contact-channel-body">
                <span className="contact-channel-name">{item.name}</span>
                <span className="contact-channel-label">{item.label}</span>
              </div>
              <span className="contact-channel-arrow" aria-hidden="true">
                ↗
              </span>
            </motion.a>
          ))}
        </div>

        {/* ZONE C — Signature Finale */}
        <div className="footer-signature-zone">
          <div className="footer-signature-edge">
            <div className="footer-pixel-me" aria-hidden="true">
              <img
                src="/assets/pixel-me-sleep.webp"
                alt=""
                className="footer-pixel-me-img"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          <motion.div
            className="footer-signature-wrap"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: EASE }}
          >
            <p className="footer-signature" aria-label="Mohamed Elsaadany">
              MOHAMED ELSAADANY
            </p>
          </motion.div>

          <div className="footer-bottom-bar">
            <p className="footer-copy">
              &copy; {currentYear} Mohamed Elsaadany &middot; Designed with purpose.
            </p>
            <a href="#top" className="footer-back-top">
              <span>Back to top</span>
              <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
