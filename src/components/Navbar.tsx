import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Volume2,
  VolumeX,
  Sun,
  Moon,
  Command,
  Menu,
  X,
  ArrowUpRight,
  Sparkles,
  Terminal,
  Box,
  Server,
  Film,
  Layers,
  Cpu,
  Gamepad2,
  BookOpen,
  Mail,
  ExternalLink,
} from 'lucide-react';
import { playClickSound, playPopSound } from '../utils/audio';
import { ScrambleText } from './TextAnimations';
import { TPXLogo } from './TPXLogo';

interface NavbarProps {
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
  isMuted: boolean;
  setIsMuted: (val: boolean) => void;
  onOpenCommandPalette: () => void;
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
  { id: 'guestbook', code: '09', label: 'PEER LOGS', shortLabel: 'Guestbook', icon: 'BookOpen' },
  { id: 'contact', code: '10', label: 'DISPATCH', shortLabel: 'Dispatch', icon: 'Mail' },
];

export default function Navbar({
  isDarkMode,
  setIsDarkMode,
  isMuted,
  setIsMuted,
  onOpenCommandPalette,
}: NavbarProps) {
  const [activeSection, setActiveSection] = useState('hero');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Section tracking
      const scrollPosition = window.scrollY + 220;
      for (const item of [...NAV_ITEMS].reverse()) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(item.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    playClickSound();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const toggleTheme = () => {
    playPopSound();
    setIsDarkMode(!isDarkMode);
  };

  const toggleMute = () => {
    playPopSound();
    setIsMuted(!isMuted);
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
            {/* Command Palette Trigger */}
            <button
              id="nav-command-btn"
              onClick={() => {
                playPopSound();
                onOpenCommandPalette();
              }}
              aria-label="Open Command Menu (Cmd+K)"
              className={`flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 text-xs font-mono rounded-xl border transition-all cursor-pointer ${
                isDarkMode
                  ? 'bg-zinc-900 hover:bg-zinc-800 border-zinc-700/80 text-zinc-300'
                  : 'bg-zinc-100 hover:bg-zinc-200 border-zinc-300 text-zinc-700'
              }`}
              title="Command Menu (⌘K or Ctrl+K)"
            >
              <Command className="w-3.5 h-3.5 text-indigo-400" />
              <span className="hidden sm:inline text-[10px] font-bold">⌘K</span>
            </button>

            {/* Audio Toggle */}
            <button
              id="nav-sound-toggle-btn"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute Audio FX' : 'Mute Audio FX'}
              className={`p-1.5 rounded-xl border transition-all cursor-pointer ${
                isDarkMode
                  ? isMuted
                    ? 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:text-zinc-300'
                    : 'bg-indigo-950/60 border-indigo-700/60 text-indigo-300 hover:bg-indigo-900/60'
                  : isMuted
                    ? 'bg-zinc-100 border-zinc-200 text-zinc-400 hover:text-zinc-700'
                    : 'bg-indigo-50 border-indigo-300 text-indigo-600 hover:bg-indigo-100'
              }`}
              title={isMuted ? 'Turn Sound FX On' : 'Mute Sound FX'}
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>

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

            {/* Mobile Menu Button */}
            <button
              id="nav-mobile-menu-btn"
              onClick={() => {
                playPopSound();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              aria-label="Toggle navigation menu"
              className={`lg:hidden p-1.5 rounded-xl border transition-colors cursor-pointer ${
                isDarkMode
                  ? 'bg-zinc-900 hover:bg-zinc-800 border-zinc-700 text-zinc-300'
                  : 'bg-zinc-100 hover:bg-zinc-200 border-zinc-300 text-zinc-700'
              }`}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </motion.nav>
      </header>

      {/* Mobile Drawer with all 11 tabs */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.2 }}
            className={`fixed top-18 left-3 right-3 sm:left-4 sm:right-4 z-40 p-4 rounded-2xl border font-mono shadow-2xl lg:hidden max-h-[82vh] overflow-y-auto ${
              isDarkMode
                ? 'bg-zinc-950/95 backdrop-blur-2xl border-zinc-800 text-zinc-200 shadow-black/90'
                : 'bg-white/95 backdrop-blur-2xl border-zinc-300 text-zinc-900 shadow-xl'
            }`}
          >
            <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-zinc-800 text-[10px] sm:text-xs">
              <span className="font-bold text-indigo-400">// DIRECTORY (11 TABS)</span>
              <span className="text-zinc-500 text-[9px]">NAVIGATION</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`p-2 rounded-xl text-left text-[11px] font-bold transition-all flex items-center justify-between cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-md'
                        : isDarkMode
                          ? 'hover:bg-zinc-900 text-zinc-400 hover:text-white bg-zinc-900/40'
                          : 'hover:bg-zinc-100 text-zinc-700 hover:text-zinc-950 bg-zinc-50'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="text-indigo-300 text-[9px] font-mono">{item.code}</span>
                      <span>{item.label}</span>
                    </div>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />}
                  </button>
                );
              })}
            </div>

            <div className="pt-3 mt-2.5 border-t border-zinc-800 flex items-center justify-between text-[10px] sm:text-xs">
              <a
                href="https://discord.gg/tpxstudio"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-400 font-bold flex items-center gap-1 hover:underline"
              >
                <span>JOIN DISCORD</span>
                <ArrowUpRight className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
              </a>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-cyan-400 font-bold flex items-center gap-1 hover:underline cursor-pointer"
              >
                <span>INITIATE PROJECT</span>
                <ArrowUpRight className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
