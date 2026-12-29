import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Menu, X, Sun, Moon } from 'lucide-react';
import { TabHoverDoodle } from './HoverDoodle';

interface NavbarProps {
  activeSection: string;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  onNavigate: (id: string) => void;
  onOpenContact: () => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({
  activeSection,
  isDarkMode,
  onToggleDarkMode,
  onNavigate,
  onOpenContact,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <div className="sticky top-3 sm:top-4 z-40 w-full px-4 sm:px-6 pointer-events-none">
      <header
        className={`max-w-[1140px] mx-auto pointer-events-auto rounded-2xl bg-white/90 dark:bg-[#141417]/90 backdrop-blur-md border transition-all duration-200 ${
          isScrolled
            ? 'border-zinc-200/90 dark:border-zinc-800 shadow-[0_10px_32px_rgba(20,20,20,0.08)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.45)]'
            : 'border-zinc-200/75 dark:border-zinc-800/80 shadow-[0_6px_24px_rgba(20,20,20,0.05)] dark:shadow-[0_8px_28px_rgba(0,0,0,0.3)]'
        }`}
      >
        <div className="px-5 sm:px-7 h-[64px] sm:h-[68px] flex items-center justify-between gap-6">
          {/* Zone 1: Brand Icon + Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="group relative font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#141414] dark:text-[#F4F4F5] whitespace-nowrap shrink-0 flex items-center gap-2.5 transition-transform duration-150 hover:scale-[1.02]"
            aria-label="TP x STUDIO Home"
          >
            <img
              src="/android-chrome-192x192.png"
              alt="TP x STUDIO Icon"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg object-contain shrink-0"
            />
            <span className="flex items-baseline gap-1.5">
              <span>TP</span>
              <span className="text-[#F26722]">x</span>
              <span>STUDIO</span>
            </span>
            <TabHoverDoodle />
          </a>

          {/* Zone 2: Desktop Nav Links */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6 lg:gap-7">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;

              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`group relative text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 py-1 ${
                    isActive
                      ? 'text-[#F26722]'
                      : 'text-[#3F3F46] dark:text-zinc-400 hover:text-[#141414] dark:hover:text-white'
                  }`}
                >
                  <span>{link.label}</span>
                  <TabHoverDoodle />
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      aria-hidden="true"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute left-1/2 -translate-x-1/2 -bottom-0.5 w-4 h-[2px] rounded-full bg-[#F26722]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Theme Toggle + Primary CTA */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {/* Dark Mode Toggle Button */}
            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="group relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-zinc-200/80 dark:border-zinc-700/80 bg-[#FAF6F3] dark:bg-[#1E1E24] text-[#141414] dark:text-[#F4F4F5] hover:border-[#F26722]/60 dark:hover:border-[#F26722]/60 hover:text-[#F26722] dark:hover:text-[#F26722] flex items-center justify-center transition-all duration-200 cursor-pointer"
            >
              <AnimatePresence mode="wait" initial={false}>
                {isDarkMode ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -60, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 60, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center justify-center"
                  >
                    <Sun className="w-4 h-4 text-[#F26722]" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 60, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -60, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center justify-center"
                  >
                    <Moon className="w-4 h-4" />
                  </motion.span>
                )}
              </AnimatePresence>
              <TabHoverDoodle />
            </button>

            <button
              type="button"
              onClick={onOpenContact}
              className="hidden sm:inline-flex items-center gap-2.5 group relative cursor-pointer"
            >
              <span className="pbr-sheen-btn relative px-4 py-2 rounded-xl bg-[#141414] dark:bg-[#F26722] group-hover:bg-[#27272A] dark:group-hover:bg-[#DC5816] text-white text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150">
                Let&apos;s Talk
              </span>
              <ArrowRight className="w-4 h-4 text-[#F26722] transition-transform duration-150 group-hover:translate-x-0.5" />
              <TabHoverDoodle />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-xl text-[#141414] dark:text-[#F4F4F5] hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden border-t border-zinc-100 dark:border-zinc-800 px-5 py-4 space-y-1.5 rounded-b-2xl"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.id);
                    }}
                    className={`group relative block py-2 text-sm font-medium rounded-xl px-3 transition-colors ${
                      isActive
                        ? 'text-[#F26722] bg-[#FAF6F3] dark:bg-zinc-800/80'
                        : 'text-[#3F3F46] dark:text-zinc-300 hover:text-[#141414] dark:hover:text-white hover:bg-zinc-50 dark:hover:bg-zinc-800/50'
                    }`}
                  >
                    <span>{link.label}</span>
                  </a>
                );
              })}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenContact();
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#141414] dark:bg-[#F26722] text-white text-sm font-medium flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowRight className="w-4 h-4 text-[#F26722] dark:text-white" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
}
