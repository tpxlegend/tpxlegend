import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PbrDoodleGlyph } from './HoverDoodle';
import { OrangeUnderline } from './Illustrations';
import { PBR_IDS } from './PbrTextureDefs';

interface DoodleLoaderProps {
  isVisible: boolean;
  onComplete: () => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const RING_RADIUS = 58;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

function getCaption(progress: number): string {
  if (progress < 30) return 'Sketching the studio...';
  if (progress < 62) return 'Texturing PBR doodles...';
  if (progress < 90) return 'Warming up interactive UI...';
  if (progress < 100) return 'Almost ready...';
  return 'Welcome to TP x STUDIO';
}

export default function DoodleLoader({ isVisible, onComplete }: DoodleLoaderProps) {
  const [progress, setProgress] = useState(1);
  const completedRef = useRef(false);

  // Lock page scroll while loader overlay is visible
  useEffect(() => {
    if (!isVisible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isVisible]);

  // Smooth organic 1% -> 100% animation
  useEffect(() => {
    if (!isVisible) return;
    completedRef.current = false;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const totalDuration = prefersReduced ? 650 : 1950;
    const startTime = performance.now();
    let rafId = 0;
    let exitTimer: number | null = null;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / totalDuration);

      // Eased curve: snappy start, gentle mid-sketch cadence, smooth finish to 100
      const eased =
        t < 0.72
          ? (t / 0.72) * 0.8 + Math.sin((t / 0.72) * Math.PI) * 0.04
          : 0.8 + Math.pow((t - 0.72) / 0.28, 0.82) * 0.2;

      const value = Math.max(1, Math.min(100, Math.round(1 + eased * 99)));
      setProgress(value);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else if (!completedRef.current) {
        completedRef.current = true;
        setProgress(100);
        exitTimer = window.setTimeout(() => {
          onComplete();
        }, 280);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (exitTimer) window.clearTimeout(exitTimer);
    };
  }, [isVisible, onComplete]);

  // Keyboard skip (Escape / Enter)
  useEffect(() => {
    if (!isVisible) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !completedRef.current) {
        completedRef.current = true;
        setProgress(100);
        onComplete();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isVisible, onComplete]);

  const handleSkip = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setProgress(100);
    onComplete();
  };

