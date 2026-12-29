import React, { useState, useEffect, useRef, useCallback } from 'react';
import Lenis from 'lenis';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Download,
  Lightbulb,
  Target,
  Code2,
  BookOpen,
  Users,
  Sparkles,
  Briefcase,
  Laptop,
  User,
  Search,
  Pencil,
  Rocket,
  TrendingUp,
  Mail,
  Phone,
  MapPin,
  Github,
  ExternalLink,
  Heart,
  Check,
  Pause,
  Play,
} from 'lucide-react';
import Navbar from './components/Navbar';
import ScrollProgressBar from './components/ScrollProgressBar';
import {
  HoverDoodleBadge,
  TabHoverDoodle,
  PbrHeroDoodleCharm,
  ScrollAnimatedHeading,
  ScrollAnimatedText,
  DoodleVariant,
} from './components/HoverDoodle';
import PbrTextureDefs from './components/PbrTextureDefs';
import { SpotlightOverlay, useTiltSpotlight } from './components/InteractiveCard';
import MagneticButton from './components/MagneticButton';
import SelectedWorkCarousel from './components/SelectedWorkCarousel';
import FaqSection from './components/FaqSection';
import ProjectModal from './components/ProjectModal';
import ContactModal from './components/ContactModal';
import CvModal from './components/CvModal';
import DoodleLoader from './components/DoodleLoader';
import ClickSpark from './components/react-bits/ClickSpark';
import DotGrid from './components/react-bits/DotGrid';
import RotatingText from './components/react-bits/RotatingText';
import CountUp from './components/react-bits/CountUp';
import ScrollVelocity from './components/react-bits/ScrollVelocity';
import RubberSegment from './components/react-bits/RubberSegment';
import SpotlightCard from './components/react-bits/SpotlightCard';
import {
  HeroIllustration,
  AboutIllustration,
  BigBrainsMockup,
  BoardInsightMockup,
  PgsAppMockup,
  WaveBitsMockup,
  MomeMoviesMockup,
  GetiyMockup,
  SiaBrawlMockup,
  OrangeUnderline,
  SkillIcon,
} from './components/Illustrations';
import {
  ABOUT_TRAITS,
  PRIMARY_SKILLS,
  MORE_SKILLS,
  PROJECTS,
  EXPERIENCES,
  PROCESS_STEPS,
  FAQ_ITEMS,
  CONTACT_INFO,
  ProjectItem,
  SkillItem,
  TraitItem,
  ExperienceItem,
  ProcessStep,
} from './data/portfolioData';
import { updateActiveSectionSeo } from './utils/seo';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const DOODLE_VARIANTS: DoodleVariant[] = ['atom', 'spark', 'code', 'crown'];

function DiscordIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}

function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.95L0 24l6.3-1.65a11.88 11.88 0 0 0 5.76 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42zM12.06 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.91-9.9 2.65 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.9-9.9 9.88zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
    </svg>
  );
}

function renderTraitIcon(icon: TraitItem['icon']) {
  const cls = 'w-4 h-4 text-[#F26722] shrink-0';
  switch (icon) {
    case 'lightbulb':
      return <Lightbulb className={cls} strokeWidth={1.9} />;
    case 'target':
      return <Target className={cls} strokeWidth={1.9} />;
    case 'code':
      return <Code2 className={cls} strokeWidth={1.9} />;
    case 'book':
      return <BookOpen className={cls} strokeWidth={1.9} />;
    case 'team':
      return <Users className={cls} strokeWidth={1.9} />;
    case 'curious':
      return <Sparkles className={cls} strokeWidth={1.9} />;
  }
}

function renderExperienceIcon(icon: ExperienceItem['icon']) {
  const cls = 'w-5 h-5 text-[#141414] dark:text-[#F4F4F5]';
  switch (icon) {
    case 'briefcase':
      return <Briefcase className={cls} strokeWidth={1.9} />;
    case 'code':
      return <Laptop className={cls} strokeWidth={1.9} />;
    case 'user':
      return <User className={cls} strokeWidth={1.9} />;
  }
}

function renderProcessIcon(icon: ProcessStep['icon']) {
  const cls = 'w-5 h-5 text-[#141414] dark:text-[#F4F4F5]';
  switch (icon) {
    case 'discover':
      return <Search className={cls} strokeWidth={1.8} />;
    case 'design':
      return <Pencil className={cls} strokeWidth={1.8} />;
    case 'develop':
      return <Code2 className={cls} strokeWidth={1.8} />;
    case 'deploy':
      return <Rocket className={cls} strokeWidth={1.8} />;
    case 'improve':
      return <TrendingUp className={cls} strokeWidth={1.8} />;
  }
}

function renderProjectMockup(type: ProjectItem['mockupType']) {
  switch (type) {
    case 'wavebits':
      return <WaveBitsMockup />;
    case 'momemovies':
      return <MomeMoviesMockup />;
    case 'getiy':
      return <GetiyMockup />;
    case 'siabrawl':
      return <SiaBrawlMockup />;
    case 'pixelcraft':
      return <BigBrainsMockup />;
    case 'zigoseries':
      return <BoardInsightMockup />;
    case 'penzy':
      return <PgsAppMockup />;
    case 'pinzogo':
      return <BoardInsightMockup />;
    case 'anonyx':
      return <PgsAppMockup />;
    default:
      return <BigBrainsMockup />;
  }
}

