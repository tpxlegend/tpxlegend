import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  ArrowRight,
  ExternalLink,
  MapPin,
  Zap,
  Layers,
  Code2,
  Rocket,
  Terminal,
  Sparkles,
  Cpu,
} from 'lucide-react';
import { STUDIO_INFO } from '../data/portfolioData';
import { playClickSound, playPopSound } from '../utils/audio';
import { ScrambleText, SplitCharReveal, SplitWordReveal, AnimatedCounter } from './TextAnimations';
import { TPXLogo } from './TPXLogo';

interface HeroProps {
  isDarkMode: boolean;
  onExploreProjects: () => void;
  onContactClick: () => void;
}

export default function Hero({ isDarkMode, onExploreProjects, onContactClick }: HeroProps) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 500], [1, 0.94]);
  const heroY = useTransform(scrollY, [0, 500], [0, 80]);
  const bgGlowY = useTransform(scrollY, [0, 500], [0, -100]);
  const floater1Y = useTransform(scrollY, [0, 500], [0, -140]);
  const floater2Y = useTransform(scrollY, [0, 500], [0, 120]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth - 0.5) * 30;
      const y = (clientY / window.innerHeight - 0.5) * 30;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const corePillars = [
    { label: 'FULL-STACK WEB APPS', category: 'NEXT.JS 15 & REACT 19' },
    { label: 'UI/UX DESIGN SYSTEMS', category: 'FIGMA 5.0 & TOKENS' },
    { label: 'IDEA TO LAUNCH PIPELINE', category: 'PRD TO PRODUCTION' },
    { label: 'REAL-TIME & WEBSOCKETS', category: 'WEBRTC & ZERO LAG' },
    { label: 'SUB-SECOND CORE VITALS', category: '100/100 LIGHTHOUSE' },
  ];

  const scrollToSection = (id: string) => {
    playClickSound();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[96vh] flex flex-col justify-center items-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden select-none"
    >
      {/* Background Ambient Glows with Multi-layer Parallax */}
      <motion.div
        style={{
          x: mousePos.x * 0.4,
          y: mousePos.y * 0.4,
          translateY: bgGlowY,
        }}
        className="absolute inset-0 pointer-events-none -z-10 flex items-center justify-center transition-transform duration-700 ease-out"
      >
        <div
          className={`w-[680px] h-[680px] rounded-full blur-[160px] opacity-35 animate-pulse-slow ${
            isDarkMode ? 'bg-indigo-600/30' : 'bg-indigo-300/35'
          }`}
        />
        <div
          className={`absolute top-1/4 right-1/4 w-[480px] h-[480px] rounded-full blur-[140px] opacity-25 ${
            isDarkMode ? 'bg-cyan-500/25' : 'bg-cyan-300/30'
          }`}
        />
      </motion.div>

      {/* Floating Web Architecture Badges (Parallax) */}
      <motion.div
        style={{ y: floater1Y, x: mousePos.x * -0.6 }}
        className="hidden lg:flex absolute top-32 left-8 xl:left-16 p-3 rounded-2xl border bg-zinc-950/80 backdrop-blur-md border-zinc-800 text-xs font-mono text-zinc-300 pointer-events-none shadow-xl items-center gap-2.5 z-0"
      >
        <div className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/30 text-indigo-400">
          <Code2 className="w-4 h-4" />
        </div>
        <div>
          <div className="font-bold text-white text-[11px]">REACT 19 + NEXT.JS 15</div>
          <div className="text-[9px] text-zinc-500">Streaming SSR • TypeScript 5.8</div>
        </div>
      </motion.div>

      <motion.div
        style={{ y: floater2Y, x: mousePos.x * 0.6 }}
        className="hidden lg:flex absolute bottom-36 right-8 xl:right-16 p-3 rounded-2xl border bg-zinc-950/80 backdrop-blur-md border-zinc-800 text-xs font-mono text-zinc-300 pointer-events-none shadow-xl items-center gap-2.5 z-0"
      >
        <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
          <Sparkles className="w-4 h-4" />
        </div>
        <div>
          <div className="font-bold text-white text-[11px]">MATHEMATICAL UI/UX</div>
          <div className="text-[9px] text-zinc-500">Atomic Tokens • Figma 5.0</div>
        </div>
      </motion.div>

      {/* Modern Brutalist Blueprint Bounding Container */}
      <motion.div
        style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
        className="max-w-5xl w-full mx-auto relative z-10 flex flex-col items-center"
      >
        {/* Crosshair markers for Digital Brutalism */}
        <div className="absolute -top-3 -left-3 text-zinc-600 font-mono text-sm select-none pointer-events-none">+</div>
        <div className="absolute -top-3 -right-3 text-zinc-600 font-mono text-sm select-none pointer-events-none">+</div>
        <div className="absolute -bottom-3 -left-3 text-zinc-600 font-mono text-sm select-none pointer-events-none">+</div>
        <div className="absolute -bottom-3 -right-3 text-zinc-600 font-mono text-sm select-none pointer-events-none">+</div>

        {/* Official 3D Faceted Logo Emblem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-3 sm:mb-5 flex flex-col items-center"
        >
          <div className="relative group cursor-pointer" onClick={() => playPopSound()}>
            <TPXLogo size="xl" showText={false} glow={true} animated={true} />
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-zinc-900/90 border border-zinc-700/80 text-[9px] font-mono text-cyan-400 font-bold whitespace-nowrap shadow-lg">
              TP x STUDIO
            </div>
          </div>
        </motion.div>

        {/* Main Monolithic Headline with SplitChar Animation */}
        <div className="overflow-hidden py-1 text-center w-full">
          <h1
            className={`text-4xl sm:text-7xl md:text-8xl lg:text-[9.5rem] font-black font-heading tracking-tighter leading-none flex flex-wrap justify-center gap-x-2 sm:gap-x-6 select-none break-words ${
              isDarkMode
                ? 'text-transparent bg-clip-text bg-gradient-to-b from-white via-zinc-100 to-zinc-400'
                : 'text-zinc-950'
            }`}
          >
            <SplitCharReveal text="TP" delay={0.15} />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-400 to-rose-400">
              <SplitCharReveal text="x STUDIO" delay={0.25} />
            </span>
          </h1>
        </div>

        {/* Manifesto & Purpose */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 sm:mt-6 space-y-2.5 sm:space-y-3.5 max-w-3xl text-center px-2"
        >
          <p
            className={`text-lg sm:text-2xl md:text-3xl font-extrabold tracking-tight leading-snug ${
              isDarkMode ? 'text-zinc-100' : 'text-zinc-900'
            }`}
          >
            We forge{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-300 to-emerald-400 font-black">
              visionary web architectures
            </span>
            , magnetic UI/UX systems &{' '}
            <span className="text-rose-400 font-black underline decoration-rose-500/40 decoration-wavy decoration-2">
              idea-to-scale flagships
            </span>{' '}
            that captivate users and disrupt markets.
          </p>

          <p
            className={`text-xs sm:text-sm md:text-base leading-relaxed font-sans max-w-2xl mx-auto ${
              isDarkMode ? 'text-zinc-400' : 'text-zinc-600'
            }`}
          >
            From raw spark to market-ready reality — fusing high-performance TypeScript stacks, sub-frame fluid physics, and relentless aesthetic precision into software people love.
          </p>
        </motion.div>

        {/* Core Pillars Strip */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 max-w-4xl px-2"
        >
          {corePillars.map((badge, bIdx) => (
            <div
              key={bIdx}
              id={`tech-badge-${bIdx}`}
              className={`inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-xl border text-[9px] sm:text-[11px] font-mono transition-all duration-200 hover:scale-105 cursor-default ${
                isDarkMode
                  ? 'bg-zinc-900/80 border-zinc-800 text-zinc-300 hover:border-indigo-500/50 hover:text-white'
                  : 'bg-zinc-100 border-zinc-300 text-zinc-800 hover:border-indigo-400'
              }`}
            >
              <span className="text-[8px] sm:text-[9px] font-bold text-cyan-400 uppercase">
                [{badge.category}]
              </span>
              <span className="font-semibold">{badge.label}</span>
            </div>
          ))}
        </motion.div>

        {/* Action CTAs & Quick Directives */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.75 }}
          className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3.5 w-full max-w-xl sm:max-w-none px-2"
        >
          {/* Explore Our Services */}
          <button
            id="hero-services-btn"
            onClick={() => scrollToSection('services')}
            className="w-full sm:w-auto px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-xl font-mono font-bold text-[11px] sm:text-xs bg-indigo-600 hover:bg-indigo-500 text-white shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer transition-all active:scale-95"
          >
            <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>OUR SERVICES</span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Explore Our Projects */}
          <button
            id="hero-projects-btn"
            onClick={() => scrollToSection('projects')}
            className="w-full sm:w-auto px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-xl font-mono font-bold text-[11px] sm:text-xs bg-cyan-600 hover:bg-cyan-500 text-white shadow-xl shadow-cyan-600/30 flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer transition-all active:scale-95"
          >
            <Code2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>OUR PROJECTS</span>
          </button>

          {/* Idea to Launch Pipeline */}
          <button
            id="hero-idea-launch-btn"
            onClick={() => scrollToSection('idea-to-launch')}
            className="w-full sm:w-auto px-4 sm:px-5 py-2.5 sm:py-3.5 rounded-xl font-mono font-bold text-[11px] sm:text-xs bg-rose-600 hover:bg-rose-500 text-white shadow-lg shadow-rose-600/25 flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer transition-all active:scale-95"
          >
            <Rocket className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>IDEA TO LAUNCH</span>
          </button>

          {/* Commission / Contact */}
          <button
            id="hero-contact-btn"
            onClick={() => scrollToSection('contact')}
            className={`w-full sm:w-auto px-4 sm:px-5 py-2.5 sm:py-3.5 rounded-xl font-mono font-bold text-[11px] sm:text-xs border transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-1.5 sm:gap-2 ${
              isDarkMode
                ? 'bg-zinc-900/90 hover:bg-zinc-800 border-zinc-700 text-zinc-200'
                : 'bg-zinc-100 hover:bg-zinc-200 border-zinc-300 text-zinc-900'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400" />
            <span>COMMISSION STUDIO</span>
          </button>
        </motion.div>

        {/* Live Studio Stats Strip with Animated Counters */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.95 }}
          className="mt-10 sm:mt-14 w-full grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 font-mono px-2"
        >
          {STUDIO_INFO.stats.map((stat, sIdx) => (
            <div
              key={sIdx}
              className={`p-3 sm:p-4 rounded-2xl border text-center transition-all hover:scale-[1.02] ${
                isDarkMode
                  ? 'bg-zinc-950/60 border-zinc-800/80 hover:border-zinc-700'
                  : 'bg-white/80 border-zinc-200 hover:border-zinc-300 shadow-sm'
              }`}
            >
              <div className="text-xl sm:text-2xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-400 to-emerald-400">
                <AnimatedCounter value={stat.value} duration={1.8} />
              </div>
              <div className="text-[10px] sm:text-xs font-bold text-zinc-300 mt-0.5 sm:mt-1 uppercase tracking-wider">
                <ScrambleText text={stat.label} />
              </div>
              <div className="text-[9px] sm:text-[10px] text-zinc-500 mt-0.5 truncate">{stat.detail}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
