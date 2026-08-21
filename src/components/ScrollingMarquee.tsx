import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useAnimationFrame,
  useMotionValue,
} from 'motion/react';
import { Sparkles, Zap, Code, Terminal, Layers, Cpu, Globe, Rocket, Palette, CheckCircle2 } from 'lucide-react';

interface ScrollingMarqueeProps {
  isDarkMode: boolean;
}

interface MarqueeRowProps {
  items: Array<{ text: string; icon: React.ReactNode }>;
  baseVelocity: number;
  isDarkMode: boolean;
}

function MarqueeRow({ items, baseVelocity = 2, isDarkMode }: MarqueeRowProps) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });

  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false,
  });

  // Calculate wrap range
  const x = useTransform(baseX, (v) => `${(v % 50) - 50}%`);

  const directionFactor = useRef<number>(1);
  useAnimationFrame((t, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

    // Speed up with scroll velocity
    if (velocityFactor.get() < 0) {
      directionFactor.current = -1;
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * velocityFactor.get();
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className="flex overflow-hidden whitespace-nowrap select-none py-2.5">
      <motion.div className="flex gap-6 items-center flex-nowrap" style={{ x }}>
        {[...items, ...items, ...items, ...items].map((item, idx) => (
          <div
            key={idx}
            className={`inline-flex items-center gap-3 px-5 py-2 rounded-full border text-xs sm:text-sm font-mono font-medium transition-all ${
              isDarkMode
                ? 'bg-zinc-950/70 border-zinc-800/80 text-zinc-300 hover:border-indigo-500/50 hover:text-white'
                : 'bg-white/80 border-zinc-200 text-zinc-700 hover:border-indigo-400 hover:text-zinc-900'
            }`}
          >
            <span className="text-indigo-400">{item.icon}</span>
            <span>{item.text}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500/50 ml-1" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function ScrollingMarquee({ isDarkMode }: ScrollingMarqueeProps) {
  const row1 = [
    { text: 'TP x STUDIO // WEB DEV & UI/UX LAB', icon: <Rocket className="w-3.5 h-3.5 text-indigo-400" /> },
    { text: 'NEXT.JS 15 & REACT 19 STREAMING', icon: <Code className="w-3.5 h-3.5 text-cyan-400" /> },
    { text: 'FIGMA 5.0 ATOMIC DESIGN TOKENS', icon: <Palette className="w-3.5 h-3.5 text-rose-400" /> },
    { text: 'IDEA TO LAUNCH INCUBATION PIPELINE', icon: <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> },
    { text: 'STRICT TYPESCRIPT 5.8 (ZERO ANY)', icon: <Terminal className="w-3.5 h-3.5 text-amber-400" /> },
    { text: '100/100 LIGHTHOUSE CORE WEB VITALS', icon: <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" /> },
  ];

  const row2 = [
    { text: 'SUB-FRAME SPRING MOTION (60FPS)', icon: <Zap className="w-3.5 h-3.5 text-emerald-400" /> },
    { text: 'TPXSTUDIO.VERCEL.APP', icon: <Globe className="w-3.5 h-3.5 text-indigo-400" /> },
    { text: 'REAL-TIME WEBSOCKETS & WEBRTC P2P', icon: <Cpu className="w-3.5 h-3.5 text-cyan-400" /> },
    { text: 'RESPONSIVE VIEWPORT BREAKPOINTS', icon: <Layers className="w-3.5 h-3.5 text-amber-400" /> },
    { text: 'POSTGRESQL & PRISMA EDGE SCHEMA', icon: <Terminal className="w-3.5 h-3.5 text-purple-400" /> },
  ];

  return (
    <div className="py-12 relative overflow-hidden border-y border-zinc-800/40 select-none">
      {/* Side Fade Mask Gradients */}
      <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-36 bg-gradient-to-r from-[#09090b] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-36 bg-gradient-to-l from-[#09090b] to-transparent z-10 pointer-events-none" />

      <div className="flex flex-col gap-2">
        <MarqueeRow items={row1} baseVelocity={-1.8} isDarkMode={isDarkMode} />
        <MarqueeRow items={row2} baseVelocity={1.8} isDarkMode={isDarkMode} />
      </div>
    </div>
  );
}
