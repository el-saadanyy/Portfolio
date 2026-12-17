import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EXPERTISE_DOMAINS } from '../data/portfolio';
import { PixelMeDodge } from './PixelMeDodge';

const EASE = [0.22, 1, 0.36, 1];

function DomainIllustration({ id }) {
  switch (id) {
    case 'backend':
      return (
        <svg className="expertise-svg" viewBox="0 0 360 160" fill="none" aria-hidden="true">
          {/* Layered server modules */}
          <rect x="20" y="24" width="110" height="32" rx="6" stroke="rgba(181, 212, 245, 0.35)" fill="rgba(25, 60, 104, 0.25)" />
          <rect x="20" y="66" width="110" height="32" rx="6" stroke="rgba(181, 212, 245, 0.28)" fill="rgba(16, 29, 49, 0.45)" />
          <rect x="20" y="108" width="110" height="32" rx="6" stroke="rgba(181, 212, 245, 0.22)" fill="rgba(16, 29, 49, 0.35)" />
          <circle cx="36" cy="40" r="3" fill="#B5D4F5" />
          <circle cx="36" cy="82" r="3" fill="#6395CF" />
          <circle cx="36" cy="124" r="3" fill="#507FB6" />
          <line x1="48" y1="40" x2="108" y2="40" stroke="rgba(225, 237, 255, 0.28)" strokeWidth="2" />
          <line x1="48" y1="82" x2="96" y2="82" stroke="rgba(225, 237, 255, 0.22)" strokeWidth="2" />
          <line x1="48" y1="124" x2="112" y2="124" stroke="rgba(225, 237, 255, 0.18)" strokeWidth="2" />

          {/* Request routing paths */}
          <path d="M130 40 H190 L215 65 H255" stroke="rgba(181, 212, 245, 0.4)" strokeWidth="1.2" />
          <path d="M130 82 H255" stroke="rgba(99, 149, 207, 0.35)" strokeWidth="1.2" strokeDasharray="4 4" />
          <path d="M130 124 H190 L215 99 H255" stroke="rgba(181, 212, 245, 0.3)" strokeWidth="1.2" />

          {/* Connected application nodes */}
          <rect x="255" y="46" width="84" height="68" rx="10" stroke="rgba(225, 237, 255, 0.36)" fill="rgba(37, 74, 120, 0.28)" />
          <circle cx="297" cy="80" r="14" stroke="rgba(181, 212, 245, 0.45)" strokeDasharray="3 3" />
          <circle cx="297" cy="80" r="5" fill="#E1EDFF" />
        </svg>
      );

    case 'frontend':
      return (
        <svg className="expertise-svg" viewBox="0 0 360 160" fill="none" aria-hidden="true">
          {/* Exploded browser window & stacked UI layers */}
          <rect x="28" y="18" width="210" height="120" rx="8" stroke="rgba(181, 212, 245, 0.24)" fill="rgba(16, 29, 49, 0.35)" />
          <line x1="28" y1="38" x2="238" y2="38" stroke="rgba(181, 212, 245, 0.18)" />
          <circle cx="42" cy="28" r="2.5" fill="rgba(225, 237, 255, 0.45)" />
          <circle cx="52" cy="28" r="2.5" fill="rgba(181, 212, 245, 0.3)" />
          <circle cx="62" cy="28" r="2.5" fill="rgba(181, 212, 245, 0.2)" />

          {/* Elevated component card */}
          <rect x="64" y="48" width="144" height="72" rx="7" stroke="rgba(225, 237, 255, 0.38)" fill="rgba(37, 74, 120, 0.32)" />
          <rect x="78" y="62" width="54" height="8" rx="3" fill="rgba(225, 237, 255, 0.45)" />
          <rect x="78" y="78" width="110" height="6" rx="3" fill="rgba(181, 212, 245, 0.22)" />
          <rect x="78" y="92" width="84" height="6" rx="3" fill="rgba(181, 212, 245, 0.16)" />

          {/* Side component node */}
          <path d="M208 84 H268" stroke="rgba(181, 212, 245, 0.36)" strokeDasharray="4 4" />
          <rect x="268" y="54" width="64" height="60" rx="8" stroke="rgba(181, 212, 245, 0.32)" fill="rgba(25, 60, 104, 0.28)" />
          <path d="M286 78 L278 84 L286 90 M314 78 L322 84 L314 90" stroke="#B5D4F5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'database':
      return (
        <svg className="expertise-svg" viewBox="0 0 300 150" fill="none" aria-hidden="true">
          {/* Abstract relational tables */}
          <rect x="22" y="24" width="96" height="58" rx="7" stroke="rgba(181, 212, 245, 0.34)" fill="rgba(25, 60, 104, 0.25)" />
          <line x1="22" y1="42" x2="118" y2="42" stroke="rgba(181, 212, 245, 0.24)" />
          <circle cx="34" cy="54" r="2.5" fill="#B5D4F5" />
          <line x1="44" y1="54" x2="102" y2="54" stroke="rgba(225, 237, 255, 0.24)" strokeWidth="2" />
          <circle cx="34" cy="68" r="2.5" fill="#6395CF" />
          <line x1="44" y1="68" x2="90" y2="68" stroke="rgba(225, 237, 255, 0.18)" strokeWidth="2" />

          <rect x="182" y="68" width="96" height="58" rx="7" stroke="rgba(181, 212, 245, 0.34)" fill="rgba(16, 29, 49, 0.45)" />
          <line x1="182" y1="86" x2="278" y2="86" stroke="rgba(181, 212, 245, 0.24)" />
          <circle cx="194" cy="98" r="2.5" fill="#B5D4F5" />
          <line x1="204" y1="98" x2="262" y2="98" stroke="rgba(225, 237, 255, 0.24)" strokeWidth="2" />
          <circle cx="194" cy="112" r="2.5" fill="#6395CF" />
          <line x1="204" y1="112" x2="250" y2="112" stroke="rgba(225, 237, 255, 0.18)" strokeWidth="2" />

          {/* Relationship connector */}
          <path d="M118 54 H150 V98 H182" stroke="rgba(225, 237, 255, 0.42)" strokeWidth="1.3" />
          <circle cx="150" cy="76" r="3.5" fill="#E1EDFF" />
        </svg>
      );

    case 'ai-automation':
      return (
        <svg className="expertise-svg" viewBox="0 0 300 150" fill="none" aria-hidden="true">
          {/* Input -> Processing -> Output pipeline */}
          <rect x="20" y="54" width="54" height="42" rx="7" stroke="rgba(181, 212, 245, 0.3)" fill="rgba(16, 29, 49, 0.45)" />
          <rect x="116" y="42" width="68" height="66" rx="10" stroke="rgba(225, 237, 255, 0.4)" fill="rgba(37, 74, 120, 0.32)" />
          <circle cx="150" cy="75" r="14" stroke="rgba(181, 212, 245, 0.45)" />
          <circle cx="150" cy="75" r="4.5" fill="#E1EDFF" />

          <rect x="226" y="28" width="54" height="36" rx="7" stroke="rgba(181, 212, 245, 0.3)" fill="rgba(25, 60, 104, 0.26)" />
          <rect x="226" y="86" width="54" height="36" rx="7" stroke="rgba(181, 212, 245, 0.26)" fill="rgba(16, 29, 49, 0.4)" />

          <path d="M74 75 H116" stroke="rgba(181, 212, 245, 0.42)" strokeWidth="1.3" />
          <path d="M184 64 H204 L212 46 H226" stroke="rgba(181, 212, 245, 0.38)" strokeWidth="1.2" />
          <path d="M184 86 H204 L212 104 H226" stroke="rgba(181, 212, 245, 0.32)" strokeWidth="1.2" strokeDasharray="3 3" />
        </svg>
      );

    case 'deployment':
      return (
        <svg className="expertise-svg" viewBox="0 0 300 150" fill="none" aria-hidden="true">
          {/* Source -> Container -> Deployment */}
          <circle cx="48" cy="75" r="20" stroke="rgba(181, 212, 245, 0.32)" fill="rgba(16, 29, 49, 0.45)" />
          <circle cx="48" cy="75" r="5" fill="#B5D4F5" />

          <rect x="112" y="45" width="76" height="60" rx="8" stroke="rgba(181, 212, 245, 0.36)" fill="rgba(25, 60, 104, 0.28)" />
          <rect x="124" y="57" width="22" height="14" rx="3" stroke="rgba(225, 237, 255, 0.3)" />
          <rect x="152" y="57" width="22" height="14" rx="3" stroke="rgba(225, 237, 255, 0.3)" />
          <rect x="124" y="77" width="50" height="14" rx="3" stroke="rgba(225, 237, 255, 0.22)" />

          <polygon points="252,48 278,63 278,87 252,102 226,87 226,63" stroke="rgba(225, 237, 255, 0.42)" fill="rgba(37, 74, 120, 0.32)" />
          <circle cx="252" cy="75" r="4" fill="#E1EDFF" />

          <path d="M68 75 H112" stroke="rgba(181, 212, 245, 0.4)" strokeWidth="1.3" />
          <path d="M188 75 H226" stroke="rgba(181, 212, 245, 0.4)" strokeWidth="1.3" />
        </svg>
      );

    default:
      return null;
  }
}

function ExpertiseAtmosphere() {
  return (
    <div className="expertise-atmosphere" aria-hidden="true">
      <div className="expertise-bg-lighting" />
      <svg
        className="expertise-bg-blueprint"
        viewBox="0 0 1440 1100"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <g stroke="rgba(181, 212, 245, 0.08)" strokeWidth="1">
          <line x1="80" y1="140" x2="1360" y2="140" strokeDasharray="6 8" />
          <line x1="80" y1="540" x2="1360" y2="540" strokeDasharray="4 10" />
          <line x1="80" y1="940" x2="1360" y2="940" strokeDasharray="6 8" />
          <line x1="220" y1="40" x2="220" y2="1060" />
          <line x1="720" y1="40" x2="720" y2="1060" strokeDasharray="4 8" />
          <line x1="1220" y1="40" x2="1220" y2="1060" />
        </g>
        <g stroke="rgba(99, 149, 207, 0.14)" strokeWidth="1">
          <rect x="140" y="210" width="440" height="260" rx="16" />
          <rect x="860" y="210" width="440" height="260" rx="16" />
          <path d="M720 340 H640 M720 340 H800" />
          <path d="M720 720 H600 M720 720 H840" />
        </g>
        <g fill="rgba(225, 237, 255, 0.28)">
          <circle cx="720" cy="140" r="3" />
          <circle cx="720" cy="340" r="3" />
          <circle cx="720" cy="540" r="3.5" />
          <circle cx="720" cy="720" r="3" />
          <circle cx="220" cy="540" r="3" />
          <circle cx="1220" cy="540" r="3" />
        </g>
      </svg>
    </div>
  );
}

export function EngineeringExpertise() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="expertise"
      className="expertise-section"
      aria-labelledby="expertise-heading"
    >
      <ExpertiseAtmosphere />

      <div className="expertise-container">
        <motion.header
          className="expertise-header"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <div className="expertise-heading-group">
            <span className="expertise-eyebrow">TECHNICAL CAPABILITIES</span>
            <h2 id="expertise-heading" className="expertise-title">
              Engineering Expertise.
            </h2>
            <p className="expertise-subtitle">From interface to infrastructure.</p>
            <p className="expertise-lead">
              Building connected digital experiences through backend systems, interactive
              interfaces, structured data, automation, and deployment.
            </p>
          </div>
        </motion.header>

        <div className="expertise-bento">
          {EXPERTISE_DOMAINS.map((domain, index) => (
            <motion.article
              key={domain.id}
              className={`expertise-card is-${domain.span} ${domain.id === 'deployment' ? 'has-character' : ''}`}
              style={{ '--exp-glow-pos': domain.glowPos }}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: index * 0.06, ease: EASE }}
            >
              {domain.id === 'deployment' && (
                <div className="expertise-pixel-me" aria-hidden="true">
                  <PixelMeDodge maxLeft={44} maxRight={14}>
                    <img
                      src="/assets/pixel-me-talk.webp"
                      alt=""
                      className="expertise-pixel-me-img"
                      loading="lazy"
                      decoding="async"
                    />
                  </PixelMeDodge>
                </div>
              )}
              <div className="expertise-card-glow" aria-hidden="true" />
              <div className="expertise-diagram">
                <DomainIllustration id={domain.id} />
              </div>

              <div className="expertise-card-content">
                <span className="expertise-card-num">{domain.num}</span>
                <h3 className="expertise-card-title">{domain.title}</h3>
                <p className="expertise-card-desc">{domain.description}</p>

                <ul className="expertise-tech-list" aria-label={`${domain.title} technologies`}>
                  {domain.technologies.map((tech) => (
                    <li key={tech} className="expertise-tech-badge">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
