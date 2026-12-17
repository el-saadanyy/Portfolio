import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PROJECTS } from '../data/portfolio';
import { Magnetic } from './CustomCursor';
import { PixelMeDodge } from './PixelMeDodge';

const EASE = [0.22, 1, 0.36, 1];

function ArrowIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17L17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

function ProjectPreview({ project }) {
  if (project.cover) {
    const isPortrait = project.cover.aspect === 'portrait';
    return (
      <div className={`project-media-frame ${isPortrait ? 'is-portrait' : ''}`}>
        <img
          src={project.cover.src}
          alt={project.cover.alt}
          className="project-cover-img"
          loading="lazy"
          decoding="async"
        />
      </div>
    );
  }

  if (project.decorativeArtwork) {
    return (
      <div className="project-media-frame is-artwork">
        <img
          src={project.decorativeArtwork.src}
          alt={project.decorativeArtwork.alt}
          className="project-artwork-img"
          loading="lazy"
          decoding="async"
        />
        <span className="project-artwork-caption">{project.decorativeArtwork.label}</span>
      </div>
    );
  }

  return (
    <div className="project-media-frame is-placeholder">
      <div className="project-placeholder-inner">
        <span className="project-placeholder-status">{project.status}</span>
        <span className="project-placeholder-title">{project.title}</span>
        <span className="project-placeholder-sub">{project.category}</span>
      </div>
    </div>
  );
}

function ProjectCluster({ index }) {
  const variant = index % 5;
  return (
    <div className={`project-cluster is-variant-${variant}`} aria-hidden="true">
      <svg className="project-cluster-svg" viewBox="0 0 600 440" fill="none">
        {/* Corner brackets & offset architectural frames */}
        <g stroke="rgba(181, 212, 245, 0.16)" strokeWidth="1">
          <rect x="24" y="18" width="552" height="340" rx="14" strokeDasharray="6 8" />
          <rect x="44" y="34" width="512" height="308" rx="10" stroke="rgba(99, 149, 207, 0.12)" />
        </g>

        {/* Variant-specific circuit paths & measurement ticks extending outside card */}
        <g stroke="rgba(181, 212, 245, 0.22)" strokeWidth="1.1">
          {variant === 0 && (
            <>
              <path d="M8 72 H44 L62 54 H130" />
              <path d="M592 260 H548 L528 280 H460" />
              <line x1="18" y1="160" x2="18" y2="210" />
            </>
          )}
          {variant === 1 && (
            <>
              <path d="M592 64 H546 L526 84 H450" />
              <path d="M12 280 H56 L76 260 H150" />
              <line x1="582" y1="140" x2="582" y2="195" />
            </>
          )}
          {variant === 2 && (
            <>
              <path d="M8 110 H52 L72 90 H148" />
              <path d="M490 10 V42 L512 64 H584" />
              <line x1="120" y1="368" x2="180" y2="368" />
            </>
          )}
          {variant === 3 && (
            <>
              <path d="M592 120 H542 L522 100 H448" />
              <path d="M110 10 V44 L132 66 H204" />
              <line x1="420" y1="368" x2="480" y2="368" />
            </>
          )}
          {variant === 4 && (
            <>
              <path d="M8 88 H58 L78 108 H156" />
              <path d="M592 240 H540 L520 220 H442" />
              <line x1="260" y1="8" x2="340" y2="8" />
            </>
          )}
        </g>

        {/* Connection nodes */}
        <g fill="rgba(225, 237, 255, 0.34)">
          <circle cx="24" cy="18" r="2.5" />
          <circle cx="576" cy="18" r="2.5" />
          <circle cx="24" cy="358" r="2.5" />
          <circle cx="576" cy="358" r="2.5" />
        </g>
      </svg>
    </div>
  );
}