const MARQUEE_ITEMS = [
  'Full-Stack Web Apps',
  'Native Android (Kotlin)',
  'Interactive UI Craft',
  'REST APIs & Databases',
  'Open-Source Tools',
  'Lightning Performance',
];
const HERO_ROLES = [
  CONTACT_INFO.title,
  'Android & Kotlin Builder',
  'Interactive UI Crafter',
];
const SKILL_FILTERS = ['All', 'Frontend', 'Backend', 'Tools'] as const;
type SkillFilter = (typeof SKILL_FILTERS)[number];

function matchesSkillFilter(skill: SkillItem, filter: SkillFilter) {
  if (filter === 'All') return true;
  const cat = skill.category.toLowerCase();
  if (filter === 'Frontend') return cat.includes('frontend') || cat.includes('language') || cat.includes('styling');
  if (filter === 'Backend') return cat.includes('backend') || cat.includes('database');
  return cat.includes('workflow') || cat.includes('mobile') || cat.includes('tools') || cat.includes('engineering');
}

interface InteractiveSkillTileProps {
  skill: SkillItem;
  idx: number;
  isSelected: boolean;
  onSelect: () => void;
}

const InteractiveSkillTile: React.FC<InteractiveSkillTileProps> = ({
  skill,
  idx,
  isSelected,
  onSelect,
}) => {
  const { ref, tiltHandlers } = useTiltSpotlight<HTMLButtonElement>({ maxTilt: 8, scale: 1.04 });
  return (
    <motion.button
      ref={ref}
      {...tiltHandlers}
      type="button"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: idx * 0.04, ease: EASE_OUT_EXPO }}
      onClick={onSelect}
      className={`group relative tilt-spotlight-surface flex flex-col items-center justify-center gap-3 py-5 px-2.5 rounded-xl cursor-pointer border ${
        isSelected
          ? 'bg-[#FFF5EE] dark:bg-[#231915] border-[#F26722]/60 shadow-[0_10px_24px_-10px_rgba(242,103,34,0.3)]'
          : 'bg-[#FAF6F3] dark:bg-[#18181C] border-transparent hover:border-[#F26722]/35'
      }`}
    >
      <SpotlightOverlay />
      <HoverDoodleBadge
        variant={DOODLE_VARIANTS[idx % DOODLE_VARIANTS.length]}
        className="top-1.5 right-1.5"
      />
      <span className="relative z-10 transition-transform duration-200 group-hover:scale-110">
        <SkillIcon id={skill.id} />
      </span>
      <span className="relative z-10 text-[12px] font-medium text-[#141414] dark:text-[#F4F4F5] text-center whitespace-nowrap">
        {skill.name}
      </span>
    </motion.button>
  );
};

interface InteractiveExperienceCardProps {
  exp: ExperienceItem;
  idx: number;
  isLast: boolean;
  isDarkMode: boolean;
}

