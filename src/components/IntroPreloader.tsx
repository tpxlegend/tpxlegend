import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Cpu, Sparkles, Activity, ShieldCheck, Zap } from 'lucide-react';
import { playClickSound, playSuccessSound, playSwooshSound, playBlipSound, playBootHum } from '../utils/audio';
import { TPXLogo } from './TPXLogo';

interface IntroPreloaderProps {
  onComplete: () => void;
  isDarkMode: boolean;
}

const BOOT_LOGS = [
  { time: '0.012s', code: 'BOOT_KERNEL', msg: 'Initializing React 19 Fiber & WebGL context' },
  { time: '0.038s', code: 'VRAM_ALLOC', msg: 'Allocating 512MB buffer for 60fps 3D shaders' },
  { time: '0.064s', code: 'AUDIO_SYNTH', msg: 'Calibrating low-latency Web Audio oscillators' },
  { time: '0.088s', code: 'STACK_3D', msg: 'Mounting isometric 3D live scrolling engine' },
  { time: '0.114s', code: 'SYS_READY', msg: 'Handshake complete. Launching workspace.' },
];

export default function IntroPreloader({ onComplete, isDarkMode }: IntroPreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [currentLogIndex, setCurrentLogIndex] = useState(0);
  const [hexString, setHexString] = useState('0x7F4A9B');
  const [isFinished, setIsFinished] = useState(false);
  const audioPlayedRef = useRef(false);

  useEffect(() => {
    // Initial boot hum
    if (!audioPlayedRef.current) {
      audioPlayedRef.current = true;
      playBootHum();
    }

    const startTime = performance.now();
    const duration = 1600; // 1.6s high-velocity cinematic loader
    let lastTick = 0;

    const hexChars = '0123456789ABCDEF';
    const hexInterval = setInterval(() => {
      let result = '0x';
      for (let i = 0; i < 6; i++) {
        result += hexChars[Math.floor(Math.random() * hexChars.length)];
      }
      setHexString(result);
    }, 90);

    const updateProgress = () => {
      const now = performance.now();
      const elapsed = now - startTime;
      const pct = Math.min(100, Math.floor((elapsed / duration) * 100));

      setProgress(pct);

      // Play tick sound every ~20%
      if (pct - lastTick >= 20 && pct < 100) {
        lastTick = pct;
        playBlipSound();
      }

      const logIdx = Math.min(
        BOOT_LOGS.length - 1,
        Math.floor((pct / 100) * BOOT_LOGS.length)
      );
      setCurrentLogIndex(logIdx);

      if (pct < 100) {
        requestAnimationFrame(updateProgress);
      } else {
        playSuccessSound();
        setTimeout(() => {
          playSwooshSound();
          setIsFinished(true);
          setTimeout(onComplete, 750);
        }, 220);
      }
    };

    const animId = requestAnimationFrame(updateProgress);

    // Keyboard listener for Space/Escape to skip
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.key === 'Escape' || e.key === 'Enter') {
        e.preventDefault();
        playSuccessSound();
        playSwooshSound();
        setIsFinished(true);
        setTimeout(onComplete, 400);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelAnimationFrame(animId);
      clearInterval(hexInterval);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onComplete]);

  const handleSkip = () => {
    playSuccessSound();
    playSwooshSound();
    setIsFinished(true);
    setTimeout(onComplete, 400);
  };

  // Format progress with 3 digits e.g. 008, 042, 100
  const formattedProgress = progress.toString().padStart(3, '0');

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          id="intro-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#040406] text-white select-none overflow-hidden font-mono cursor-pointer"
          onClick={handleSkip}
        >
          {/* Top Shutter Curtain Panel */}
          <motion.div
            initial={{ y: 0 }}
            exit={{
              y: '-100%',
              transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
            }}
            className="absolute top-0 left-0 right-0 h-1/2 bg-[#060609] border-b border-indigo-500/30 -z-10 shadow-[0_10px_30px_rgba(99,102,241,0.15)]"
          />

          {/* Bottom Shutter Curtain Panel */}
          <motion.div
            initial={{ y: 0 }}
            exit={{
              y: '100%',
              transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
            }}
            className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#060609] border-t border-indigo-500/30 -z-10 shadow-[0_-10px_30px_rgba(99,102,241,0.15)]"
          />

          {/* High-Tech Laser Scan Line */}
          <motion.div
            animate={{ y: ['-10vh', '110vh'] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-indigo-400 to-transparent shadow-[0_0_15px_#818cf8] pointer-events-none opacity-60 z-20"
          />

          {/* Ambient Lighting Orbs */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10">
            <motion.div
              animate={{
                scale: [0.9, 1.2, 0.9],
                opacity: [0.25, 0.45, 0.25],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-indigo-600/30 via-violet-600/20 to-rose-600/25 blur-[140px]"
            />
          </div>

          {/* HUD Top Bar */}
          <div className="w-full max-w-7xl px-6 pt-6 flex items-center justify-between text-[11px] text-zinc-400 border-b border-white/5 pb-3">
            <div className="flex items-center gap-3">
              <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                ONLINE // VIRT_MEM: {hexString}
              </span>
              <span className="hidden sm:inline text-zinc-600">|</span>
              <span className="hidden sm:inline text-zinc-400">FPS: 60.0 (SYNCHRONIZED)</span>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-zinc-500 hidden md:inline">[+] 28.6139° N, 77.2090° E</span>
              <div className="px-2 py-0.5 rounded bg-indigo-950/60 border border-indigo-500/30 text-indigo-300 text-[10px] font-bold">
                SYSTEM_BOOT
              </div>
            </div>
          </div>

          {/* Center Stage: Giant Counter & Kinetic Identity */}
          <div className="flex flex-col items-center justify-center text-center px-4 my-auto max-w-3xl w-full">
            {/* Top Identity Tag with TPX Logo */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 px-3.5 py-1.5 rounded-xl text-xs font-bold border bg-zinc-900/90 border-zinc-800 text-zinc-300 mb-6 shadow-xl"
            >
              <TPXLogo size="xs" showText={false} glow={true} animated={false} />
              <span className="font-mono text-zinc-200">TP x STUDIO</span>
              <span className="text-zinc-600">//</span>
              <span className="text-indigo-400 font-mono">PORTFOLIO_CORE</span>
            </motion.div>

            {/* Giant Monospaced 3D Counter Display */}
            <div className="relative my-2">
              <motion.div
                key={progress}
                initial={{ scale: 0.98 }}
                animate={{ scale: 1 }}
                className="text-7xl sm:text-9xl md:text-[11rem] font-black tracking-tighter leading-none text-transparent bg-clip-text bg-gradient-to-b from-white via-zinc-200 to-zinc-600 select-none drop-shadow-[0_10px_35px_rgba(99,102,241,0.25)] font-mono"
              >
                {formattedProgress}
                <span className="text-3xl sm:text-5xl text-indigo-400 font-bold ml-1">%</span>
              </motion.div>

              {/* Sub-label */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-[10px] sm:text-xs tracking-[0.3em] uppercase text-indigo-400/80 font-bold whitespace-nowrap">
                BOOTSTRAPPING INTERFACE MATRIX
              </div>
            </div>

            {/* High-Tech Progress Bar */}
            <div className="w-full max-w-md mt-10 mb-6">
              <div className="w-full bg-zinc-900/90 rounded-full h-2 p-0.5 border border-zinc-800 shadow-inner overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-indigo-500 via-violet-400 to-cyan-400 rounded-full shadow-[0_0_12px_#6366f1]"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Live Streaming Terminal Log */}
            <div className="w-full max-w-lg bg-black/60 backdrop-blur-md rounded-xl border border-zinc-800/80 p-3.5 text-left text-xs shadow-2xl">
              <div className="flex items-center justify-between text-[10px] text-zinc-500 border-b border-zinc-800 pb-1.5 mb-2 font-mono">
                <div className="flex items-center gap-1.5 text-indigo-400 font-bold">
                  <Cpu className="w-3 h-3" />
                  <span>// STREAM_LOG</span>
                </div>
                <span>STATUS: {progress < 100 ? 'LINKING' : 'MOUNTED'}</span>
              </div>

              <div className="space-y-1 font-mono text-[11px]">
                {BOOT_LOGS.slice(0, currentLogIndex + 1).map((log, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-2 text-zinc-300"
                  >
                    <span className="text-zinc-600">[{log.time}]</span>
                    <span className="text-indigo-400 font-bold">[{log.code}]</span>
                    <span className="truncate text-zinc-300">{log.msg}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* HUD Bottom Bar with Skip Hint */}
          <div className="w-full max-w-7xl px-6 pb-6 flex items-center justify-between text-[11px] text-zinc-500 border-t border-white/5 pt-3">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
              <span>CRAFTED FOR PEAK RENDERING VELOCITY</span>
            </div>

            <button
              id="preloader-skip-btn"
              onClick={(e) => {
                e.stopPropagation();
                handleSkip();
              }}
              className="px-3 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-300 hover:text-white transition-all text-xs font-bold cursor-pointer flex items-center gap-1.5"
            >
              <span>PRESS [SPACE] OR CLICK TO SKIP</span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
