import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Sun,
  Moon,
} from 'lucide-react';
import { playClickSound } from '../utils/audio';
import { TPXLogo } from './TPXLogo';
import { updateActiveSectionSeo } from '../utils/seo';

interface NavbarProps {
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
  isMuted?: boolean;
  setIsMuted?: (val: boolean) => void;
  onOpenCommandPalette?: () => void;
}

export const NAV_ITEMS = [
  { id: 'hero', code: '00', label: 'OVERVIEW', shortLabel: 'Overview', icon: 'Home' },
  { id: 'services', code: '01', label: 'OUR SERVICES', shortLabel: 'Services', icon: 'Layers' },
  { id: 'projects', code: '02', label: 'OUR PROJECTS', shortLabel: 'Projects', icon: 'Code2' },
  { id: 'idea-to-launch', code: '03', label: 'IDEA TO LAUNCH', shortLabel: 'Launch', icon: 'Rocket' },
  { id: 'web-development', code: '04', label: 'WEB DEV', shortLabel: 'Web Dev', icon: 'Terminal' },
  { id: 'design-uiux', code: '05', label: 'UI/UX DESIGN', shortLabel: 'Design', icon: 'Sparkles' },
  { id: 'our-stack', code: '06', label: 'OUR STACK', shortLabel: 'Our Stack', icon: 'Cpu' },
  { id: 'about', code: '07', label: 'STUDIO ORIGIN', shortLabel: 'Origin', icon: 'BookOpen' },
  { id: 'playground', code: '08', label: 'SANDBOX', shortLabel: 'Sandbox', icon: 'Gamepad2' },
  { id: 'contact', code: '09', label: 'DISPATCH', shortLabel: 'Dispatch', icon: 'Mail' },
];

export default function Navbar({
  isDarkMode,
  setIsDarkMode,
}: NavbarProps) {
  const [activeSection, setActiveSection] = useState('hero');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 40);

          // Section tracking
          const scrollPosition = window.scrollY + 220;
          for (const item of [...NAV_ITEMS].reverse()) {
            const el = document.getElementById(item.id);
            if (el && el.offsetTop <= scrollPosition) {
              if (activeSection !== item.id) {
                setActiveSection(item.id);
                updateActiveSectionSeo(item.id, true);
              }
              break;
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeSection]);

  const scrollToSection = (id: string) => {
    playClickSound();
    setActiveSection(id);
    updateActiveSectionSeo(id, true);
    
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

  const toggleTheme = () => {
    playClickSound();
    setIsDarkMode(!isDarkMode);
  };

  return (
    <>
      <header
        id="main-navbar"
        className="fixed top-0 left-0 right-0 z-40 flex justify-center items-center px-2 sm:px-4 py-2.5 sm:py-3.5 pointer-events-none"
      >
        <motion.nav
          initial={{ y: -25, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className={`pointer-events-auto flex items-center justify-between gap-1.5 sm:gap-3 px-3 sm:px-4 py-2 rounded-2xl transition-all duration-300 border max-w-7xl w-full ${
            isDarkMode
              ? isScrolled
                ? 'bg-zinc-950/95 backdrop-blur-xl border-zinc-700/80 shadow-2xl shadow-black/80'
                : 'bg-zinc-950/80 backdrop-blur-lg border-zinc-800/80 shadow-lg shadow-black/40'
              : isScrolled
                ? 'bg-white/95 backdrop-blur-xl border-zinc-300 shadow-xl shadow-zinc-300/30'
                : 'bg-zinc-100/90 backdrop-blur-lg border-zinc-300/80 shadow-md'
          }`}
        >
          {/* Official TPX STUDIO Logo */}
          <button
            id="nav-logo-btn"
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-1 group cursor-pointer focus:outline-none pr-1"
          >
            <TPXLogo size="sm" showText={true} glow={true} animated={true} />
          </button>

          {/* Desktop Nav Links - Full Tab Set for Large Screens */}
          <div className="hidden lg:flex items-center gap-0.5 px-1.5 py-1 rounded-xl bg-zinc-900/60 border border-zinc-800/80 font-mono text-[10px] overflow-x-auto max-w-2xl scrollbar-none">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-2 py-1 rounded-lg transition-colors duration-150 cursor-pointer flex items-center gap-1 whitespace-nowrap ${
                    isActive
                      ? isDarkMode
                        ? 'text-white font-bold'
                        : 'text-zinc-950 font-bold'
                      : isDarkMode
                        ? 'text-zinc-400 hover:text-zinc-200'
                        : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavSegment"
                      className={`absolute inset-0 rounded-lg -z-10 ${
                        isDarkMode
                          ? 'bg-gradient-to-r from-indigo-600/80 to-cyan-600/80 border border-indigo-500/50 shadow-md shadow-indigo-500/20'
                          : 'bg-indigo-100 border border-indigo-300 shadow-sm'
                      }`}
                      transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                    />
                  )}
                  <span className="text-indigo-400/80 text-[8px] font-bold">{item.code}</span>
                  <span>{item.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Control Utility Buttons */}
          <div className="flex items-center gap-1 sm:gap-1.5">
            {/* Theme Toggle */}
            <button
              id="nav-theme-toggle-btn"
              onClick={toggleTheme}
              aria-label={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className={`p-1.5 rounded-xl border transition-all cursor-pointer ${
                isDarkMode
                  ? 'bg-zinc-900 border-zinc-700 text-amber-300 hover:bg-zinc-800'
                  : 'bg-zinc-100 border-zinc-300 text-indigo-600 hover:bg-zinc-200'
              }`}
              title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDarkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
          </div>
        </motion.nav>
      </header>
    </>
  );
}
