import React, { useRef } from 'react';

interface UseTiltSpotlightOptions {
  maxTilt?: number;
  scale?: number;
}

/**
 * Lightweight compositor-only 3D tilt + pointer specular spotlight hook.
 * Updates CSS custom properties directly on the DOM node so hover interactions
 * run at 60fps with zero React re-renders, while respecting reduced motion.
 */
export function useTiltSpotlight<T extends HTMLElement>({
  maxTilt = 6,
  scale = 1.015,
}: UseTiltSpotlightOptions = {}) {
  const ref = useRef<T | null>(null);

  const handleMouseMove = (e: React.MouseEvent<T>) => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rx = (0.5 - py) * (maxTilt * 2);
    const ry = (px - 0.5) * (maxTilt * 2);

    el.style.setProperty('--tilt-rx', `${rx.toFixed(2)}deg`);
    el.style.setProperty('--tilt-ry', `${ry.toFixed(2)}deg`);
    el.style.setProperty('--tilt-scale', String(scale));
    el.style.setProperty('--spot-x', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--spot-y', `${(py * 100).toFixed(1)}%`);
    el.style.setProperty('--spot-opacity', '1');
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--tilt-rx', '0deg');
    el.style.setProperty('--tilt-ry', '0deg');
    el.style.setProperty('--tilt-scale', '1');
    el.style.setProperty('--spot-opacity', '0');
  };

  return {
    ref,
    tiltHandlers: {
      onMouseMove: handleMouseMove,
      onMouseLeave: handleMouseLeave,
    },
  };
}

interface SpotlightOverlayProps {
  className?: string;
}

/**
 * Specular pointer-following light overlay placed inside a `tilt-spotlight-surface`.
 */
export function SpotlightOverlay({ className = '' }: SpotlightOverlayProps) {
  return (
    <span
      aria-hidden="true"
      className={`tilt-spotlight-overlay pointer-events-none absolute inset-0 rounded-[inherit] z-10 ${className}`}
    />
  );
}