  const dashOffset = RING_CIRCUMFERENCE * (1 - progress / 100);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="doodle-loader"
          role="status"
          aria-live="polite"
          aria-label={`Loading TP x STUDIO portfolio: ${progress}%`}
          initial={{ opacity: 1, y: 0 }}
          exit={{
            y: '-100%',
            opacity: 0.96,
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-between px-6 py-8 sm:py-10 bg-[#FAF6F3] dark:bg-[#0D0D0F] text-[#141414] dark:text-[#F4F4F5] select-none overflow-hidden"
        >
          {/* Subtle notebook dot-grid background for sketchbook doodle feel */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-45 dark:opacity-25 bg-[radial-gradient(#D6CCC2_1px,transparent_1px)] dark:bg-[radial-gradient(#2A2A32_1px,transparent_1px)] [background-size:22px_22px]"
          />

          {/* Soft warm ambient center halo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute w-[420px] h-[420px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(242,103,34,0.12),transparent_68%)] dark:bg-[radial-gradient(circle,rgba(242,103,34,0.16),transparent_68%)]"
          />

          {/* Top Brand Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
            className="relative z-10 flex flex-col items-center gap-1"
          >
            <div className="flex items-center gap-2 font-display text-lg sm:text-xl font-extrabold tracking-tight">
              <span>TP</span>
              <span className="text-[#F26722]">x</span>
              <span>STUDIO</span>
            </div>
            <OrangeUnderline className="w-12 h-2" />
          </motion.div>

          {/* Center Interactive PBR Doodle Stage + 1-100% Counter */}
          <div className="relative z-10 flex flex-col items-center gap-6 w-full max-w-sm">
            <div className="relative w-44 h-44 sm:w-48 sm:h-48 flex items-center justify-center">
              {/* Hand-drawn Sketch Progress Circle */}
              <svg
                viewBox="0 0 144 144"
                className="w-full h-full -rotate-90 overflow-visible"
                fill="none"
                aria-hidden="true"
              >
                {/* Dashed outer sketchbook circle */}
                <circle
                  cx="72"
                  cy="72"
                  r={RING_RADIUS + 8}
                  stroke="currentColor"
                  className="text-zinc-300 dark:text-zinc-700"
                  strokeWidth="1.5"
                  strokeDasharray="4 6"
                  strokeLinecap="round"
                />
                {/* Background track */}
                <circle
                  cx="72"
                  cy="72"
                  r={RING_RADIUS}
                  stroke="currentColor"
                  className="text-zinc-200 dark:text-zinc-800"
                  strokeWidth="6"
                />
                {/* Progress enamel arc */}
                <circle
                  cx="72"
                  cy="72"
                  r={RING_RADIUS}
                  stroke={`url(#${PBR_IDS.orangeEnamel})`}
                  strokeWidth="6.5"
                  strokeLinecap="round"
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={dashOffset}
                />
              </svg>

              {/* Center Spinning PBR Atom Doodle */}
              <motion.div
                animate={{
                  scale: progress === 100 ? [1, 1.14, 1] : 1,
                }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <PbrDoodleGlyph
                  variant="atom"
                  useHeavyFilter
                  className="w-20 h-20 sm:w-22 sm:h-22"
                />
              </motion.div>

              {/* Milestone PBR Doodle Pins that pop in as loading crosses 20%, 50%, 78% */}
              <motion.div
                initial={false}
                animate={
                  progress >= 20
                    ? { scale: 1, opacity: 1, y: 0, rotate: -10 }
                    : { scale: 0.3, opacity: 0, y: 8, rotate: -24 }
                }
                transition={{ type: 'spring', stiffness: 380, damping: 18 }}
                className="absolute -top-2 -left-3 sm:-left-5"
              >
                <PbrDoodleGlyph variant="code" className="w-11 h-8 sm:w-12 sm:h-9" />
              </motion.div>

              <motion.div
                initial={false}
                animate={
                  progress >= 50
                    ? { scale: 1, opacity: 1, y: 0, rotate: 12 }
                    : { scale: 0.3, opacity: 0, y: 8, rotate: 28 }
                }
                transition={{ type: 'spring', stiffness: 380, damping: 18 }}
                className="absolute top-3 -right-4 sm:-right-6"
              >
                <PbrDoodleGlyph variant="spark" className="w-9 h-9 sm:w-10 sm:h-10" />
              </motion.div>

              <motion.div
                initial={false}
                animate={
                  progress >= 78
                    ? { scale: 1, opacity: 1, y: 0, rotate: -6 }
                    : { scale: 0.3, opacity: 0, y: 8, rotate: -18 }
                }
                transition={{ type: 'spring', stiffness: 380, damping: 18 }}
                className="absolute -bottom-2 -right-2 sm:-right-4"
              >
                <PbrDoodleGlyph variant="crown" className="w-10 h-8 sm:w-11 sm:h-9" />
              </motion.div>

              {/* Hand-drawn corner squiggle accent */}
              <svg
                viewBox="0 0 36 24"
                className="absolute -bottom-1 -left-4 w-8 h-6 text-[#F26722]"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 15C8 6 14 21 19 10C23 3 27 18 33 11"
                  stroke={`url(#${PBR_IDS.orangeRibbon})`}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Bold 1–100% Counter */}
            <div className="text-center space-y-1.5">
              <div className="font-display text-5xl sm:text-6xl font-extrabold tracking-tight tabular-nums leading-none flex items-baseline justify-center gap-0.5">
                <span>{progress}</span>
                <span className="text-2xl sm:text-3xl font-bold text-[#F26722]">%</span>
              </div>
              <p className="text-[13px] sm:text-sm font-medium text-[#52525B] dark:text-zinc-400 min-h-[20px]">
                {getCaption(progress)}
              </p>
            </div>

            {/* Doodle Progress Bar Track with PBR Riding Spark */}
            <div className="w-full px-2">
              <div className="relative h-3 rounded-full bg-white dark:bg-[#1A1A20] border-2 border-[#141414] dark:border-zinc-700 shadow-[2px_3px_0_rgba(20,20,20,0.14)] dark:shadow-[2px_3px_0_rgba(242,103,34,0.22)] overflow-visible">
                <div
                  className="h-full rounded-full transition-[width] duration-75 ease-linear"
                  style={{
                    width: `${progress}%`,
                    background: `linear-gradient(90deg, #FF9D66 0%, #F26722 65%, #D94E0F 100%)`,
                  }}
                />
                {/* Tiny gleaming orange enamel dot riding the leading edge */}
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4.5 h-4.5 rounded-full border-2 border-[#141414] dark:border-zinc-900 shadow-sm pointer-events-none"
                  style={{
                    left: `${Math.max(4, Math.min(98, progress))}%`,
                    background:
                      'radial-gradient(circle at 32% 28%, #FFE2CF 0%, #FF8E50 38%, #F26722 72%, #A63606 100%)',
                  }}
                />
              </div>
            </div>
          </div>

          {/* Bottom Skip Control */}
          <div className="relative z-10 flex items-center justify-center">
            <button
              type="button"
              onClick={handleSkip}
              className="text-xs font-semibold text-[#71717A] dark:text-zinc-400 hover:text-[#F26722] dark:hover:text-[#F26722] transition-colors cursor-pointer px-3 py-1.5 rounded-lg"
            >
              Skip intro
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
