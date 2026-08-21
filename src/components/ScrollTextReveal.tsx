import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'motion/react';
import { Sparkles, Terminal, Copy, Check, Volume2, ShieldCheck, Flame } from 'lucide-react';
import { ScrambleText } from './TextAnimations';
import { playClickSound, playPopSound, playSuccessSound, playLaserSound } from '../utils/audio';

interface ScrollTextRevealProps {
  isDarkMode: boolean;
}

interface WordProps {
  key?: React.Key;
  children: string;
  range: [number, number];
  progress: MotionValue<number>;
  isDarkMode: boolean;
  index: number;
}

function ManifestoWord({ children, range, progress, isDarkMode, index }: WordProps) {
  const [isHovered, setIsHovered] = useState(false);
  const opacity = useTransform(progress, range, [0.22, 1]);
  const y = useTransform(progress, range, [8, 0]);
  const scale = useTransform(progress, range, [0.96, 1]);
  const textShadow = useTransform(
    progress,
    range,
    isDarkMode
      ? ['0px 0px 0px rgba(99, 102, 241, 0)', '0px 0px 18px rgba(99, 102, 241, 0.6)']
      : ['0px 0px 0px rgba(79, 70, 229, 0)', '0px 0px 12px rgba(79, 70, 229, 0.25)']
  );

  return (
    <motion.span
      style={{
        opacity,
        y,
        scale,
        textShadow,
      }}
      onMouseEnter={() => {
        setIsHovered(true);
        playPopSound();
      }}
      onMouseLeave={() => setIsHovered(false)}
      className={`inline-block mx-1 sm:mx-1.5 my-1 transition-colors duration-200 cursor-default select-none ${
        isHovered
          ? 'text-cyan-400 scale-110 !text-shadow-[0_0_25px_#22d3ee]'
          : isDarkMode
            ? 'text-zinc-100 font-extrabold'
            : 'text-zinc-900 font-extrabold'
      }`}
    >
      {children}
    </motion.span>
  );
}

export default function ScrollTextReveal({ isDarkMode }: ScrollTextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const [activePreset, setActivePreset] = useState<'rigor' | 'speed' | 'craft'>('rigor');

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'end 0.35'],
  });

  const manifestoParagraph1 =
    'TP x STUDIO unites strict TypeScript web architecture with pixel-perfect Figma design systems and seamless idea-to-launch execution.';

  const manifestoParagraph2 =
    'Every component is memoized for zero redundant renders, every design token mathematically derived for optical clarity, and every edge build clocked at 100/100 Core Web Vitals.';

  const manifestoParagraph3 =
    'We do not build generic templates. We engineer high-velocity digital instruments that scale without technical debt.';

  const words1 = manifestoParagraph1.split(' ');
  const words2 = manifestoParagraph2.split(' ');
  const words3 = manifestoParagraph3.split(' ');

  const totalWords = words1.length + words2.length + words3.length;

  const handleCopyManifesto = () => {
    const fullText = `${manifestoParagraph1}\n\n${manifestoParagraph2}\n\n${manifestoParagraph3}`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    playSuccessSound();
    setTimeout(() => setCopied(false), 2200);
  };

  const handleAuditoryChime = () => {
    playLaserSound();
  };

  return (
    <section
      ref={containerRef}
      id="manifesto-reveal"
      className="py-28 sm:py-36 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto flex flex-col items-center justify-center text-center relative font-mono select-none"
    >
      {/* Background Subtle Radial Lighting Glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10 overflow-hidden">
        <div className="w-[600px] h-[350px] bg-indigo-500/10 blur-[130px] rounded-full" />
      </div>

      {/* Top Manifesto Status Header */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex flex-wrap items-center justify-center gap-2 mb-8"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-[11px] font-bold border bg-indigo-500/10 border-indigo-500/30 text-indigo-400 shadow-lg shadow-indigo-500/10">
          <Sparkles className="w-3.5 h-3.5 animate-spin-slow text-indigo-400" />
          <span>
            <ScrambleText text="TP x STUDIO ARCHITECTURAL MANIFESTO" />
          </span>
        </div>

        <button
          onClick={handleCopyManifesto}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-bold border transition-all cursor-pointer ${
            isDarkMode
              ? 'bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-zinc-300'
              : 'bg-white border-zinc-300 hover:bg-zinc-100 text-zinc-800'
          }`}
          title="Copy full manifesto"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-emerald-400" />
              <span className="text-emerald-400 font-bold">MANIFESTO COPIED</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              <span>COPY TEXT</span>
            </>
          )}
        </button>

        <button
          onClick={handleAuditoryChime}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[10px] font-bold border bg-indigo-600/15 border-indigo-500/30 text-indigo-300 hover:bg-indigo-600/30 transition-all cursor-pointer"
          title="Play sonic tone"
        >
          <Volume2 className="w-3 h-3 text-cyan-400" />
          <span>SYNTH CHIME</span>
        </button>
      </motion.div>

      {/* Primary Statement 1 with High-Contrast Scroll Illumination */}
      <div className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.6rem] font-heading font-black leading-snug sm:leading-tight max-w-4xl flex flex-wrap justify-center mb-8">
        {words1.map((word, i) => {
          const start = (i / totalWords) * 0.85;
          const end = Math.min(1, start + 0.12);
          return (
            <ManifestoWord
              key={`w1-${i}`}
              index={i}
              range={[start, end]}
              progress={scrollYProgress}
              isDarkMode={isDarkMode}
            >
              {word}
            </ManifestoWord>
          );
        })}
      </div>

      {/* Secondary Statement 2 with Smooth Scroll Illumination */}
      <div className="text-base sm:text-xl md:text-2xl font-sans font-medium text-zinc-400 max-w-3xl flex flex-wrap justify-center leading-relaxed mb-8">
        {words2.map((word, i) => {
          const globalIdx = words1.length + i;
          const start = (globalIdx / totalWords) * 0.85;
          const end = Math.min(1, start + 0.12);
          return (
            <ManifestoWord
              key={`w2-${i}`}
              index={globalIdx}
              range={[start, end]}
              progress={scrollYProgress}
              isDarkMode={isDarkMode}
            >
              {word}
            </ManifestoWord>
          );
        })}
      </div>

      {/* Third Impact Statement */}
      <div className="text-xs sm:text-sm md:text-base font-mono text-cyan-400/90 max-w-2xl flex flex-wrap justify-center leading-relaxed border-t border-zinc-800/80 pt-6">
        {words3.map((word, i) => {
          const globalIdx = words1.length + words2.length + i;
          const start = (globalIdx / totalWords) * 0.85;
          const end = Math.min(1, start + 0.12);
          return (
            <ManifestoWord
              key={`w3-${i}`}
              index={globalIdx}
              range={[start, end]}
              progress={scrollYProgress}
              isDarkMode={isDarkMode}
            >
              {word}
            </ManifestoWord>
          );
        })}
      </div>

      {/* Bottom Subtext Telemetry */}
      <div className="mt-8 flex items-center justify-center gap-3 text-[10px] text-zinc-500 font-mono">
        <span className="flex items-center gap-1">
          <ShieldCheck className="w-3 h-3 text-emerald-400" />
          <span>VERIFIED PROTOCOL</span>
        </span>
        <span>•</span>
        <span>SCROLL SENSITIVE MATRIX</span>
        <span>•</span>
        <span className="text-indigo-400 font-bold">CORE ENGINE ONLINE</span>
      </div>
    </section>
  );
}
