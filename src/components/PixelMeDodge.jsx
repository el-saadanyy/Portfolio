import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion, useSpring } from 'framer-motion';

// Shared passive pointer tracker across all PixelMeDodge instances
const subscribers = new Set();
let listenersAttached = false;
let rafId = null;
let latestPointer = { x: -9999, y: -9999, active: false };

function notifyAll() {
  rafId = null;
  subscribers.forEach((cb) => cb(latestPointer));
}

function scheduleNotify() {
  if (rafId === null) {
    rafId = window.requestAnimationFrame(notifyAll);
  }
}

function onPointerMove(e) {
  latestPointer = { x: e.clientX, y: e.clientY, active: true };
  scheduleNotify();
}

function onPointerReset() {
  latestPointer = { x: -9999, y: -9999, active: false };
  scheduleNotify();
}

function subscribe(cb) {
  subscribers.add(cb);
  if (!listenersAttached) {
    listenersAttached = true;
    window.addEventListener('mousemove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerReset);
    window.addEventListener('blur', onPointerReset);
  }

  return () => {
    subscribers.delete(cb);
    if (subscribers.size === 0 && listenersAttached) {
      listenersAttached = false;
      window.removeEventListener('mousemove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerReset);
      window.removeEventListener('blur', onPointerReset);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }
  };
}

export function PixelMeDodge({
  children,
  maxLeft = 36,
  maxRight = 36,
  entryRadius = 95,
  exitRadius = 120,
}) {
  const anchorRef = useRef(null);
  const activeDirRef = useRef(0); // -1 = dodging left, 1 = dodging right, 0 = idle
  const shouldReduceMotion = useReducedMotion();

  const x = useSpring(0, {
    stiffness: 260,
    damping: 22,
    mass: 0.6,
  });

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!canHover || shouldReduceMotion) {
      x.set(0);
      return undefined;
    }

    const deadZone = 10;

    return subscribe((pointer) => {
      if (!pointer.active || !anchorRef.current) {
        if (activeDirRef.current !== 0) {
          activeDirRef.current = 0;
          x.set(0);
        }
        return;
      }

      const rect = anchorRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = pointer.x - cx;
      const dy = pointer.y - cy;
      const dist = Math.hypot(dx, dy);

      if (activeDirRef.current === 0) {
        if (dist <= entryRadius) {
          const dir = dx >= 0 ? -1 : 1;
          activeDirRef.current = dir;
          x.set(dir === -1 ? -maxLeft : maxRight);
        }
      } else {
        if (dist > exitRadius) {
          activeDirRef.current = 0;
          x.set(0);
        } else if (Math.abs(dx) > deadZone) {
          const nextDir = dx > 0 ? -1 : 1;
          if (nextDir !== activeDirRef.current) {
            activeDirRef.current = nextDir;
            x.set(nextDir === -1 ? -maxLeft : maxRight);
          }
        }
      }
    });
  }, [entryRadius, exitRadius, maxLeft, maxRight, shouldReduceMotion, x]);

  return (
    <div ref={anchorRef} style={{ display: 'block' }}>
      <motion.div style={shouldReduceMotion ? undefined : { x }}>
        {children}
      </motion.div>
    </div>
  );
}
