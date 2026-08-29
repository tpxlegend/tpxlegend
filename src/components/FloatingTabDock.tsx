import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import {
  Home,
  Layers,
  Code2,
  Monitor,
  Rocket,
  Terminal,
  Sparkles,
  Cpu,
  BookOpen,
  FileText,
  Gamepad2,
  Mail,
} from 'lucide-react';
import { playClickSound } from '../utils/audio';
import { updateActiveSectionSeo } from '../utils/seo';

export interface TabItem {
  id: string;
  code: string;
  label: string;
  shortLabel: string;
  icon: React.ReactNode;
  color: string;
}

export const ALL_STUDIO_TABS: TabItem[] = [
  { id: 'hero', code: '00', label: 'OVERVIEW', shortLabel: 'Overview', icon: <Home className="w-3 h-3 sm:w-3.5 sm:h-3.5" />, color: 'text-indigo-400' },
  { id: 'services', code: '01', label: 'OUR SERVICES', shortLabel: 'Services', icon: <Layers className="w-3 h-3 sm:w-3.5 sm:h-3.5" />, color: 'text-indigo-400' },
  { id: 'projects', code: '02', label: 'OUR PROJECTS', shortLabel: 'Projects', icon: <Code2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />, color: 'text-cyan-400' },
  { id: 'sample-preview', code: '03', label: 'SAMPLE PREVIEWS', shortLabel: 'Previews', icon: <Monitor className="w-3 h-3 sm:w-3.5 sm:h-3.5" />, color: 'text-indigo-400' },
  { id: 'idea-to-launch', code: '04', label: 'IDEA TO LAUNCH', shortLabel: 'Launch', icon: <Rocket className="w-3 h-3 sm:w-3.5 sm:h-3.5" />, color: 'text-rose-400' },
  { id: 'web-development', code: '05', label: 'WEB DEV', shortLabel: 'Web Dev', icon: <Terminal className="w-3 h-3 sm:w-3.5 sm:h-3.5" />, color: 'text-emerald-400' },
  { id: 'design-uiux', code: '06', label: 'UI/UX DESIGN', shortLabel: 'Design', icon: <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />, color: 'text-cyan-400' },
  { id: 'our-stack', code: '07', label: 'OUR STACK', shortLabel: 'Our Stack', icon: <Cpu className="w-3 h-3 sm:w-3.5 sm:h-3.5" />, color: 'text-purple-400' },
  { id: 'about', code: '08', label: 'STUDIO ORIGIN', shortLabel: 'Origin', icon: <BookOpen className="w-3 h-3 sm:w-3.5 sm:h-3.5" />, color: 'text-amber-400' },
  { id: 'playground', code: '09', label: 'SANDBOX', shortLabel: 'Sandbox', icon: <Gamepad2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />, color: 'text-emerald-400' },
  { id: 'contact', code: '10', label: 'DISPATCH', shortLabel: 'Dispatch', icon: <Mail className="w-3 h-3 sm:w-3.5 sm:h-3.5" />, color: 'text-rose-400' },
];

interface FloatingTabDockProps {
  isDarkMode: boolean;
  activeSection?: string;
  onTabSelect?: (id: string) => void;
}

export default function FloatingTabDock({ isDarkMode, activeSection, onTabSelect }: FloatingTabDockProps) {
  const [activeTab, setActiveTab] = useState(activeSection || 'hero');
  const navContainerRef = useRef<HTMLDivElement | null>(null);

  // Sync internal state when external activeSection changes
  useEffect(() => {
    if (activeSection && activeSection !== activeTab) {
      setActiveTab(activeSection);
    }
  }, [activeSection]);

  // Track active section on scroll if not controlled
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollPos = window.scrollY + window.innerHeight * 0.35;
          for (const tab of [...ALL_STUDIO_TABS].reverse()) {
            const el = document.getElementById(tab.id);
            if (el && el.offsetTop <= scrollPos) {
              if (activeTab !== tab.id) {
                setActiveTab(tab.id);
                updateActiveSectionSeo(tab.id, true);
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
  }, [activeTab]);

  // Keep active tab centered in mobile scroll strip
  useEffect(() => {
    const activeEl = document.getElementById(`floating-tab-${activeTab}`);
    if (activeEl && navContainerRef.current) {
      const container = navContainerRef.current;
      const scrollLeftTarget =
        activeEl.offsetLeft - container.offsetWidth / 2 + activeEl.offsetWidth / 2;
      container.scrollTo({
        left: scrollLeftTarget,
        behavior: 'smooth',
      });
    }
  }, [activeTab]);

  const handleSelect = (id: string) => {
    playClickSound();
    setActiveTab(id);
    updateActiveSectionSeo(id, true);

    if (onTabSelect) {
      onTabSelect(id);
    } else {
      const el = document.getElementById(id);
      if (el) {
        const lenis = (window as any).__lenis;
        if (lenis) {
          lenis.scrollTo(el, { offset: -70, duration: 1.1 });
        } else {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };

  const currentTabObj = ALL_STUDIO_TABS.find((t) => t.id === activeTab) || ALL_STUDIO_TABS[0];

  return (
    <aside
      aria-label="Studio Quick Jump Navigation Dock"
      className="fixed bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center pointer-events-none max-w-[98vw] sm:max-w-[96vw]"
    >
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`pointer-events-auto flex items-center gap-0.5 p-0.5 sm:p-1.5 rounded-xl sm:rounded-2xl border transition-all duration-300 shadow-xl backdrop-blur-xl max-w-full ${
          isDarkMode
            ? 'bg-zinc-950/85 border-zinc-800/90 text-zinc-300 shadow-black/90'
            : 'bg-white/90 border-zinc-300/90 text-zinc-800 shadow-zinc-400/25'
        }`}
      >
        {/* Status Indicator Tag on larger screens */}
        <div className="hidden lg:flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-zinc-900/90 border border-zinc-800 font-mono text-[9px] text-zinc-400 mr-0.5 select-none">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-bold text-white tracking-wider">{currentTabObj.code}</span>
        </div>

        {/* Scrollable mini tabs strip */}
        <div
          ref={navContainerRef}
          className="flex items-center gap-0.5 overflow-x-auto scrollbar-none py-0.5 px-0.5 max-w-[94vw] sm:max-w-none"
        >
          {ALL_STUDIO_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`floating-tab-${tab.id}`}
                onClick={() => handleSelect(tab.id)}
                className={`relative shrink-0 px-1 sm:px-2.5 py-1 sm:py-1.5 rounded-lg sm:rounded-xl font-mono text-[9px] sm:text-[11px] font-bold flex items-center gap-1 sm:gap-1.5 transition-all duration-200 cursor-pointer select-none ${
                  isActive
                    ? 'text-white font-black'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40'
                }`}
                title={`${tab.code} // ${tab.label}`}
                aria-label={`Jump to ${tab.label}`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeDockPill"
                    transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                    className="absolute inset-0 rounded-lg sm:rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 shadow-md shadow-indigo-500/30 -z-10"
                  />
                )}
                <span className={isActive ? 'text-white scale-110 transition-transform' : tab.color}>
                  {tab.icon}
                </span>
                
                {/* On mobile: compact mini code or short text; On desktop: full label */}
                <span className="inline sm:hidden text-[8px] tracking-tighter opacity-90">
                  {tab.code}
                </span>
                <span className="hidden xl:inline tracking-tight text-[10px]">
                  {tab.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </motion.div>
    </aside>
  );
}
