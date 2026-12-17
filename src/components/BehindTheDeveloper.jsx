import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

const SYSTEM_NODES = [
  { id: 'problem', label: 'PROBLEM', cx: 110, cy: 110, delay: 0.15 },
  { id: 'analysis', label: 'ANALYSIS', cx: 370, cy: 110, delay: 0.3 },
  { id: 'logic', label: 'LOGIC', cx: 370, cy: 330, delay: 0.45 },
  { id: 'solution', label: 'SOLUTION', cx: 110, cy: 330, delay: 0.6 },
];

function SystemThinkingViz({ shouldReduceMotion }) {
  return (
    <div className="mind-viz-wrap" aria-label="System Thinking: Problem, Analysis, Logic, Solution">
      <div className="mind-viz-glow" aria-hidden="true" />
      <svg className="mind-viz-svg" viewBox="0 0 480 440" fill="none">
        <defs>
          <radialGradient id="mindCoreGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#A8C9F0" stopOpacity="0.38" />
            <stop offset="55%" stopColor="#514675" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#101827" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Concentric orbital rings */}
        <circle cx="240" cy="220" r="180" stroke="rgba(168, 201, 240, 0.1)" strokeDasharray="4 8" />
        <circle cx="240" cy="220" r="134" stroke="rgba(81, 70, 117, 0.28)" />
        <circle cx="240" cy="220" r="88" stroke="rgba(168, 201, 240, 0.18)" strokeDasharray="2 6" />
        <circle cx="240" cy="220" r="76" fill="url(#mindCoreGrad)" />

        {/* Progressive connecting paths: PROBLEM -> ANALYSIS -> LOGIC -> SOLUTION */}
        <motion.path
          d="M110 110 L240 220 M370 110 L240 220 M370 330 L240 220 M110 330 L240 220"
          stroke="rgba(168, 201, 240, 0.24)"
          strokeWidth="1.2"
          initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: EASE }}
        />
        <motion.path
          d="M110 110 H370 V330 H110"
          stroke="rgba(168, 201, 240, 0.36)"
          strokeWidth="1.2"
          strokeDasharray="5 6"
          initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.1, delay: 0.15, ease: EASE }}
        />

        {/* Central illuminated core */}
        <circle cx="240" cy="220" r="52" fill="#0C111D" stroke="rgba(168, 201, 240, 0.35)" strokeWidth="1.2" />
        <text
          x="240"
          y="214"
          textAnchor="middle"
          fill="#F2F4F8"
          fontSize="12"
          fontWeight="700"
          letterSpacing="2.4"
        >
          SYSTEM
        </text>
        <text
          x="240"
          y="232"
          textAnchor="middle"
          fill="#A8C9F0"
          fontSize="11"
          fontWeight="600"
          letterSpacing="2"
        >
          THINKING
        </text>

        {/* Four connected nodes */}
        {SYSTEM_NODES.map((node) => (
          <motion.g
            key={node.id}
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: node.delay, ease: EASE }}
          >
            <rect
              x={node.cx - 52}
              y={node.cy - 18}
              width="104"
              height="36"
              rx="8"
              fill="#0D1322"
              stroke="rgba(168, 201, 240, 0.3)"
            />
            <circle cx={node.cx - 34} cy={node.cy} r="3" fill="#A8C9F0" />
            <text
              x={node.cx + 6}
              y={node.cy + 4}
              textAnchor="middle"
              fill="#F2F4F8"
              fontSize="10.5"
              fontWeight="700"
              letterSpacing="1.4"
            >
              {node.label}
            </text>
          </motion.g>
        ))}
      </svg>
    </div>
  );
}

