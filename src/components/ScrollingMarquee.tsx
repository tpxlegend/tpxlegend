import React from 'react';
import { Sparkles, Zap, Code, Terminal, Layers, Cpu, Globe, Rocket, Palette, CheckCircle2 } from 'lucide-react';

interface ScrollingMarqueeProps {
  isDarkMode: boolean;
}

interface MarqueeRowProps {
  items: Array<{ text: string; icon: React.ReactNode }>;
  direction: 'left' | 'right';
  isDarkMode: boolean;
}

function MarqueeRow({ items, direction, isDarkMode }: MarqueeRowProps) {
  const repeated = [...items, ...items];

  return (
    <div className="flex overflow-hidden whitespace-nowrap select-none py-1.5 w-full">
      <div className={direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'}>
        {repeated.map((item, idx) => (
          <div
            key={idx}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 mx-1.5 rounded-full border text-[11px] font-mono font-medium transition-all ${
              isDarkMode
                ? 'bg-zinc-950/80 border-zinc-800/80 text-zinc-300 hover:border-indigo-500/50 hover:text-white'
                : 'bg-white/90 border-zinc-200 text-zinc-700 hover:border-indigo-400 hover:text-zinc-900 shadow-xs'
            }`}
          >
            <span className="text-indigo-400 shrink-0">{item.icon}</span>
            <span>{item.text}</span>
            <span className="w-1 h-1 rounded-full bg-indigo-500/50 ml-0.5" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ScrollingMarquee({ isDarkMode }: ScrollingMarqueeProps) {
  const row1 = [
    { text: 'TP x STUDIO // LAB', icon: <Rocket className="w-3 h-3 text-indigo-400" /> },
    { text: 'NEXT.JS 15 & REACT 19', icon: <Code className="w-3 h-3 text-cyan-400" /> },
    { text: 'FIGMA ATOMIC DESIGN', icon: <Palette className="w-3 h-3 text-rose-400" /> },
    { text: 'IDEA TO LAUNCH PIPELINE', icon: <Sparkles className="w-3 h-3 text-emerald-400" /> },
    { text: 'STRICT TYPESCRIPT 5.8', icon: <Terminal className="w-3 h-3 text-amber-400" /> },
    { text: '100/100 CORE WEB VITALS', icon: <CheckCircle2 className="w-3 h-3 text-sky-400" /> },
  ];

  const row2 = [
    { text: 'SUB-FRAME SPRING MOTION (60FPS)', icon: <Zap className="w-3 h-3 text-emerald-400" /> },
    { text: 'TPXSTUDIO.VERCEL.APP', icon: <Globe className="w-3 h-3 text-indigo-400" /> },
    { text: 'REAL-TIME WEBSOCKETS & WEBRTC', icon: <Cpu className="w-3 h-3 text-cyan-400" /> },
    { text: 'RESPONSIVE VIEWPORT BREAKPOINTS', icon: <Layers className="w-3 h-3 text-amber-400" /> },
    { text: 'POSTGRESQL & PRISMA EDGE SCHEMA', icon: <Terminal className="w-3 h-3 text-purple-400" /> },
  ];

  return (
    <div className="py-6 relative overflow-hidden border-y border-zinc-800/40 select-none">
      {/* Side Fade Mask Gradients */}
      <div
        className={`absolute left-0 top-0 bottom-0 w-16 sm:w-28 z-10 pointer-events-none ${
          isDarkMode
            ? 'bg-gradient-to-r from-[#050508] to-transparent'
            : 'bg-gradient-to-r from-zinc-50 to-transparent'
        }`}
      />
      <div
        className={`absolute right-0 top-0 bottom-0 w-16 sm:w-28 z-10 pointer-events-none ${
          isDarkMode
            ? 'bg-gradient-to-l from-[#050508] to-transparent'
            : 'bg-gradient-to-l from-zinc-50 to-transparent'
        }`}
      />

      <div className="flex flex-col gap-1.5">
        <MarqueeRow items={row1} direction="left" isDarkMode={isDarkMode} />
        <MarqueeRow items={row2} direction="right" isDarkMode={isDarkMode} />
      </div>
    </div>
  );
}
