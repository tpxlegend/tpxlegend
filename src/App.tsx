import React, { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import ProjectsSection from './components/ProjectsSection';
import SamplePreviewSection from './components/SamplePreviewSection';
import IdeaToLaunchSection from './components/IdeaToLaunchSection';
import WebDevSection from './components/WebDevSection';
import DesignUiUxSection from './components/DesignUiUxSection';
import OurStackSection from './components/OurStackSection';
import AboutSection from './components/AboutSection';
import ResumeModal from './components/ResumeModal';
import InteractivePlayground from './components/InteractivePlayground';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import CommandPalette from './components/CommandPalette';
import ScrollProgress from './components/ScrollProgress';
import IntroPreloader from './components/IntroPreloader';
import ScrollingMarquee from './components/ScrollingMarquee';
import ScrollTextReveal from './components/ScrollTextReveal';
import FloatingTabDock from './components/FloatingTabDock';
import { LiveBackground } from './components/LiveBackground';
import { setMuted } from './utils/audio';
import { updateActiveSectionSeo } from './utils/seo';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isMuted, setIsMutedState] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [hasCompletedIntro, setHasCompletedIntro] = useState(false);
  const [commissionScope, setCommissionScope] = useState<string>('');
  const [activeSectionId, setActiveSectionId] = useState('hero');
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth inertia scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.3,
      infinite: false,
    });

    lenisRef.current = lenis;
    (window as any).__lenis = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    const rafId = requestAnimationFrame(raf);

    // Initial check from URL hash for direct SEO category deep linking
    const initialHash = window.location.hash.replace('#', '').trim();
    if (initialHash) {
      setActiveSectionId(initialHash);
      updateActiveSectionSeo(initialHash, false);
      setTimeout(() => {
        const el = document.getElementById(initialHash);
        if (el) {
          lenis.scrollTo(el, { offset: -70, duration: 1.2 });
        }
      }, 600);
    } else {
      updateActiveSectionSeo('hero', false);
    }

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Sync mute state with Web Audio synthesizer
  const handleSetIsMuted = (val: boolean) => {
    setIsMutedState(val);
    setMuted(val);
  };

  // Sync Dark/Light theme class on document element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.body.className =
        'bg-[#09090b] text-zinc-100 antialiased selection:bg-indigo-500/30 selection:text-indigo-200 overflow-x-hidden min-h-screen';
    } else {
      document.documentElement.classList.remove('dark');
      document.body.className =
        'bg-zinc-50 text-zinc-900 antialiased selection:bg-indigo-500/30 selection:text-indigo-800 overflow-x-hidden min-h-screen';
    }
  }, [isDarkMode]);

  // Global ⌘K / Ctrl+K keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const scrollToSection = (id: string) => {
    setActiveSectionId(id);
    updateActiveSectionSeo(id, true);

    const el = document.getElementById(id);
    if (lenisRef.current && el) {
      lenisRef.current.scrollTo(el, { offset: -70, duration: 1.1 });
    } else if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleEstimateCommission = (summary: string) => {
    setCommissionScope(summary);
    scrollToSection('contact');
  };

  return (
    <div
      id="app-root"
      className={`min-h-screen relative transition-colors duration-300 ${
        isDarkMode ? 'bg-[#09090b] text-zinc-100 bg-noise bg-grid-pattern' : 'bg-zinc-50 text-zinc-900 bg-grid-pattern-light'
      }`}
    >
      {/* Live Interactive Ambient Background Canvas */}
      <LiveBackground isDarkMode={isDarkMode} />

      {/* Intro Preloader Sequence */}
      {!hasCompletedIntro && (
        <IntroPreloader
          onComplete={() => setHasCompletedIntro(true)}
          isDarkMode={isDarkMode}
        />
      )}

      {/* Top Scroll Indicator & Floating Scroll-To-Top Button */}
      <ScrollProgress isDarkMode={isDarkMode} />

      {/* Custom Spring Cursor */}
      <CustomCursor isMuted={isMuted} />

      {/* Floating Glass Navbar */}
      <Navbar
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        isMuted={isMuted}
        setIsMuted={handleSetIsMuted}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        onOpenResume={() => setIsResumeModalOpen(true)}
      />

      {/* Main Content Sections */}
      <main id="main-content" className="relative z-10 pb-16 sm:pb-20">
        {/* [00 // OVERVIEW] Hero Section */}
        <Hero
          isDarkMode={isDarkMode}
          onExploreProjects={() => scrollToSection('projects')}
          onContactClick={() => scrollToSection('contact')}
        />

        {/* Dynamic Velocity Infinite Marquee */}
        <ScrollingMarquee isDarkMode={isDarkMode} />

        {/* [01 // OUR SERVICES] Modern Web Dev, UI/UX, & Launch Services */}
        <ServicesSection isDarkMode={isDarkMode} />

        {/* [02 // OUR PROJECTS] Shipped Production Systems & Interactive Demos */}
        <ProjectsSection isDarkMode={isDarkMode} />

        {/* [03 // SAMPLE PREVIEW] Live Deployed Web App Previews & Viewport Sandbox */}
        <SamplePreviewSection isDarkMode={isDarkMode} />

        {/* [04 // IDEA TO LAUNCH] 6-Phase Incubation Pipeline & Interactive Estimator */}
        <IdeaToLaunchSection
          isDarkMode={isDarkMode}
          onEstimateCommission={handleEstimateCommission}
        />

        {/* [04 // WEB DEV] Technical Architecture, Code Sandbox & Core Web Vitals */}
        <WebDevSection isDarkMode={isDarkMode} />

        {/* [05 // UI/UX DESIGN] Design Tokens, Micro-Interactions & Wireframe Comparison */}
        <DesignUiUxSection isDarkMode={isDarkMode} />

        {/* [06 // OUR STACK] Categorized Stack Breakdown & 3D Isometric Architecture */}
        <OurStackSection isDarkMode={isDarkMode} />

        {/* [07 // STUDIO ORIGIN] Philosophy & Craft Bento Grid */}
        <AboutSection isDarkMode={isDarkMode} />

        {/* Scroll-driven Manifesto Text Scrubbing */}
        <ScrollTextReveal isDarkMode={isDarkMode} />

        {/* [08 // SANDBOX] Interactive Tactical Sandbox */}
        <InteractivePlayground isDarkMode={isDarkMode} />

        {/* [09 // DISPATCH] Direct Commission & Contact */}
        <ContactSection isDarkMode={isDarkMode} prefilledScope={commissionScope} />
      </main>

      {/* Mini Floating Quick-Jump Tab Dock */}
      <FloatingTabDock
        isDarkMode={isDarkMode}
        activeSection={activeSectionId}
        onTabSelect={scrollToSection}
      />

      {/* Footer */}
      <Footer isDarkMode={isDarkMode} />

      {/* Interactive Resume Modal */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
        isDarkMode={isDarkMode}
      />

      {/* Command Palette (⌘K) Modal */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        isMuted={isMuted}
        setIsMuted={handleSetIsMuted}
        onOpenResume={() => setIsResumeModalOpen(true)}
        onSelectProject={(_id) => {
          scrollToSection('projects');
        }}
      />
    </div>
  );
}
