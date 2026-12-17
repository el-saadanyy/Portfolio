import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CREDENTIAL_ITEMS } from '../data/portfolio';

const EASE = [0.22, 1, 0.36, 1];

function CredentialVisual({ item }) {
  if (item.certificateImage) {
    return (
      <div className="roadmap-thumb-wrap">
        <img
          src={item.certificateImage}
          alt={`${item.title} — ${item.organization}`}
          className="roadmap-thumb-img"
          loading="lazy"
          decoding="async"
        />
      </div>
    );
  }

  if (item.type === 'education') {
    return (
      <div className="roadmap-graphic" aria-hidden="true">
        <svg className="roadmap-svg" viewBox="0 0 180 68" fill="none">
          <path d="M90 12 L144 30 L90 48 L36 30 Z" stroke="currentColor" strokeOpacity="0.45" fill="currentColor" fillOpacity="0.08" />
          <path d="M54 37 V50 C54 54 70 58 90 58 C110 58 126 54 126 50 V37" stroke="currentColor" strokeOpacity="0.35" />
          <line x1="144" y1="30" x2="144" y2="48" stroke="currentColor" strokeOpacity="0.45" />
          <circle cx="90" cy="30" r="3" fill="currentColor" fillOpacity="0.65" />
        </svg>
      </div>
    );
  }

  return (
    <div className="roadmap-graphic" aria-hidden="true">
      <svg className="roadmap-svg" viewBox="0 0 180 68" fill="none">
        <rect x="26" y="14" width="128" height="40" rx="6" stroke="currentColor" strokeOpacity="0.28" fill="currentColor" fillOpacity="0.05" />
        <line x1="40" y1="28" x2="104" y2="28" stroke="currentColor" strokeOpacity="0.42" strokeWidth="2" />
        <line x1="40" y1="38" x2="86" y2="38" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />
        <circle cx="134" cy="34" r="9" stroke="currentColor" strokeOpacity="0.42" />
        <circle cx="134" cy="34" r="3" fill="currentColor" fillOpacity="0.65" />
      </svg>
    </div>
  );
}

function CertificatePreviewModal({ item, onClose, shouldReduceMotion }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <motion.div
      className="case-modal-backdrop"
      initial={shouldReduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={shouldReduceMotion ? undefined : { opacity: 0 }}
      transition={{ duration: 0.25, ease: EASE }}
      onClick={onClose}
    >
      <motion.div
        className="case-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cert-modal-title"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={shouldReduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.32, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="case-modal-topbar">
          <div>
            <span className="project-category">{item.organization}</span>
            <h3 id="cert-modal-title" className="case-modal-title">
              {item.title}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="case-modal-close"
            onClick={onClose}
            aria-label="Close certificate preview"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <div className="case-modal-scroll">
          {item.certificateImage && (
            <div className="cert-modal-frame">
              <img
                src={item.certificateImage}
                alt={`${item.title} certificate`}
                className="cert-modal-img"
              />
            </div>
          )}
          {item.certificatePdf && (
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <a
                href={item.certificatePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <span>Open PDF</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function EducationCredentials() {
  const shouldReduceMotion = useReducedMotion();
  const lastFocusedRef = useRef(null);
  const [previewItem, setPreviewItem] = useState(null);

  const openPreview = (item) => {
    if (!item.certificateImage) return;
    lastFocusedRef.current = document.activeElement;
    setPreviewItem(item);
  };

  const closePreview = () => {
    setPreviewItem(null);
    lastFocusedRef.current?.focus?.();
  };

  return (
    <section
      id="credentials"
      className="credentials-section"
      aria-labelledby="credentials-heading"
    >
      <div className="credentials-atmosphere" aria-hidden="true" />

      <div className="credentials-container">
        <motion.header
          className="credentials-header"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <div>
            <span className="credentials-eyebrow">EDUCATION &amp; CREDENTIALS</span>
            <h2 id="credentials-heading" className="credentials-title">
              The learning journey.
            </h2>
            <p className="credentials-subtitle">Academic foundations. Technical growth.</p>
          </div>
        </motion.header>

        <div className="roadmap-scroll-viewport">
          <div className="roadmap-canvas">
            {/* Central horizontal engineered path */}
            <div className="roadmap-axis" aria-hidden="true">
              <motion.div
                className="roadmap-axis-line"
                initial={shouldReduceMotion ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.9, ease: EASE }}
              />
            </div>

            <div className="roadmap-items">
              {CREDENTIAL_ITEMS.map((item, idx) => {
                const isTop = idx % 2 === 0;
                const hasPreview = Boolean(item.certificateImage);

                return (
                  <motion.article
                    key={item.id}
                    className={`roadmap-milestone ${isTop ? 'is-top' : 'is-bottom'}`}
                    style={{ '--cred-accent': item.accent }}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: isTop ? -18 : 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.65, delay: idx * 0.08, ease: EASE }}
                  >
                    <div className="roadmap-node" aria-hidden="true">
                      <span className="roadmap-node-core" />
                    </div>
                    <div className="roadmap-stem" aria-hidden="true" />

                    <div className="roadmap-card">
                      <CredentialVisual item={item} />

                      <div className="roadmap-card-meta">
                        <span className="roadmap-date">{item.date}</span>
                        {item.duration && (
                          <span className="roadmap-duration">{item.duration}</span>
                        )}
                        {item.status === 'Ongoing' && (
                          <span className="roadmap-status-ongoing">Ongoing</span>
                        )}
                      </div>

                      <h3 className="roadmap-card-title">{item.title}</h3>
                      <p className="roadmap-card-org">{item.organization}</p>

                      {item.academicStatus && (
                        <p className="roadmap-card-academic">{item.academicStatus}</p>
                      )}

                      {hasPreview && (
                        <button
                          type="button"
                          className="roadmap-preview-trigger"
                          onClick={() => openPreview(item)}
                        >
                          View Certificate →
                        </button>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {previewItem && (
          <CertificatePreviewModal
            item={previewItem}
            onClose={closePreview}
            shouldReduceMotion={shouldReduceMotion}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