const InteractiveExperienceCard: React.FC<InteractiveExperienceCardProps> = ({
  exp,
  idx,
  isLast,
  isDarkMode,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
      className="relative"
    >
      {/* Dashed Connector on Desktop */}
      {!isLast && (
        <div
          aria-hidden="true"
          className="hidden md:block absolute top-11 left-[calc(100%+4px)] w-6 lg:w-8 border-t border-dashed border-[#F26722]/45 pointer-events-none"
        />
      )}

      <SpotlightCard
        theme={isDarkMode ? 'dark' : 'light'}
        spotlightColor="#F26722"
        intensity={isDarkMode ? 0.34 : 0.42}
        borderGlow={1.1}
        spotlightSize={250}
        proximity={120}
        tabIndex={0}
        className="group h-full flex items-start gap-4 p-5 rounded-2xl transition-colors"
      >
        <HoverDoodleBadge
          variant={DOODLE_VARIANTS[idx % DOODLE_VARIANTS.length]}
          className="top-3 right-3"
        />

        {/* Circle Icon */}
        <div className="relative z-10 w-13 h-13 rounded-full bg-[#FAF6F3] dark:bg-[#1C1C22] border border-zinc-200/60 dark:border-zinc-700/60 flex items-center justify-center shrink-0 transition-all duration-200 group-hover:scale-108 group-hover:border-[#F26722]/50 group-hover:bg-[#FFF1E8] dark:group-hover:bg-[#271B15]">
          {renderExperienceIcon(exp.icon)}
        </div>

        {/* Details */}
        <div className="relative z-10 space-y-1">
          <div className="text-[12px] font-semibold text-[#F26722] tabular-nums">{exp.period}</div>
          <h3 className="font-display text-[17px] font-bold text-[#141414] dark:text-[#F4F4F5] leading-snug group-hover:text-[#F26722] transition-colors">
            {exp.role}
          </h3>
          <div className="text-[12px] font-medium text-[#F26722]/85">{exp.company}</div>
          <ScrollAnimatedText className="text-[13px] leading-relaxed text-[#52525B] dark:text-zinc-400 pt-1">
            {exp.description}
          </ScrollAnimatedText>
        </div>
      </SpotlightCard>
    </motion.div>
  );
};

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('tpx-theme') === 'dark';
    }
    return false;
  });
  const [activeSection, setActiveSection] = useState('home');
  const [showMoreSkills, setShowMoreSkills] = useState(false);
  const [skillFilter, setSkillFilter] = useState<SkillFilter>('All');
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isCvOpen, setIsCvOpen] = useState(false);
  const [activeProcessStep, setActiveProcessStep] = useState<string | null>(null);
  const [hoveredProcessIdx, setHoveredProcessIdx] = useState<number | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [motionOK, setMotionOK] = useState(false);
  const [marqueePaused, setMarqueePaused] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  const handleLoaderComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  // Track reduced-motion preference safely after mount (per React Bits backgrounds guide)
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setMotionOK(!query.matches);
    const onChange = (e: MediaQueryListEvent) => setMotionOK(!e.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  // Sync Tailwind dark mode class and body background/text colors
  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    if (isDarkMode) {
      root.classList.add('dark');
      body.classList.add('dark', 'bg-[#0D0D0F]', 'text-[#F4F4F5]');
      body.classList.remove('bg-white', 'text-[#141414]');
      localStorage.setItem('tpx-theme', 'dark');
    } else {
      root.classList.remove('dark');
      body.classList.remove('dark', 'bg-[#0D0D0F]', 'text-[#F4F4F5]');
      body.classList.add('bg-white', 'text-[#141414]');
      localStorage.setItem('tpx-theme', 'light');
    }
  }, [isDarkMode]);

  // Initialize Lenis smooth-sailing inertia scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.3,
    });

    lenisRef.current = lenis;

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis smooth scrolling until intro loader finishes
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (isLoading) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [isLoading]);

  // Scroll-spy to update active navigation underline
  useEffect(() => {
    const sectionIds = ['home', 'about', 'skills', 'work', 'experience', 'contact'];
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollY) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keep page SEO metadata synchronized with active section
  useEffect(() => {
    updateActiveSectionSeo(activeSection);
  }, [activeSection]);

  const navigateToSection = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el && lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -72, duration: 1.1 });
    } else if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT_INFO.email);
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  const filteredPrimarySkills = PRIMARY_SKILLS.filter((skill) => matchesSkillFilter(skill, skillFilter));
  const filteredMoreSkills = MORE_SKILLS.filter((skill) => matchesSkillFilter(skill, skillFilter));
  const activeStepIdx = activeProcessStep
    ? PROCESS_STEPS.findIndex((s) => s.number === activeProcessStep)
    : -1;
  const railActiveIdx = hoveredProcessIdx !== null ? hoveredProcessIdx : activeStepIdx;
  const railWidthPercent =
    railActiveIdx >= 0 ? (railActiveIdx / (PROCESS_STEPS.length - 1)) * 100 : 0;

  return (
    <ClickSpark
      sparkColor={['#F26722', '#FF9B66', '#FFD0B0']}
      sparkSize={10}
      sparkRadius={22}
      sparkCount={8}
      sparkWidth={2}
      duration={420}
      shape="line"
      disabled={!motionOK}
      className="min-h-screen bg-white dark:bg-[#0D0D0F] text-[#141414] dark:text-[#F4F4F5] transition-colors duration-300"
    >
      {/* Shared SVG PBR material gradients, patterns & lighting filters */}
      <PbrTextureDefs />

      {/* Opening PBR Doodle Loading Screen (1-100%) */}
      <DoodleLoader isVisible={isLoading} onComplete={handleLoaderComplete} />

      {/* Thin Animated Top Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* Sticky Top Header */}
      <Navbar
        activeSection={activeSection}
        onNavigate={navigateToSection}
        onOpenContact={() => setIsContactOpen(true)}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode((prev) => !prev)}
      />

      <motion.main
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
      >
        {/* 1. HERO SECTION */}
        <section
          id="home"
          className="relative isolate bg-white dark:bg-[#0D0D0F] pt-10 pb-16 sm:pt-14 sm:pb-20 overflow-hidden transition-colors duration-300"
        >
          {/* Interactive React Bits DotGrid behind the hero (contained inside section, never fixed) */}
          <div
            aria-hidden="true"
            className="hero-dot-grid-layer pointer-events-none absolute inset-0 z-0 overflow-hidden"
          >
            {motionOK && (
              <DotGrid
                dotSize={3}
                gap={26}
                baseColor={isDarkMode ? '#2E2E38' : '#DDD2C8'}
                activeColor="#F26722"
                proximity={135}
                strength={36}
                shockRadius={210}
                shockStrength={4.5}
                opacity={isDarkMode ? 0.65 : 0.8}
                intro={false}
                dpr={1}
                className="w-full h-full"
              />
            )}
          </div>

          <div className="relative z-10 max-w-[1140px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
              className="lg:col-span-6 space-y-5"
            >
              <div className="space-y-1.5">
                <ScrollAnimatedText className="text-sm sm:text-base font-medium text-[#4A4A4A] dark:text-zinc-400">
                  Hi, I&apos;m
                </ScrollAnimatedText>
                <ScrollAnimatedHeading
                  as="h1"
                  text={CONTACT_INFO.firstName}
                  highlight={CONTACT_INFO.lastName}
                  className="font-display text-5xl sm:text-[58px] font-bold tracking-tight leading-[1.06] text-[#141414] dark:text-[#F4F4F5]"
                />
                <div className="text-base sm:text-[18px] font-medium text-[#52525B] dark:text-zinc-300 pt-1 min-h-[36px] flex items-center">
                  {motionOK ? (
                    <RotatingText
                      texts={HERO_ROLES}
                      effect="slide"
                      direction="up"
                      rotationInterval={3200}
                      staggerDuration={0.02}
                      splitBy="words"
                      animatePresenceMode="wait"
                      transition={{ type: 'tween', duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      pauseOnHover
                      mainClassName="inline-flex overflow-hidden pt-0.5 pb-1.5 leading-snug text-[#52525B] dark:text-zinc-300"
                      splitLevelClassName="overflow-hidden pb-0.5"
                      elementLevelClassName="inline-block"
                    />
                  ) : (
                    <span>{CONTACT_INFO.title}</span>
                  )}
                </div>
              </div>

              <ScrollAnimatedText
                delay={0.14}
                className="text-[14px] sm:text-[15px] leading-[1.7] text-[#52525B] dark:text-zinc-400 max-w-[460px]"
              >
                Turning bold ideas into blazing-fast websites, interactive web apps, and native Android
                experiences. With <span className="font-semibold text-[#141414] dark:text-[#F4F4F5]">3+ years</span>{' '}
                of craft and <span className="font-semibold text-[#141414] dark:text-[#F4F4F5]">50+ shipped builds</span>
                , I engineer digital products that stand out and scale effortlessly.
              </ScrollAnimatedText>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <MagneticButton
                  onClick={() => navigateToSection('work')}
                  className="group relative px-5 py-2.5 rounded-lg bg-[#F26722] hover:bg-[#DC5816] text-white text-sm font-medium inline-flex items-center gap-2 cursor-pointer shadow-xs"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="w-4 h-4" />
                  <TabHoverDoodle />
                </MagneticButton>

                <MagneticButton
                  onClick={() => setIsCvOpen(true)}
                  className="group relative px-5 py-2.5 rounded-lg border border-[#27272A]/85 dark:border-zinc-700 bg-white dark:bg-[#18181C] hover:bg-zinc-50 dark:hover:bg-zinc-800 text-[#141414] dark:text-[#F4F4F5] text-sm font-medium inline-flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <span>Download CV</span>
                  <Download className="w-4 h-4 text-[#F26722]" />
                  <TabHoverDoodle />
                </MagneticButton>
              </div>
            </motion.div>

            {/* Right Illustration + Visible Interactive PBR Enamel Doodle Charms */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="lg:col-span-6 relative flex justify-center lg:justify-end"
            >
              <HeroIllustration />
              {/* Tactile PBR-textured floating doodle charms visible on first load */}
              <PbrHeroDoodleCharm
                variant="atom"
                label="Interactive React atom PBR pin"
                className="hidden sm:block absolute -top-2 left-4 lg:left-2 z-20"
              />
              <PbrHeroDoodleCharm
                variant="code"
                delayed
                label="Interactive code badge PBR pin"
                className="hidden sm:block absolute bottom-8 left-0 lg:-left-2 z-20"
              />
              <PbrHeroDoodleCharm
                variant="spark"
                delayed
                label="Interactive spark star PBR pin"
                className="hidden sm:block absolute top-14 right-2 lg:-right-1 z-20"
              />
            </motion.div>
          </div>

          {/* Clean Unboxed Key Metrics Row below Hero Split */}
          <div className="relative z-10 max-w-[1140px] mx-auto px-5 sm:px-8 mt-10 sm:mt-12">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 pt-7 border-t border-zinc-100 dark:border-zinc-800/80">
              {[
                {
                  content: motionOK ? (
                    <CountUp
                      to={3}
                      from={0}
                      duration={1.1}
                      suffix="+ yrs"
                      trigger="load"
                      startWhen={!isLoading}
                      replayOnHover
                    />
                  ) : (
                    '3+ yrs'
                  ),
                  label: 'Shipping Production Code',
                  target: 'experience',
                },
                {
                  content: motionOK ? (
                    <CountUp
                      to={50}
                      from={0}
                      duration={1.4}
                      suffix="+"
                      trigger="load"
                      startWhen={!isLoading}
                      replayOnHover
                    />
                  ) : (
                    '50+'
                  ),
                  label: 'Web & App Builds Live',
                  target: 'work',
                },
                { content: 'Kotlin + React', label: 'Full-Stack & Android', target: 'skills' },
                { content: 'Direct', label: 'Concept to Launch Craft', target: 'contact' },
              ].map((stat) => (
                <button
                  key={stat.label}
                  type="button"
                  onClick={() => navigateToSection(stat.target)}
                  className="group text-left cursor-pointer transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-[#141414] dark:text-[#F4F4F5] group-hover:text-[#F26722] transition-colors tabular-nums">
                    {stat.content}
                  </div>
                  <div className="text-[12.5px] text-[#71717A] dark:text-zinc-400 mt-0.5">
                    {stat.label}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Velocity-Reactive Editorial Marquee Divider (with WCAG 2.2.2 Pause/Play) */}
        <div className="relative overflow-hidden border-y border-zinc-200/70 dark:border-zinc-800/80 bg-[#FAF6F3]/85 dark:bg-[#111115] py-3 select-none">
          <div aria-hidden="true" className="pr-14 sm:pr-16">
            <ScrollVelocity
              texts={[
                <span key="marquee-row" className="inline-flex items-center gap-10">
                  {MARQUEE_ITEMS.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-10 text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-[#52525B] dark:text-zinc-400 whitespace-nowrap"
                    >
                      <span>{item}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F26722]" />
                    </span>
                  ))}
                </span>,
              ]}
              velocity={motionOK && !marqueePaused ? 38 : 0}
              numCopies={4}
              gap={40}
              pauseOnHover
              fadeEdges
              draggable={motionOK}
              skewWithVelocity={motionOK ? 1.4 : 0}
            />
          </div>
          <button
            type="button"
            onClick={() => setMarqueePaused((prev) => !prev)}
            aria-label={marqueePaused ? 'Play ticker' : 'Pause ticker'}
            title={marqueePaused ? 'Play ticker' : 'Pause ticker'}
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-lg border border-zinc-200/90 dark:border-zinc-700 bg-white/95 dark:bg-[#18181C]/95 text-[#52525B] dark:text-zinc-300 hover:border-[#F26722]/60 hover:text-[#F26722] flex items-center justify-center transition-colors cursor-pointer"
          >
            {marqueePaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
          </button>
        </div>

        {/* 2. ABOUT ME SECTION */}
        <section
          id="about"
          className="bg-[#FAF6F3] dark:bg-[#141417] py-16 sm:py-20 transition-colors duration-300"
        >
          <div className="max-w-[1140px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Illustration */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
              className="lg:col-span-5 flex justify-center"
            >
              <AboutIllustration />
            </motion.div>

            {/* Right Bio & 6 Traits */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.05, ease: EASE_OUT_EXPO }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-block">
                <ScrollAnimatedHeading
                  text="About Me"
                  className="font-display text-2xl sm:text-[26px] font-bold text-[#141414] dark:text-[#F4F4F5] tracking-tight"
                />
                <OrangeUnderline className="w-11 h-2 mt-1" />
              </div>

              <ScrollAnimatedText className="text-[14px] sm:text-[15px] leading-[1.7] text-[#52525B] dark:text-zinc-400 max-w-[540px]">
                <span className="font-semibold text-[#141414] dark:text-[#F4F4F5]">
                  Code that performs. Design that sticks.
                </span>{' '}
                I craft production-ready web platforms, interactive browser experiences, and open-source Android
                apps in Kotlin &amp; Jetpack Compose—obsessing over crisp UI, modular architecture, and real-world
                speed.
              </ScrollAnimatedText>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 pt-2">
                {ABOUT_TRAITS.map((trait, idx) => (
                  <motion.div
                    key={trait.label}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: idx * 0.05, ease: EASE_OUT_EXPO }}
                    tabIndex={0}
                    className="group relative flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-white/80 dark:bg-[#1A1A1F] border border-transparent hover:border-[#F26722]/30 hover:-translate-y-0.5 transition-all duration-200 cursor-default"
                  >
                    <HoverDoodleBadge
                      variant={DOODLE_VARIANTS[idx % DOODLE_VARIANTS.length]}
                      className="-top-2 -right-1.5"
                    />
                    {renderTraitIcon(trait.icon)}
                    <span className="text-[13px] font-medium text-[#141414] dark:text-[#F4F4F5] whitespace-nowrap">
                      {trait.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* 3. SKILLS & TECHNOLOGIES SECTION */}
        <section
          id="skills"
          className="bg-white dark:bg-[#0D0D0F] pt-16 pb-12 sm:pt-20 sm:pb-14 transition-colors duration-300"
        >
          <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
              className="mb-8 flex flex-wrap items-end justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="inline-block">
                  <ScrollAnimatedHeading
                    text="Skills & Technologies"
                    className="font-display text-2xl sm:text-[26px] font-bold text-[#141414] dark:text-[#F4F4F5] tracking-tight"
                  />
                  <OrangeUnderline className="w-11 h-2 mt-1" />
                </div>
                <p className="text-[13.5px] sm:text-[14px] text-[#52525B] dark:text-zinc-400 max-w-lg">
                  The modern stack powering fast frontends, rock-solid backends, and native Android builds.
                </p>
              </div>

              {/* Tactile React Bits RubberSegment category filter (concentric radius 12px outer, 3px inset -> 9px thumb) */}
              <RubberSegment
                items={[...SKILL_FILTERS]}
                value={skillFilter}
                onChange={(val) => {
                  const nextFilter = val as SkillFilter;
                  setSkillFilter(nextFilter);
                  if (nextFilter !== 'All') setShowMoreSkills(true);
                }}
                aria-label="Filter skills by category"
                size="sm"
                radius={12}
                inset={3}
                equalSlots={false}
                trackColor={isDarkMode ? '#18181C' : '#F4EFEA'}
                thumbColor="#F26722"
                textColor={isDarkMode ? '#A1A1AA' : '#52525B'}
                activeTextColor="#FFFFFF"
                className="border border-zinc-200/70 dark:border-zinc-800/80"
              />
            </motion.div>

            {/* Primary Skills Interactive Tilt Grid */}
            <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-3.5">
              {filteredPrimarySkills.map((skill, idx) => (
                <InteractiveSkillTile
                  key={skill.id}
                  skill={skill}
                  idx={idx}
                  isSelected={selectedSkill?.id === skill.id}
                  onSelect={() => setSelectedSkill(selectedSkill?.id === skill.id ? null : skill)}
                />
              ))}

              {/* "More" Tile */}
              {skillFilter === 'All' && (
                <motion.button
                  type="button"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: PRIMARY_SKILLS.length * 0.04, ease: EASE_OUT_EXPO }}
                  onClick={() => setShowMoreSkills((prev) => !prev)}
                  aria-expanded={showMoreSkills}
                  className={`group relative flex flex-col items-center justify-center gap-3 py-5 px-2.5 rounded-xl transition-all duration-150 cursor-pointer border ${
                    showMoreSkills
                      ? 'bg-[#FFF5EE] dark:bg-[#231915] border-[#F26722]/50'
                      : 'bg-[#FAF6F3] dark:bg-[#18181C] border-transparent hover:border-[#F26722]/30 hover:-translate-y-1'
                  }`}
                >
                  <HoverDoodleBadge variant="spark" className="top-1.5 right-1.5" />
                  <SkillIcon id="more" />
                  <span className="text-[12px] font-medium text-[#141414] dark:text-[#F4F4F5] text-center whitespace-nowrap">
                    {showMoreSkills ? 'Less' : 'More'}
                  </span>
                </motion.button>
              )}
            </div>

            {/* Selected Skill Detail Callout */}
            <AnimatePresence>
              {selectedSkill && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                  className="mt-4 px-4 py-3 rounded-xl bg-[#FAF6F3] dark:bg-[#18181C] border border-[#F26722]/25 flex flex-wrap items-center justify-between gap-2 text-xs"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[#141414] dark:text-[#F4F4F5]">{selectedSkill.name}</span>
                    <span aria-hidden="true" className="text-zinc-400">·</span>
                    <span className="text-[#F26722] font-medium">{selectedSkill.experience}</span>
                    <span aria-hidden="true" className="text-zinc-400">·</span>
                    <span className="text-[#52525B] dark:text-zinc-400">{selectedSkill.summary}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedSkill(null)}
                    className="text-zinc-400 hover:text-[#141414] dark:hover:text-white font-medium cursor-pointer"
                  >
                    Dismiss
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Expanded Additional Skills */}
            <AnimatePresence>
              {(showMoreSkills || skillFilter !== 'All') && filteredMoreSkills.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                  className="mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3"
                >
                  {filteredMoreSkills.map((skill, idx) => {
                    const isSelected = selectedSkill?.id === skill.id;
                    return (
                      <button
                        key={skill.id}
                        type="button"
                        onClick={() => setSelectedSkill(isSelected ? null : skill)}
                        className={`group relative px-3.5 py-3 rounded-xl text-left transition-all cursor-pointer border ${
                          isSelected
                            ? 'bg-[#FFF5EE] dark:bg-[#231915] border-[#F26722]/50'
                            : 'bg-[#FAF6F3] dark:bg-[#18181C] border-transparent hover:border-[#F26722]/35 hover:-translate-y-0.5'
                        }`}
                      >
                        <HoverDoodleBadge
                          variant={DOODLE_VARIANTS[idx % DOODLE_VARIANTS.length]}
                          className="top-1.5 right-1.5"
                        />
                        <div className="text-xs font-semibold text-[#141414] dark:text-[#F4F4F5]">{skill.name}</div>
                        <div className="text-[11px] text-[#71717A] dark:text-zinc-400 mt-0.5">
                          {skill.category} · {skill.experience}
                        </div>
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* 4. SELECTED WORK SECTION */}
        <section
          id="work"
          className="bg-white dark:bg-[#0D0D0F] py-12 sm:py-16 transition-colors duration-300"
        >
          <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
              className="flex flex-wrap items-end justify-between gap-4 mb-8"
            >
              <div className="space-y-2">
                <div>
                  <ScrollAnimatedHeading
                    text="Selected Work"
                    className="font-display text-2xl sm:text-[26px] font-bold text-[#141414] dark:text-[#F4F4F5] tracking-tight"
                  />
                  <OrangeUnderline className="w-11 h-2 mt-1" />
                </div>
                <p className="text-[13.5px] sm:text-[14px] text-[#52525B] dark:text-zinc-400">
                  Real products shipped from spark to screen — built for speed, craft, and impact.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveProject(null);
                  setShowAllProjects(true);
                }}
                className="group relative inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#141414] dark:text-[#F4F4F5] hover:text-[#F26722] dark:hover:text-[#F26722] transition-colors cursor-pointer whitespace-nowrap shrink-0 pb-1 border-b border-transparent hover:border-[#F26722]"
              >
                <span>View All Projects</span>
                <ArrowRight className="w-4 h-4 text-[#F26722]" />
                <TabHoverDoodle />
              </button>
            </motion.div>

            {/* 1x3 Auto-Sliding Project Carousel */}
            <SelectedWorkCarousel
              projects={PROJECTS}
              isPausedByModal={Boolean(activeProject) || showAllProjects || isContactOpen || isCvOpen}
              onSelectProject={(project) => {
                setShowAllProjects(false);
                setActiveProject(project);
              }}
              renderMockup={renderProjectMockup}
            />
          </div>
        </section>

        {/* 5. EXPERIENCE SECTION */}
        <section
          id="experience"
          className="bg-white dark:bg-[#0D0D0F] py-12 sm:py-16 transition-colors duration-300"
        >
          <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
              className="mb-9 space-y-2"
            >
              <div className="inline-block">
                <ScrollAnimatedHeading
                  text="Experience"
                  className="font-display text-2xl sm:text-[26px] font-bold text-[#141414] dark:text-[#F4F4F5] tracking-tight"
                />
                <OrangeUnderline className="w-11 h-2 mt-1" />
              </div>
              <p className="text-[13.5px] sm:text-[14px] text-[#52525B] dark:text-zinc-400">
                3+ years of shipping full-stack platforms, native Android apps, and open-source tools.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {EXPERIENCES.map((exp, idx) => (
                <InteractiveExperienceCard
                  key={exp.id}
                  exp={exp}
                  idx={idx}
                  isLast={idx === EXPERIENCES.length - 1}
                  isDarkMode={isDarkMode}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 6. MY PROCESS SECTION */}
        <section
          id="process"
          className="bg-white dark:bg-[#0D0D0F] pt-10 pb-14 sm:pt-12 sm:pb-16 transition-colors duration-300"
        >
          <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
              className="mb-10 space-y-2"
            >
              <div className="inline-block">
                <ScrollAnimatedHeading
                  text="My Process"
                  className="font-display text-2xl sm:text-[26px] font-bold text-[#141414] dark:text-[#F4F4F5] tracking-tight"
                />
                <OrangeUnderline className="w-11 h-2 mt-1" />
              </div>
              <p className="text-[13.5px] sm:text-[14px] text-[#52525B] dark:text-zinc-400">
                From raw concept to live launch — five sharp steps, zero guesswork.
              </p>
            </motion.div>

            <div className="relative">
              {/* Connecting dashed base rail + animated active progress fill on desktop */}
              <div
                aria-hidden="true"
                className="hidden md:block absolute top-10 left-[10%] right-[10%] border-t border-dashed border-[#F26722]/35"
              />
              <div
                aria-hidden="true"
                className="hidden md:block absolute top-[39px] left-[10%] right-[10%] h-[2.5px] pointer-events-none"
              >
                <div
                  className="h-full bg-gradient-to-r from-[#FF9B66] to-[#F26722] rounded-full transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ width: `${railWidthPercent}%` }}
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 sm:gap-8 relative z-10">
                {PROCESS_STEPS.map((step, idx) => {
                  const isActive = activeProcessStep === step.number;
                  const isPassed = railActiveIdx >= idx && railActiveIdx >= 0;
                  return (
                    <motion.button
                      key={step.number}
                      type="button"
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE_OUT_EXPO }}
                      onClick={() => setActiveProcessStep(isActive ? null : step.number)}
                      onMouseEnter={() => setHoveredProcessIdx(idx)}
                      onMouseLeave={() => setHoveredProcessIdx(null)}
                      className="group relative flex flex-col items-center text-center cursor-pointer p-3 rounded-2xl hover:bg-[#FAF6F3]/65 dark:hover:bg-[#16161B] transition-colors"
                    >
                      <HoverDoodleBadge
                        variant={DOODLE_VARIANTS[idx % DOODLE_VARIANTS.length]}
                        className="top-1 right-2"
                      />

                      <div
                        className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-200 mb-4 group-hover:-translate-y-1 ${
                          isActive
                            ? 'bg-[#FFE3D0] dark:bg-[#2E1E16] ring-2 ring-[#F26722]/60 scale-105 shadow-[0_8px_20px_-6px_rgba(242,103,34,0.35)]'
                            : isPassed
                            ? 'bg-[#FFEFE4] dark:bg-[#251B16] ring-1 ring-[#F26722]/35'
                            : 'bg-[#FAF4EF] dark:bg-[#1A1A20] group-hover:bg-[#FFEFE4] dark:group-hover:bg-[#251B16]'
                        }`}
                      >
                        {renderProcessIcon(step.icon)}
                      </div>

                      <span className="text-[11px] font-bold text-[#F26722] tabular-nums">{step.number}</span>
                      <span className="font-display text-[15px] font-bold text-[#141414] dark:text-[#F4F4F5] mt-0.5 group-hover:text-[#F26722] transition-colors">
                        {step.title}
                      </span>
                      <span className="text-[12px] leading-snug text-[#52525B] dark:text-zinc-400 mt-1 max-w-[155px]">
                        {step.description}
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                {activeProcessStep && (
                  <motion.div
                    key={activeProcessStep}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                    className="mt-7 max-w-2xl mx-auto px-5 py-3.5 rounded-2xl bg-[#FAF6F3] dark:bg-[#18181C] border border-[#F26722]/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#3F3F46] dark:text-zinc-300"
                  >
                    <div className="text-center sm:text-left">
                      <span className="font-semibold text-[#F26722] mr-1.5">
                        Step {activeProcessStep} —{' '}
                        {PROCESS_STEPS.find((s) => s.number === activeProcessStep)?.title}:
                      </span>
                      {PROCESS_STEPS.find((s) => s.number === activeProcessStep)?.detail}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          const prevIdx = (activeStepIdx - 1 + PROCESS_STEPS.length) % PROCESS_STEPS.length;
                          setActiveProcessStep(PROCESS_STEPS[prevIdx].number);
                        }}
                        className="px-2.5 py-1 rounded-lg border border-zinc-200 dark:border-zinc-700 hover:border-[#F26722]/50 hover:text-[#F26722] font-semibold cursor-pointer transition-colors"
                      >
                        Prev
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const nextIdx = (activeStepIdx + 1) % PROCESS_STEPS.length;
                          setActiveProcessStep(PROCESS_STEPS[nextIdx].number);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-[#F26722] hover:bg-[#DC5816] text-white font-semibold cursor-pointer transition-colors"
                      >
                        Next
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* 7. FAQ SECTION */}
        <FaqSection items={FAQ_ITEMS} onOpenContact={() => setIsContactOpen(true)} />
      </motion.main>

      {/* 8. FOOTER / CONTACT BAND */}
      <footer id="contact" className="bg-[#FAF6F3] dark:bg-[#141417] transition-colors duration-300">
        <div className="max-w-[1140px] mx-auto px-5 sm:px-8 py-12 sm:py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start md:items-center">
            {/* Left Heading */}
            <div className="md:col-span-4 space-y-2">
              <ScrollAnimatedHeading
                text="Let's build something creative"
                highlight="together."
                className="font-display text-2xl sm:text-[26px] font-bold leading-snug text-[#141414] dark:text-[#F4F4F5]"
              />
              <OrangeUnderline className="w-12 h-2" />
              <p className="text-[13px] leading-relaxed text-[#52525B] dark:text-zinc-400 pt-1">
                Got a bold idea or product to ship? Let&apos;s turn it into something unforgettable.
              </p>
            </div>

            {/* Center Contact Info */}
            <div className="md:col-span-4 space-y-3 text-[13px] font-medium text-[#141414] dark:text-[#F4F4F5]">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="group relative flex items-center gap-3 hover:text-[#F26722] transition-colors cursor-pointer"
                title="Click to copy email address"
              >
                {emailCopied ? (
                  <Check className="w-4 h-4 text-[#F26722] shrink-0" />
                ) : (
                  <Mail className="w-4 h-4 text-[#3F3F46] dark:text-zinc-400 shrink-0" />
                )}
                <span>{emailCopied ? `Copied ${CONTACT_INFO.email}` : CONTACT_INFO.email}</span>
                <TabHoverDoodle />
              </button>

              <a
                href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
                className="group relative inline-flex items-center gap-3 hover:text-[#F26722] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#3F3F46] dark:text-zinc-400 shrink-0" />
                <span className="tabular-nums">{CONTACT_INFO.phone}</span>
                <TabHoverDoodle />
              </a>

              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#3F3F46] dark:text-zinc-400 shrink-0" />
                <span>{CONTACT_INFO.location}</span>
              </div>
            </div>

            {/* Right Social Links */}
            <div className="md:col-span-4 md:justify-self-end space-y-3">
              <div className="text-[13px] font-bold text-[#141414] dark:text-[#F4F4F5]">Let&apos;s Connect</div>
              <div className="flex items-center gap-3">
                <a
                  href={CONTACT_INFO.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                  className="group relative w-10 h-10 rounded-lg bg-white dark:bg-[#1C1C22] border border-zinc-200/80 dark:border-zinc-700/80 flex items-center justify-center text-[#141414] dark:text-[#F4F4F5] hover:border-[#F26722] hover:text-[#F26722] hover:-translate-y-0.5 transition-all shadow-2xs"
                >
                  <Github className="w-4 h-4" />
                  <TabHoverDoodle />
                </a>
                <a
                  href={CONTACT_INFO.socials.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Discord"
                  title="Discord"
                  className="group relative w-10 h-10 rounded-lg bg-white dark:bg-[#1C1C22] border border-zinc-200/80 dark:border-zinc-700/80 flex items-center justify-center text-[#141414] dark:text-[#F4F4F5] hover:border-[#F26722] hover:text-[#F26722] hover:-translate-y-0.5 transition-all shadow-2xs"
                >
                  <DiscordIcon className="w-4 h-4" />
                  <TabHoverDoodle />
                </a>
                <button
                  type="button"
                  onClick={() => setIsContactOpen(true)}
                  aria-label="Open contact form"
                  title="Send a message"
                  className="group relative w-10 h-10 rounded-lg bg-white dark:bg-[#1C1C22] border border-zinc-200/80 dark:border-zinc-700/80 flex items-center justify-center text-[#141414] dark:text-[#F4F4F5] hover:border-[#F26722] hover:text-[#F26722] hover:-translate-y-0.5 transition-all shadow-2xs cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                  <TabHoverDoodle />
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={CONTACT_INFO.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Chat on WhatsApp (${CONTACT_INFO.phone})`}
                  title={`Chat on WhatsApp (${CONTACT_INFO.phone})`}
                  className="group relative inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#25D366] hover:bg-[#1EBE5D] text-white text-[12px] font-semibold hover:-translate-y-0.5 transition-all shadow-2xs"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  <span>WhatsApp Me</span>
                  <ExternalLink className="w-3 h-3 text-white/85" />
                </a>
                <a
                  href={CONTACT_INFO.socials.discordCommunity}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white dark:bg-[#1C1C22] border border-zinc-200/80 dark:border-zinc-700/80 text-[12px] font-semibold text-[#141414] dark:text-[#F4F4F5] hover:border-[#F26722] hover:text-[#F26722] hover:-translate-y-0.5 transition-all shadow-2xs"
                >
                  <DiscordIcon className="w-3.5 h-3.5 text-[#F26722]" />
                  <span>Discord Community</span>
                  <ExternalLink className="w-3 h-3 text-[#71717A] dark:text-zinc-400" />
                  <TabHoverDoodle />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="bg-white dark:bg-[#0D0D0F] border-t border-zinc-100 dark:border-zinc-800/80 py-5 transition-colors duration-300">
          <div className="max-w-[1140px] mx-auto px-5 sm:px-8 flex items-center justify-center gap-1.5 text-xs text-[#71717A] dark:text-zinc-400">
            <span>&copy; 2026 {CONTACT_INFO.name}. All rights reserved.</span>
            <Heart className="w-3.5 h-3.5 text-[#F26722] fill-[#F26722]" aria-hidden="true" />
          </div>
        </div>
      </footer>

      {/* Interactive Modals */}
      <ProjectModal
        project={activeProject}
        allProjects={PROJECTS}
        showAllMode={showAllProjects}
        onSelectProject={(proj) => {
          setShowAllProjects(false);
          setActiveProject(proj);
        }}
        onClose={() => {
          setActiveProject(null);
          setShowAllProjects(false);
        }}
      />

      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />

      <CvModal isOpen={isCvOpen} onClose={() => setIsCvOpen(false)} />
    </ClickSpark>
  );
}

