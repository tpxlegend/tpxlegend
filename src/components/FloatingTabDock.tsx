import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Home,
  Layers,
  Code2,
  Rocket,
  Terminal,
  Sparkles,
  Cpu,
  BookOpen,
  Gamepad2,
  Mail,
  ChevronUp,
  LayoutGrid,
} from 'lucide-react';
import { playClickSound, playPopSound } from '../utils/audio';

export interface TabItem {
  id: string;
  code: string;
  label: string;
  shortLabel: string;
  icon: React.ReactNode;
  color: string;
}

export const ALL_STUDIO_TABS: TabItem[] = [
  { id: 'hero', code: '00', label: 'OVERVIEW', shortLabel: 'Overview', icon: <Home className="w-3.5 h-3.5" />, color: 'text-indigo-400' },
  { id: 'services', code: '01', label: 'OUR SERVICES', shortLabel: 'Services', icon: <Layers className="w-3.5 h-3.5" />, color: 'text-indigo-400' },
  { id: 'projects', code: '02', label: 'OUR PROJECTS', shortLabel: 'Projects', icon: <Code2 className="w-3.5 h-3.5" />, color: 'text-cyan-400' },
  { id: 'idea-to-launch', code: '03', label: 'IDEA TO LAUNCH', shortLabel: 'Launch', icon: <Rocket className="w-3.5 h-3.5" />, color: 'text-rose-400' },
  { id: 'web-development', code: '04', label: 'WEB DEV', shortLabel: 'Web Dev', icon: <Terminal className="w-3.5 h-3.5" />, color: 'text-emerald-400' },
  { id: 'design-uiux', code: '05', label: 'UI/UX DESIGN', shortLabel: 'Design', icon: <Sparkles className="w-3.5 h-3.5" />, color: 'text-cyan-400' },
  { id: 'our-stack', code: '06', label: 'OUR STACK', shortLabel: 'Our Stack', icon: <Cpu className="w-3.5 h-3.5" />, color: 'text-purple-400' },
  { id: 'about', code: '07', label: 'STUDIO ORIGIN', shortLabel: 'Origin', icon: <BookOpen className="w-3.5 h-3.5" />, color: 'text-amber-400' },
  { id: 'playground', code: '08', label: 'SANDBOX', shortLabel: 'Sandbox', icon: <Gamepad2 className="w-3.5 h-3.5" />, color: 'text-emerald-400' },
  { id: 'guestbook', code: '09', label: 'PEER LOGS', shortLabel: 'Guestbook', icon: <BookOpen className="w-3.5 h-3.5" />, color: 'text-indigo-400' },
  { id: 'contact', code: '10', label: 'DISPATCH', shortLabel: 'Dispatch', icon: <Mail className="w-3.5 h-3.5" />, color: 'text-rose-400' },
];

interface FloatingTabDockProps {
  isDarkMode: boolean;
  onTabSelect?: (id: string) => void;
}

export default function FloatingTabDock({ isDarkMode, onTabSelect }: FloatingTabDockProps) {
  const [activeTab, setActiveTab] = useState('hero');
  const [isHovered, setIsHovered] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      for (const tab of [...ALL_STUDIO_TABS].reverse()) {
        const el = document.getElementById(tab.id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveTab(tab.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSelect = (id: string) => {
    playClickSound();
    setActiveTab(id);
    if (onTabSelect) {
      onTabSelect(id);
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const currentTabObj = ALL_STUDIO_TABS.find((t) => t.id === activeTab) || ALL_STUDIO_TABS[0];

  return (
    <aside
      aria-label="Studio Quick Jump Navigation Dock"
      className="fixed bottom-2.5 sm:bottom-4 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center pointer-events-none max-w-[96vw]"
    >
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`pointer-events-auto flex items-center gap-0.5 sm:gap-1 p-1 sm:p-1.5 rounded-2xl border transition-all duration-300 shadow-2xl backdrop-blur-xl max-w-full overflow-x-auto scrollbar-none ${
          isDarkMode
            ? 'bg-zinc-950/90 border-zinc-800/90 text-zinc-300 shadow-black/80'
            : 'bg-white/95 border-zinc-300 text-zinc-800 shadow-zinc-400/30'
        }`}
      >
        {/* Status Indicator Tag */}
        <div className="hidden lg:flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-zinc-900/80 border border-zinc-800 font-mono text-[9px] text-zinc-400 mr-0.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-bold text-white tracking-wider">{currentTabObj.code}</span>
        </div>

        {/* Tab Items Strip */}
        <nav className="flex items-center gap-0.5">
          {ALL_STUDIO_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`floating-tab-${tab.id}`}
                onClick={() => handleSelect(tab.id)}
                className={`relative px-1.5 sm:px-2.5 py-1 sm:py-1.5 rounded-lg sm:rounded-xl font-mono text-[10px] sm:text-[11px] font-bold flex items-center gap-1 sm:gap-1.5 transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                }`}
                title={`${tab.code} // ${tab.label}`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeDockPill"
                    transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                    className="absolute inset-0 rounded-lg sm:rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 shadow-lg shadow-indigo-500/30 -z-10"
                  />
                )}
                <span className={isActive ? 'text-white' : tab.color}>{tab.icon}</span>
                <span className="hidden xl:inline tracking-tight text-[10px]">{tab.shortLabel}</span>
              </button>
            );
          })}
        </nav>
      </motion.div>
    </aside>
  );
}
