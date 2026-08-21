import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { playPopSound } from '../utils/audio';

interface ScrollProgressProps {
  isDarkMode: boolean;
}

export default function ScrollProgress({ isDarkMode }: ScrollProgressProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  const [scrollPercent, setScrollPercent] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      const pct = Math.round(latest * 100);
      setScrollPercent(pct);
      setShowScrollTop(latest > 0.15);
    });
  }, [scrollYProgress]);

  const scrollToTop = () => {
    playPopSound();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Fixed Neon Progress Bar */}
      <motion.div
        id="scroll-progress-bar"
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-indigo-500 via-rose-500 to-cyan-400 origin-left z-50 shadow-[0_0_12px_rgba(99,102,241,0.8)]"
        style={{ scaleX }}
      />

      {/* Floating Scroll Indicator & Back-to-Top Button */}
      {showScrollTop && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          className="fixed bottom-14 sm:bottom-6 right-2.5 sm:right-6 z-30 flex items-center gap-2"
        >
          <button
            id="floating-scroll-top-btn"
            onClick={scrollToTop}
            className={`group flex items-center gap-2 px-3 py-2 rounded-full border shadow-xl backdrop-blur-lg transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer ${
              isDarkMode
                ? 'bg-zinc-950/80 border-zinc-700/80 text-zinc-200 hover:bg-zinc-900 hover:border-indigo-500/50 shadow-black/60'
                : 'bg-white/90 border-zinc-200 text-zinc-800 hover:bg-zinc-100 hover:border-indigo-300 shadow-zinc-300/40'
            }`}
            title="Scroll to Top"
          >
            <div className="relative flex items-center justify-center w-5 h-5">
              <svg className="w-5 h-5 -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-zinc-700"
                  strokeWidth="3"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  opacity="0.2"
                />
                <path
                  className="text-indigo-500"
                  strokeDasharray={`${scrollPercent}, 100`}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <ArrowUp className="w-3 h-3 absolute group-hover:-translate-y-0.5 transition-transform" />
            </div>
            <span className="text-[11px] font-mono font-semibold">{scrollPercent}%</span>
          </button>
        </motion.div>
      )}
    </>
  );
}