function ProjectCard({ project, index, onOpen, shouldReduceMotion }) {
  const isStaggered = index % 2 === 1;
  const themeStyle = project.theme
    ? {
        '--card-base': project.theme.base,
        '--card-highlight': project.theme.highlight,
        '--card-primary': project.theme.primary,
        '--card-secondary': project.theme.secondary,
        '--card-deep': project.theme.deep,
        '--card-tile-border': project.theme.tileBorder,
        '--card-tile-border-hover': project.theme.tileBorderHover,
        '--card-particle': project.theme.particle,
        '--card-border-hover': project.theme.cardBorderHover,
      }
    : undefined;

  const isNaruto = project.id === 'naruto-universe-explorer';

  return (
    <motion.article
      className={`project-card ${isStaggered ? 'is-staggered' : ''} ${isNaruto ? 'has-character' : ''}`}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay: (index % 2) * 0.08, ease: EASE }}
    >
      <ProjectCluster index={index} />
      {isNaruto && (
        <div className="project-pixel-me" aria-hidden="true">
          <PixelMeDodge maxLeft={48} maxRight={16}>
            <img
              src="/assets/pixel-me-drink.webp"
              alt=""
              className="project-pixel-me-img"
              loading="lazy"
              decoding="async"
            />
          </PixelMeDodge>
        </div>
      )}
      <button
        type="button"
        className="project-preview-btn"
        style={themeStyle}
        onClick={() => onOpen(project)}
        aria-label={`Open ${project.title} case study`}
      >
        <div className="project-preview-glow" aria-hidden="true" />
        <div className="project-preview-tiles" aria-hidden="true">
          {Array.from({ length: 35 }).map((_, i) => (
            <div key={i} className="project-preview-tile" />
          ))}
        </div>
        <div className="project-preview-glass" aria-hidden="true" />
        <div className="project-preview-particles" aria-hidden="true">
          <span className="p-dot p-dot-1" />
          <span className="p-dot p-dot-2" />
          <span className="p-dot p-dot-3" />
          <span className="p-dot p-dot-4" />
        </div>
        <ProjectPreview project={project} />
      </button>

      <div className="project-card-body">
        <div className="project-card-header">
          <div className="project-title-group">
            <div className="project-meta-row">
              <span className="project-category">{project.category}</span>
              <span className={`project-status status-${project.status.toLowerCase().replace(/\s+/g, '-')}`}>
                {project.status}
              </span>
            </div>
            <h3 className="project-title">
              <button
                type="button"
                className="project-title-btn"
                onClick={() => onOpen(project)}
              >
                {project.title}
              </button>
            </h3>
          </div>

          <Magnetic strength={0.22}>
            <button
              type="button"
              className="project-arrow-btn"
              onClick={() => onOpen(project)}
              aria-label={`View ${project.title} details`}
            >
              <ArrowIcon size={16} />
            </button>
          </Magnetic>
        </div>

        <p className="project-description">{project.description}</p>

        <ul className="project-tech-list" aria-label="Technologies used">
          {project.technologies.map((tech) => (
            <li key={tech} className="project-tech-badge">
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}

function CaseStudyModal({ project, onClose, shouldReduceMotion }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const closeBtnRef = useRef(null);

  const mediaItems = project.gallery?.length
    ? project.gallery
    : project.cover
      ? [{ src: project.cover.src, alt: project.cover.alt, caption: project.category }]
      : [];

  useEffect(() => {
    setActiveIndex(0);
  }, [project]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (mediaItems.length > 1) {
        if (e.key === 'ArrowRight') {
          setActiveIndex((prev) => (prev + 1) % mediaItems.length);
        } else if (e.key === 'ArrowLeft') {
          setActiveIndex((prev) => (prev - 1 + mediaItems.length) % mediaItems.length);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, mediaItems.length]);

  const currentMedia = mediaItems[activeIndex];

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
        aria-labelledby="case-modal-title"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={shouldReduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.35, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="case-modal-topbar">
          <div className="case-modal-heading-group">
            <div className="project-meta-row">
              <span className="project-category">{project.category}</span>
              <span className={`project-status status-${project.status.toLowerCase().replace(/\s+/g, '-')}`}>
                {project.status}
              </span>
            </div>
            <h3 id="case-modal-title" className="case-modal-title">
              {project.title}
            </h3>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            className="case-modal-close"
            onClick={onClose}
            aria-label="Close case study"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="case-modal-scroll">
          {mediaItems.length > 0 ? (
            <div className="case-gallery">
              <div className="case-gallery-stage">
                <img
                  src={currentMedia.src}
                  alt={currentMedia.alt}
                  className="case-gallery-img"
                />
                {mediaItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="case-gallery-nav is-prev"
                      onClick={() =>
                        setActiveIndex((prev) => (prev - 1 + mediaItems.length) % mediaItems.length)
                      }
                      aria-label="Previous screenshot"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      className="case-gallery-nav is-next"
                      onClick={() => setActiveIndex((prev) => (prev + 1) % mediaItems.length)}
                      aria-label="Next screenshot"
                    >
                      ›
                    </button>
                    <span className="case-gallery-counter">
                      {activeIndex + 1} / {mediaItems.length}
                    </span>
                  </>
                )}
              </div>

              {currentMedia.caption && (
                <p className="case-gallery-caption">{currentMedia.caption}</p>
              )}

              {mediaItems.length > 1 && (
                <div className="case-gallery-thumbs" role="tablist" aria-label="Project screenshots">
                  {mediaItems.map((item, idx) => (
                    <button
                      key={item.src}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeIndex}
                      className={`case-gallery-thumb ${idx === activeIndex ? 'is-active' : ''}`}
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`View screenshot ${idx + 1}`}
                    >
                      <img src={item.src} alt="" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="case-gallery-empty">
              <ProjectPreview project={project} />
            </div>
          )}

          <div className="case-modal-details">
            <div className="case-modal-main">
              <h4 className="case-section-label">Overview</h4>
              <p className="case-overview-text">{project.description}</p>

              {project.features?.length > 0 && (
                <>
                  <h4 className="case-section-label">Verified Features</h4>
                  <ul className="case-features-list">
                    {project.features.map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            <aside className="case-modal-aside">
              <h4 className="case-section-label">Technology Stack</h4>
              <ul className="project-tech-list">
                {project.technologies.map((tech) => (
                  <li key={tech} className="project-tech-badge">
                    {tech}
                  </li>
                ))}
              </ul>

              {(project.links?.live || project.links?.repo) && (
                <div className="case-modal-links">
                  {project.links.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                    >
                      <span>Live Demo</span>
                      <ArrowIcon size={14} />
                    </a>
                  )}
                  {project.links.repo && (
                    <a
                      href={project.links.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                    >
                      <span>GitHub Repository</span>
                      <ArrowIcon size={14} />
                    </a>
                  )}
                </div>
              )}
            </aside>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function AllProjectsIndexModal({ onSelect, onClose, shouldReduceMotion }) {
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
      transition={{ duration: 0.22, ease: EASE }}
      onClick={onClose}
    >
      <motion.div
        className="case-modal is-index"
        role="dialog"
        aria-modal="true"
        aria-labelledby="index-modal-title"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
        transition={{ duration: 0.3, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="case-modal-topbar">
          <div>
            <span className="projects-eyebrow">INDEX</span>
            <h3 id="index-modal-title" className="case-modal-title">
              All Case Studies ({PROJECTS.length})
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="case-modal-close"
            onClick={onClose}
            aria-label="Close project index"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <ul className="index-modal-list">
          {PROJECTS.map((proj, idx) => (
            <li key={proj.id}>
              <button
                type="button"
                className="index-modal-item"
                onClick={() => onSelect(proj)}
              >
                <span className="index-modal-num">0{idx + 1}</span>
                <div className="index-modal-info">
                  <span className="index-modal-name">{proj.title}</span>
                  <span className="index-modal-cat">{proj.category}</span>
                </div>
                <span className={`project-status status-${proj.status.toLowerCase().replace(/\s+/g, '-')}`}>
                  {proj.status}
                </span>
                <ArrowIcon size={15} />
              </button>
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  );
}

function ProjectsAtmosphere({ shouldReduceMotion }) {
  return (
    <div className="projects-atmosphere" aria-hidden="true">
      {/* Layer A & C: Full-section alternating navy-blue atmospheric lighting */}
      <div className="projects-bg-lighting" />

      {/* Layer B: Large-scale engineering blueprint & continuous central spine */}
      <svg
        className="projects-bg-blueprint"
        viewBox="0 0 1440 2200"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <g stroke="rgba(181, 212, 245, 0.09)" strokeWidth="1">
          <line x1="100" y1="100" x2="1340" y2="100" strokeDasharray="6 8" />
          <line x1="100" y1="560" x2="1340" y2="560" strokeDasharray="4 10" />
          <line x1="100" y1="1060" x2="1340" y2="1060" strokeDasharray="6 8" />
          <line x1="100" y1="1560" x2="1340" y2="1560" strokeDasharray="4 10" />
          <line x1="100" y1="2040" x2="1340" y2="2040" strokeDasharray="6 8" />
          <line x1="200" y1="40" x2="200" y2="2140" />
          <line x1="1240" y1="40" x2="1240" y2="2140" />
        </g>

        {/* Central architectural spine */}
        <g stroke="rgba(181, 212, 245, 0.14)" strokeWidth="1">
          <line x1="720" y1="40" x2="720" y2="2140" strokeDasharray="4 8" />
          <path d="M720 320 H640 L615 345 H560" />
          <path d="M720 480 H800 L825 505 H880" />
          <path d="M720 880 H640 L615 905 H560" />
          <path d="M720 1140 H800 L825 1165 H880" />
          <path d="M720 1560 H640 L615 1585 H560" />
          <path d="M720 1840 H800 L825 1865 H880" />
        </g>

        {/* Crosshair markers & junction nodes */}
        <g stroke="rgba(225, 237, 255, 0.18)" strokeWidth="1">
          <path d="M714 560 H726 M720 554 V566" />
          <path d="M714 1060 H726 M720 1054 V1066" />
          <path d="M714 1560 H726 M720 1554 V1566" />
          <path d="M194 1060 H206 M200 1054 V1066" />
          <path d="M1234 1060 H1246 M1240 1054 V1066" />
        </g>

        <g fill="rgba(225, 237, 255, 0.3)">
          <circle cx="720" cy="320" r="3" />
          <circle cx="720" cy="480" r="3" />
          <circle cx="720" cy="880" r="3" />
          <circle cx="720" cy="1140" r="3" />
          <circle cx="720" cy="1560" r="3" />
          <circle cx="720" cy="1840" r="3" />
        </g>
      </svg>

      {/* Layer D: Oversized translucent architectural glass frames */}
      <motion.div
        className="projects-arch-frame is-one"
        animate={shouldReduceMotion ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="projects-arch-frame is-two"
        animate={shouldReduceMotion ? undefined : { y: [0, 12, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="projects-arch-frame is-three" />
    </div>
  );
}

export function FeaturedProjects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [indexOpen, setIndexOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const lastFocusedRef = useRef(null);

  const openProject = (proj) => {
    lastFocusedRef.current = document.activeElement;
    setIndexOpen(false);
    setSelectedProject(proj);
  };

  const closeModals = () => {
    setSelectedProject(null);
    setIndexOpen(false);
    lastFocusedRef.current?.focus?.();
  };

  return (
    <section id="projects" className="projects-section" aria-labelledby="projects-heading">
      <ProjectsAtmosphere shouldReduceMotion={shouldReduceMotion} />
      <div className="projects-container">
        <motion.header
          className="projects-header"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <div className="projects-heading-wrap">
            <span className="projects-eyebrow">WORK</span>
            <h2 id="projects-heading" className="projects-title">
              Featured Solutions &amp; Projects
            </h2>
          </div>

          <div className="projects-header-actions">
            <Magnetic strength={0.2}>
              <button
                type="button"
                className="projects-all-btn"
                onClick={() => {
                  lastFocusedRef.current = document.activeElement;
                  setIndexOpen(true);
                }}
              >
                <span>All case studies</span>
                <span aria-hidden="true">→</span>
              </button>
            </Magnetic>
          </div>
        </motion.header>

        <div className="projects-grid">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpen={openProject}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {indexOpen && (
          <AllProjectsIndexModal
            onSelect={openProject}
            onClose={closeModals}
            shouldReduceMotion={shouldReduceMotion}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedProject && (
          <CaseStudyModal
            project={selectedProject}
            onClose={closeModals}
            shouldReduceMotion={shouldReduceMotion}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