export function BehindTheDeveloper() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="mind-section"
      aria-labelledby="mind-heading"
    >
      <div className="mind-atmosphere" aria-hidden="true" />

      <div className="mind-container">
        {/* ZONE A — Cinematic Split Composition */}
        <div className="mind-zone-a">
          <motion.div
            className="mind-hero-text"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: EASE }}
          >
            <span className="mind-eyebrow">BEHIND THE DEVELOPER</span>
            <h2 id="mind-heading" className="mind-headline">
              <span className="mind-headline-top">I don&apos;t just write code.</span>
              <span className="mind-headline-accent">I solve problems.</span>
            </h2>
            <p className="mind-lead">
              I&apos;m fascinated by the logic behind systems, the problems hidden beneath
              their surface, and the thinking that turns complexity into practical
              solutions.
            </p>
          </motion.div>

          <SystemThinkingViz shouldReduceMotion={shouldReduceMotion} />
        </div>

        {/* ZONE B — Identity and Mindset */}
        <div className="mind-zone-b">
          <motion.article
            className="mind-col-identity"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <span className="mind-chapter-tag">01 / WHO I AM</span>
            <p className="mind-body-text">
              I&apos;m a fourth-year Business Information Systems student at Tanta
              University, exploring the intersection of software engineering and
              business logic.
            </p>
            <p className="mind-body-text">
              My development journey combines full-stack web development with an
              interest in understanding how applications, data, and business processes
              work together.
            </p>
            <p className="mind-edu-line">
              Business Information Systems · Tanta University · Expected 2027
            </p>
          </motion.article>

          <motion.article
            className="mind-col-mindset"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
          >
            <span className="mind-chapter-tag">02 / HOW I THINK</span>
            <p className="mind-mindset-lead">
              Understand the problem before writing the solution.
            </p>
            <p className="mind-body-text">
              I enjoy solving problems, especially the ones hidden beneath the surface of
              a system. What interests me most is understanding why something fails,
              investigating its root cause, and finding a practical solution rather than
              simply fixing the visible symptom.
            </p>
            <p className="mind-body-text">
              I&apos;m particularly drawn to application logic, business rules, and the
              decisions that shape how a system behaves.
            </p>
          </motion.article>
        </div>

        {/* ZONE C — Cinematic Architecture Finale */}
        <motion.footer
          className="mind-zone-c"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.75, ease: EASE }}
        >
          <div className="mind-finale-glow" aria-hidden="true" />

          <div className="mind-direction-top">
            <span className="mind-chapter-tag">03 / WHAT I&apos;M BUILDING TOWARD</span>
            <h3 className="mind-direction-title">
              <span className="mind-direction-top-line">Building systems</span>
              <span className="mind-direction-accent-line">that make sense.</span>
            </h3>
            <p className="mind-direction-text">
              I&apos;m working toward becoming a developer who can approach complex
              problems with structured thinking and turn them into reliable,
              maintainable software that makes sense from both an engineering and a
              business perspective.
            </p>
          </div>

          <div className="mind-pillars">
            <motion.div
              className="mind-pillar"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
            >
              <svg className="mind-pillar-svg" viewBox="0 0 120 64" fill="none" aria-hidden="true">
                <rect x="24" y="10" width="72" height="12" rx="3" stroke="rgba(168, 201, 240, 0.4)" fill="rgba(16, 24, 39, 0.6)" />
                <rect x="24" y="26" width="72" height="12" rx="3" stroke="rgba(168, 201, 240, 0.3)" fill="rgba(16, 24, 39, 0.5)" />
                <rect x="24" y="42" width="72" height="12" rx="3" stroke="rgba(168, 201, 240, 0.22)" fill="rgba(16, 24, 39, 0.4)" />
                <circle cx="34" cy="16" r="2" fill="#A8C9F0" />
                <circle cx="34" cy="32" r="2" fill="#8BB8EE" />
                <circle cx="34" cy="48" r="2" fill="#514675" />
                <line x1="42" y1="16" x2="84" y2="16" stroke="rgba(168, 201, 240, 0.28)" />
                <line x1="42" y1="32" x2="76" y2="32" stroke="rgba(168, 201, 240, 0.22)" />
              </svg>
              <h4 className="mind-pillar-title">RELIABLE SYSTEMS</h4>
              <p className="mind-pillar-sub">Built to work.</p>
            </motion.div>

            <motion.div
              className="mind-pillar"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.16, ease: EASE }}
            >
              <svg className="mind-pillar-svg" viewBox="0 0 120 64" fill="none" aria-hidden="true">
                <rect x="20" y="14" width="34" height="24" rx="4" stroke="rgba(168, 201, 240, 0.36)" fill="rgba(41, 62, 96, 0.25)" />
                <rect x="66" y="14" width="34" height="24" rx="4" stroke="rgba(168, 201, 240, 0.36)" fill="rgba(41, 62, 96, 0.25)" />
                <rect x="43" y="34" width="34" height="20" rx="4" stroke="rgba(168, 201, 240, 0.48)" fill="rgba(81, 70, 117, 0.24)" />
                <path d="M54 26 H66 M37 38 V44 H43 M83 38 V44 H77" stroke="rgba(168, 201, 240, 0.35)" />
              </svg>
              <h4 className="mind-pillar-title">MAINTAINABLE ARCHITECTURE</h4>
              <p className="mind-pillar-sub">Built to evolve.</p>
            </motion.div>

            <motion.div
              className="mind-pillar"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.24, ease: EASE }}
            >
              <svg className="mind-pillar-svg" viewBox="0 0 120 64" fill="none" aria-hidden="true">
                <circle cx="60" cy="32" r="20" stroke="rgba(168, 201, 240, 0.22)" strokeDasharray="3 4" />
                <circle cx="60" cy="32" r="11" stroke="rgba(168, 201, 240, 0.42)" />
                <circle cx="60" cy="32" r="3.5" fill="#A8C9F0" />
                <path d="M24 32 H45 M75 32 H96" stroke="rgba(168, 201, 240, 0.36)" />
              </svg>
              <h4 className="mind-pillar-title">PRACTICAL SOLUTIONS</h4>
              <p className="mind-pillar-sub">Built with purpose.</p>
            </motion.div>
          </div>

          <svg className="mind-converge-svg" viewBox="0 0 900 44" fill="none" aria-hidden="true">
            <path d="M150 2 V22 L450 40 M450 2 V40 M750 2 V22 L450 40" stroke="rgba(168, 201, 240, 0.24)" strokeWidth="1" />
            <circle cx="150" cy="2" r="2.5" fill="#A8C9F0" />
            <circle cx="450" cy="2" r="2.5" fill="#A8C9F0" />
            <circle cx="750" cy="2" r="2.5" fill="#A8C9F0" />
            <circle cx="450" cy="40" r="3.5" fill="#A8C9F0" />
          </svg>

          <div className="mind-closing-wrap">
            <div className="mind-closing-line" aria-hidden="true" />
            <p className="mind-closing-sig">UNDERSTAND. ANALYZE. SOLVE. BUILD.</p>
          </div>
        </motion.footer>
      </div>
    </section>
  );
}
