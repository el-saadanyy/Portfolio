import React, { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { PROFILE } from '../data/portfolio';
import { Magnetic } from './CustomCursor';
import { PixelMeDodge } from './PixelMeDodge';

const EASE = [0.22, 1, 0.36, 1];

export function Hero() {
  const heroRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const pointerX = useMotionValue(0.7);
  const pointerY = useMotionValue(0.45);
  const parallaxX = useSpring(0, { stiffness: 90, damping: 24, mass: 0.5 });
  const parallaxY = useSpring(0, { stiffness: 90, damping: 24, mass: 0.5 });

  const spotX = useMotionValue(72);
  const spotY = useMotionValue(46);
  const spotlightBg = useMotionTemplate`radial-gradient(460px circle at ${spotX}% ${spotY}%, rgba(82, 109, 153, 0.14), transparent 72%)`;

  const handleMouseMove = (e) => {
    if (shouldReduceMotion || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;

    pointerX.set(nx);
    pointerY.set(ny);
    spotX.set(Math.round(nx * 100));
    spotY.set(Math.round(ny * 100));

    parallaxX.set((nx - 0.5) * -14);
    parallaxY.set((ny - 0.5) * -10);
  };

  const handleMouseLeave = () => {
    parallaxX.set(0);
    parallaxY.set(0);
  };

  return (
    <section
      id="top"
      ref={heroRef}
      className="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <svg width="0" height="0" style={{ position: 'absolute', pointerEvents: 'none' }} aria-hidden="true">
        <defs>
          <filter
            id="portrait-outline"
            x="-10%"
            y="-10%"
            width="120%"
            height="120%"
            colorInterpolationFilters="sRGB"
          >
            <feMorphology in="SourceAlpha" operator="dilate" radius="0.85" result="dilated" />
            <feComposite in="dilated" in2="SourceAlpha" operator="out" result="ring" />
            <feFlood floodColor="#F4F8FF" floodOpacity="0.9" result="white" />
            <feComposite in="white" in2="ring" operator="in" result="outline" />
            <feGaussianBlur in="ring" stdDeviation="1.8" result="glowBlur" />
            <feFlood floodColor="#8BB8EE" floodOpacity="0.25" result="glowColor" />
            <feComposite in="glowColor" in2="glowBlur" operator="in" result="softGlow" />
            <feMerge>
              <feMergeNode in="softGlow" />
              <feMergeNode in="outline" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      <div className="hero-lighting" aria-hidden="true" />
      <motion.div
        className="hero-spotlight"
        style={shouldReduceMotion ? undefined : { background: spotlightBg }}
        aria-hidden="true"
      />
      <div className="hero-tiles" aria-hidden="true">
        {Array.from({ length: 72 }).map((_, i) => (
          <div key={i} className="hero-tile" />
        ))}
      </div>

      <div className="hero-container">
        <div className="hero-content">
          <motion.h1
            className="hero-headline"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.08, ease: EASE }}
          >
            {PROFILE.headline.map((segment, index) =>
              segment.bold ? (
                <strong key={index}>{segment.text}</strong>
              ) : (
                <React.Fragment key={index}>{segment.text}</React.Fragment>
              )
            )}
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.18, ease: EASE }}
          >
            {PROFILE.description}
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28, ease: EASE }}
          >
            <Magnetic strength={0.2}>
              <a href="#contact" className="btn-primary">
                Let&apos;s Talk
              </a>
            </Magnetic>

            <Magnetic strength={0.2}>
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFilename}
                className="btn-secondary"
              >
                <span>Download Resume</span>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3v12" />
                  <path d="M7 10l5 5 5-5" />
                  <path d="M5 20h14" />
                </svg>
              </a>
            </Magnetic>
          </motion.div>
        </div>

        <motion.div
          className="hero-portrait-stage"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.88, delay: 0.22, ease: EASE }}
        >
          <motion.div
            className="hero-portrait-wrap"
            style={
              shouldReduceMotion
                ? undefined
                : { x: parallaxX, y: parallaxY }
            }
          >
            <img
              src={PROFILE.portraitUrl}
              alt={PROFILE.portraitAlt}
              className="hero-portrait-img"
              loading="eager"
              decoding="async"
            />
          </motion.div>
        </motion.div>
      </div>

      <div className="hero-bottom-fade" aria-hidden="true" />
      <div className="hero-pixel-me" aria-hidden="true">
        <PixelMeDodge maxLeft={16} maxRight={48}>
          <img
            src="/assets/pixel-me-sit.webp"
            alt=""
            className="hero-pixel-me-img"
            loading="eager"
            decoding="async"
          />
        </PixelMeDodge>
      </div>
    </section>
  );
}
