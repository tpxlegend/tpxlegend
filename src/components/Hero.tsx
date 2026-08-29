import { motion, useScroll, useTransform } from 'motion/react';
import {
  ArrowRight,
  Layers,
  Code2,
  Rocket,
  Sparkles,
} from 'lucide-react';
import { STUDIO_INFO } from '../data/portfolioData';
import { playClickSound, playPopSound } from '../utils/audio';
import { ScrambleText, AnimatedCounter } from './TextAnimations';
import { TPXLogo } from './TPXLogo';
import { useTextScramble } from '../utils/useTextScramble';

interface HeroProps {
  isDarkMode: boolean;
  onExploreProjects: () => void;
  onContactClick: () => void;
}

export default function Hero({ isDarkMode, onExploreProjects: _onExploreProjects, onContactClick: _onContactClick }: HeroProps) {
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 450], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 450], [1, 0.96]);
  const heroY = useTransform(scrollY, [0, 450], [0, 60]);

  // 1.5s Text Scramble Hook for Hero Main Headline Entrance
  const {
    displayText: heroTitle1,
    isScrambling: isScrambling1,
    startScramble: reScrambleHero1,
    containerRef: heroRef1,
  } = useTextScramble('TP', {
    duration: 1500,
    autoStart: true,
    triggerInView: true,
    triggerOnHover: true,
    delay: 150,
  });

  const {
    displayText: heroTitle2,
    isScrambling: isScrambling2,
    startScramble: reScrambleHero2,
    containerRef: heroRef2,
  } = useTextScramble('x STUDIO', {
    duration: 1500,
    autoStart: true,
    triggerInView: true,
    triggerOnHover: true,
    delay: 250,
  });

  const corePillars = [
    { label: 'FULL-STACK WEB APPS', category: 'NEXT.JS 15 & REACT 19' },
    { label: 'UI/UX DESIGN SYSTEMS', category: 'FIGMA & TOKENS' },
    { label: 'IDEA TO LAUNCH PIPELINE', category: 'PRD TO PRODUCTION' },
    { label: 'REAL-TIME & WEBSOCKETS', category: 'WEBRTC & ZERO LAG' },
    { label: 'SUB-SECOND CORE VITALS', category: '100/100 LIGHTHOUSE' },
  ];

  const scrollToSection = (id: string) => {
    playClickSound();
    const el = document.getElementById(id);
    if (el) {
      const lenis = (window as any).__lenis;
      if (lenis) {
        lenis.scrollTo(el, { offset: -70, duration: 1.1 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleHeroTitleClick = () => {
    playPopSound();
    reScrambleHero1();
    reScrambleHero2();
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex flex-col justify-center items-center pt-20 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden select-none"
    >
      {/* Blueprint Container */}
      <motion.div
        style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
        className="max-w-4xl w-full mx-auto relative z-10 flex flex-col items-center"
      >
        {/* Crosshair markers for Digital Brutalism */}
        <div className="absolute -top-2 -left-2 text-zinc-600 font-mono text-xs select-none pointer-events-none">+</div>
        <div className="absolute -top-2 -right-2 text-zinc-600 font-mono text-xs select-none pointer-events-none">+</div>
        <div className="absolute -bottom-2 -left-2 text-zinc-600 font-mono text-xs select-none pointer-events-none">+</div>
        <div className="absolute -bottom-2 -right-2 text-zinc-600 font-mono text-xs select-none pointer-events-none">+</div>

        {/* 3D Logo Emblem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: -15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-2.5 sm:mb-4 flex flex-col items-center"
        >
          <div className="relative group cursor-pointer" onClick={() => playPopSound()}>
            <TPXLogo size="lg" showText={false} glow={true} animated={true} />
          </div>
        </motion.div>

        {/* Monolithic Minimalist Headline with 1.5s Text Scramble Entrance */}
        <div
          className="overflow-hidden py-1 text-center w-full cursor-pointer group"
          onClick={handleHeroTitleClick}
          title="Click to re-scramble"
        >
          <h1
            className={`text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black font-heading tracking-tight leading-none flex flex-wrap justify-center gap-x-2 sm:gap-x-4 select-none break-words transition-all duration-300 ${
              isDarkMode
                ? 'text-transparent bg-clip-text bg-gradient-to-b from-white via-zinc-100 to-zinc-400'
                : 'text-zinc-950'
            }`}
          >
            <span
              ref={heroRef1 as any}
              className={`inline-block ${isScrambling1 ? 'font-mono' : ''}`}
            >
              {heroTitle1}
            </span>
            <span
              ref={heroRef2 as any}
              className={`text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-400 to-rose-400 ${
                isScrambling2 ? 'font-mono' : ''
              }`}
            >
              {heroTitle2}
            </span>
          </h1>
        </div>

        {/* Manifesto & Purpose - Minimalist Sizing */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mt-3 sm:mt-4 space-y-2 max-w-2xl text-center px-2"
        >
          <p
            className={`text-base sm:text-xl md:text-2xl font-bold tracking-tight leading-snug ${
              isDarkMode ? 'text-zinc-100' : 'text-zinc-900'
            }`}
          >
            We forge{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-300 to-emerald-400 font-extrabold">
              visionary web architectures
            </span>
            , magnetic UI/UX systems &amp;{' '}
            <span className="text-rose-400 font-extrabold underline decoration-rose-500/40 decoration-wavy decoration-1">
              idea-to-scale flagships
            </span>.
          </p>

          <p
            className={`text-xs sm:text-sm leading-relaxed font-sans max-w-xl mx-auto ${
              isDarkMode ? 'text-zinc-400' : 'text-zinc-600'
            }`}
          >
            From raw spark to market-ready reality — fusing high-performance TypeScript stacks, sub-frame fluid physics, and relentless aesthetic precision into software people love.
          </p>
        </motion.div>

        {/* Core Pillars Strip (Mini Pills) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-4 sm:mt-5 flex flex-wrap items-center justify-center gap-1.5 max-w-3xl px-2"
        >
          {corePillars.map((badge, bIdx) => (
            <div
              key={bIdx}
              id={`tech-badge-${bIdx}`}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[10px] font-mono transition-all duration-150 ${
                isDarkMode
                  ? 'bg-zinc-900/80 border-zinc-800 text-zinc-300 hover:border-indigo-500/50 hover:text-white'
                  : 'bg-zinc-100 border-zinc-300 text-zinc-800 hover:border-indigo-400'
              }`}
            >
              <span className="text-[8px] font-bold text-cyan-400 uppercase">
                [{badge.category}]
              </span>
              <span className="font-medium">{badge.label}</span>
            </div>
          ))}
        </motion.div>

        {/* Action CTAs (Mini Minimal Buttons) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-6 sm:mt-7 flex flex-wrap items-center justify-center gap-2 w-full max-w-lg px-2"
        >
          {/* Explore Our Services */}
          <button
            id="hero-services-btn"
            onClick={() => scrollToSection('services')}
            className="px-4 py-2 rounded-xl font-mono font-bold text-[11px] bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/25 flex items-center justify-center gap-1.5 cursor-pointer transition-all active:scale-95"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>OUR SERVICES</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          {/* Explore Our Projects */}
          <button
            id="hero-projects-btn"
            onClick={() => scrollToSection('projects')}
            className="px-4 py-2 rounded-xl font-mono font-bold text-[11px] bg-cyan-600 hover:bg-cyan-500 text-white shadow-md shadow-cyan-600/25 flex items-center justify-center gap-1.5 cursor-pointer transition-all active:scale-95"
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>OUR PROJECTS</span>
          </button>

          {/* Idea to Launch Pipeline */}
          <button
            id="hero-idea-launch-btn"
            onClick={() => scrollToSection('idea-to-launch')}
            className="px-4 py-2 rounded-xl font-mono font-bold text-[11px] bg-rose-600 hover:bg-rose-500 text-white shadow-md shadow-rose-600/20 flex items-center justify-center gap-1.5 cursor-pointer transition-all active:scale-95"
          >
            <Rocket className="w-3.5 h-3.5" />
            <span>IDEA TO LAUNCH</span>
          </button>
        </motion.div>

        {/* Live Studio Stats Strip (Compact Minimal Grid) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.75 }}
          className="mt-8 sm:mt-10 w-full grid grid-cols-2 md:grid-cols-4 gap-2 font-mono px-2"
        >
          {STUDIO_INFO.stats.map((stat, sIdx) => (
            <div
              key={sIdx}
              className={`p-2.5 sm:p-3 rounded-xl border text-center transition-all ${
                isDarkMode
                  ? 'bg-zinc-950/60 border-zinc-800/80 hover:border-zinc-700'
                  : 'bg-white/80 border-zinc-200 hover:border-zinc-300 shadow-xs'
              }`}
            >
              <div className="text-lg sm:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-400 to-emerald-400">
                <AnimatedCounter value={stat.value} duration={1.5} />
              </div>
              <div className="text-[10px] font-bold text-zinc-300 mt-0.5 uppercase tracking-wider">
                <ScrambleText text={stat.label} />
              </div>
              <div className="text-[9px] text-zinc-500 mt-0.5 truncate">{stat.detail}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
