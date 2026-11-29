import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  activePage: 'portfolio' | 'live-demo';
  onNavigate: (id: string) => void;
  onOpenLiveDemo: () => void;
  onOpenContact: () => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'live-demo', label: 'Live Demo' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({
  activeSection,
  activePage,
  onNavigate,
  onOpenLiveDemo,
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
    if (id === 'live-demo') {
      onOpenLiveDemo();
    } else {
      onNavigate(id);
    }
  };

  return (
    <div className="sticky top-3 sm:top-4 z-40 w-full px-4 sm:px-6 pointer-events-none">
      <header
        className={`max-w-[1140px] mx-auto pointer-events-auto rounded-2xl bg-white/90 backdrop-blur-md border transition-all duration-200 ${
          isScrolled
            ? 'border-zinc-200/90 shadow-[0_10px_32px_rgba(20,20,20,0.08)]'
            : 'border-zinc-200/75 shadow-[0_6px_24px_rgba(20,20,20,0.05)]'
        }`}
      >
        <div className="px-5 sm:px-7 h-[64px] sm:h-[68px] flex items-center justify-between gap-8">
          {/* Zone 1: Brand Icon + Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#141414] whitespace-nowrap shrink-0 flex items-center gap-2.5 transition-transform duration-150 hover:scale-[1.02]"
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
          </a>

          {/* Zone 2: Desktop Nav Links */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6 lg:gap-7">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.id === 'live-demo'
                  ? activePage === 'live-demo'
                  : activePage === 'portfolio' && activeSection === link.id;

              return (
                <a
                  key={link.id}
                  href={link.id === 'live-demo' ? '#live-demo' : `#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`relative text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 py-1 ${
                    isActive ? 'text-[#F26722]' : 'text-[#3F3F46] hover:text-[#141414]'
                  }`}
                >
                  {link.label}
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

          {/* Zone 3: Primary CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenContact}
              className="hidden sm:inline-flex items-center gap-2.5 group cursor-pointer"
            >
              <span className="px-4 py-2 rounded-xl bg-[#141414] group-hover:bg-[#27272A] text-white text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150">
                Let&apos;s Talk
              </span>
              <ArrowRight className="w-4 h-4 text-[#F26722] transition-transform duration-150 group-hover:translate-x-0.5" />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-xl text-[#141414] hover:bg-zinc-100 transition-colors cursor-pointer"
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
              className="md:hidden border-t border-zinc-100 px-5 py-4 space-y-1.5 rounded-b-2xl"
            >
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.id === 'live-demo'
                    ? activePage === 'live-demo'
                    : activePage === 'portfolio' && activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.id === 'live-demo' ? '#live-demo' : `#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.id);
                    }}
                    className={`block py-2 text-sm font-medium rounded-xl px-3 transition-colors ${
                      isActive
                        ? 'text-[#F26722] bg-[#FAF6F3]'
                        : 'text-[#3F3F46] hover:text-[#141414] hover:bg-zinc-50'
                    }`}
                  >
                    {link.label}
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
                  className="w-full py-2.5 px-4 rounded-xl bg-[#141414] text-white text-sm font-medium flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowRight className="w-4 h-4 text-[#F26722]" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
}
