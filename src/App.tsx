import React, { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Download,
  ExternalLink,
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
  Linkedin,
  Twitter,
  Heart,
  Check,
  Play,
} from 'lucide-react';
import Navbar from './components/Navbar';
import MagneticButton from './components/MagneticButton';
import LiveDemoPage from './components/LiveDemoPage';
import ProjectModal from './components/ProjectModal';
import ContactModal from './components/ContactModal';
import CvModal from './components/CvModal';
import {
  HeroIllustration,
  AboutIllustration,
  BigBrainsMockup,
  BoardInsightMockup,
  PgsAppMockup,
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
  CONTACT_INFO,
  ProjectItem,
  SkillItem,
  TraitItem,
  ExperienceItem,
  ProcessStep,
} from './data/portfolioData';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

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
  const cls = 'w-5 h-5 text-[#141414]';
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
  const cls = 'w-5 h-5 text-[#141414]';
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

export default function App() {
  const [activePage, setActivePage] = useState<'portfolio' | 'live-demo'>('portfolio');
  const [initialLiveDemoId, setInitialLiveDemoId] = useState<string | undefined>(undefined);
  const [activeSection, setActiveSection] = useState('home');
  const [showMoreSkills, setShowMoreSkills] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isCvOpen, setIsCvOpen] = useState(false);
  const [activeProcessStep, setActiveProcessStep] = useState<string | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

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

  // Scroll-spy to update active navigation underline when on portfolio view
  useEffect(() => {
    if (activePage !== 'portfolio') return;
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
  }, [activePage]);

  const scrollToTopSmooth = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 0.9 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navigateToSection = (id: string) => {
    if (activePage !== 'portfolio') {
      setActivePage('portfolio');
      setActiveSection(id);
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el && lenisRef.current) {
          lenisRef.current.scrollTo(el, { offset: -72, duration: 1.1 });
        } else if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 72;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }, 120);
      return;
    }

    setActiveSection(id);
    const el = document.getElementById(id);
    if (el && lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -72, duration: 1.1 });
    } else if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const handleOpenLiveDemoPage = (demoId?: string) => {
    setInitialLiveDemoId(demoId);
    setActivePage('live-demo');
    scrollToTopSmooth();
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT_INFO.email);
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  const featuredProjects = PROJECTS.filter((p) => p.featured);

  return (
    <div className="min-h-screen bg-white text-[#141414]">
      {/* Sticky Top Header */}
      <Navbar
        activeSection={activeSection}
        activePage={activePage}
        onNavigate={navigateToSection}
        onOpenLiveDemo={() => handleOpenLiveDemoPage()}
        onOpenContact={() => setIsContactOpen(true)}
      />

      <AnimatePresence mode="wait">
        {activePage === 'live-demo' ? (
          <div key="live-demo-page">
            <LiveDemoPage
              initialDemoId={initialLiveDemoId}
              onBackToPortfolio={() => {
                setActivePage('portfolio');
                scrollToTopSmooth();
              }}
              onOpenContact={() => setIsContactOpen(true)}
            />
          </div>
        ) : (
          <motion.main
            key="portfolio-page"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
          >
            {/* 1. HERO SECTION */}
            <section id="home" className="bg-white pt-10 pb-16 sm:pt-14 sm:pb-20 overflow-hidden">
              <div className="max-w-[1140px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
                {/* Left Copy */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
                  className="lg:col-span-6 space-y-5"
                >
                  <div className="space-y-1.5">
                    <p className="text-sm sm:text-base font-medium text-[#4A4A4A]">Hi, I&apos;m</p>
                    <h1 className="font-display text-5xl sm:text-[58px] font-bold tracking-tight leading-[1.06] text-[#141414]">
                      {CONTACT_INFO.firstName} <span className="text-[#F26722]">{CONTACT_INFO.lastName}</span>
                    </h1>
                    <p className="text-base sm:text-[18px] font-medium text-[#52525B] pt-1">
                      {CONTACT_INFO.title}
                    </p>
                  </div>

                  <p className="text-[14px] sm:text-[15px] leading-[1.7] text-[#52525B] max-w-[440px]">
                    I build responsive websites, interactive web applications, and cinematic digital media. With 3+
                    years of experience and 50+ projects shipped, I turn ambitious ideas into polished digital
                    products.
                  </p>

                  <div className="flex flex-wrap items-center gap-3.5 pt-2">
                    <MagneticButton
                      onClick={() => navigateToSection('work')}
                      className="px-5 py-2.5 rounded-lg bg-[#F26722] hover:bg-[#DC5816] text-white text-sm font-medium inline-flex items-center gap-2 cursor-pointer shadow-xs"
                    >
                      <span>View My Work</span>
                      <ArrowRight className="w-4 h-4" />
                    </MagneticButton>

                    <MagneticButton
                      onClick={() => setIsCvOpen(true)}
                      className="px-5 py-2.5 rounded-lg border border-[#27272A]/85 bg-white hover:bg-zinc-50 text-[#141414] text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
                    >
                      <span>Download CV</span>
                      <Download className="w-4 h-4 text-[#F26722]" />
                    </MagneticButton>
                  </div>
                </motion.div>

                {/* Right Illustration */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 0.08, ease: EASE_OUT_EXPO }}
                  className="lg:col-span-6 flex justify-center lg:justify-end"
                >
                  <HeroIllustration />
                </motion.div>
              </div>
            </section>

            {/* 2. ABOUT ME SECTION */}
            <section id="about" className="bg-[#FAF6F3] py-16 sm:py-20">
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
                    <h2 className="font-display text-2xl sm:text-[26px] font-bold text-[#141414] tracking-tight">
                      About Me
                    </h2>
                    <OrangeUnderline className="w-11 h-2 mt-1" />
                  </div>

                  <p className="text-[14px] sm:text-[15px] leading-[1.7] text-[#52525B] max-w-[540px]">
                    Creative and technically driven Full-Stack Web Developer &amp; Video Editor combining frontend and
                    backend engineering with visual storytelling, motion graphics, and performance-first UI/UX.
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-4 pt-2">
                    {ABOUT_TRAITS.map((trait, idx) => (
                      <motion.div
                        key={trait.label}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45, delay: idx * 0.05, ease: EASE_OUT_EXPO }}
                        className="flex items-center gap-2.5"
                      >
                        {renderTraitIcon(trait.icon)}
                        <span className="text-[13px] font-medium text-[#141414] whitespace-nowrap">{trait.label}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </section>

            {/* 3. SKILLS & TECHNOLOGIES SECTION */}
            <section id="skills" className="bg-white pt-16 pb-12 sm:pt-20 sm:pb-14">
              <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
                  className="inline-block mb-8"
                >
                  <h2 className="font-display text-2xl sm:text-[26px] font-bold text-[#141414] tracking-tight">
                    Skills &amp; Technologies
                  </h2>
                  <OrangeUnderline className="w-11 h-2 mt-1" />
                </motion.div>

                {/* 9-tile Horizontal Row */}
                <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-3.5">
                  {PRIMARY_SKILLS.map((skill, idx) => {
                    const isSelected = selectedSkill?.id === skill.id;
                    return (
                      <motion.button
                        key={skill.id}
                        type="button"
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45, delay: idx * 0.04, ease: EASE_OUT_EXPO }}
                        onClick={() => setSelectedSkill(isSelected ? null : skill)}
                        className={`flex flex-col items-center justify-center gap-3 py-5 px-2.5 rounded-xl transition-all duration-150 cursor-pointer border ${
                          isSelected
                            ? 'bg-[#FFF5EE] border-[#F26722]/50 -translate-y-1 shadow-xs'
                            : 'bg-[#FAF6F3] border-transparent hover:border-[#F26722]/25 hover:-translate-y-1'
                        }`}
                      >
                        <SkillIcon id={skill.id} />
                        <span className="text-[12px] font-medium text-[#141414] text-center whitespace-nowrap">
                          {skill.name}
                        </span>
                      </motion.button>
                    );
                  })}

                  {/* "More" Tile */}
                  <motion.button
                    type="button"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: PRIMARY_SKILLS.length * 0.04, ease: EASE_OUT_EXPO }}
                    onClick={() => setShowMoreSkills((prev) => !prev)}
                    aria-expanded={showMoreSkills}
                    className={`flex flex-col items-center justify-center gap-3 py-5 px-2.5 rounded-xl transition-all duration-150 cursor-pointer border ${
                      showMoreSkills
                        ? 'bg-[#FFF5EE] border-[#F26722]/50'
                        : 'bg-[#FAF6F3] border-transparent hover:border-[#F26722]/25 hover:-translate-y-1'
                    }`}
                  >
                    <SkillIcon id="more" />
                    <span className="text-[12px] font-medium text-[#141414] text-center whitespace-nowrap">
                      {showMoreSkills ? 'Less' : 'More'}
                    </span>
                  </motion.button>
                </div>

                {/* Selected Skill Detail Callout */}
                <AnimatePresence>
                  {selectedSkill && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                      className="mt-4 px-4 py-3 rounded-xl bg-[#FAF6F3] border border-[#F26722]/20 flex flex-wrap items-center justify-between gap-2 text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-[#141414]">{selectedSkill.name}</span>
                        <span aria-hidden="true" className="text-zinc-400">·</span>
                        <span className="text-[#F26722] font-medium">{selectedSkill.experience}</span>
                        <span aria-hidden="true" className="text-zinc-400">·</span>
                        <span className="text-[#52525B]">{selectedSkill.summary}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedSkill(null)}
                        className="text-zinc-400 hover:text-[#141414] font-medium cursor-pointer"
                      >
                        Dismiss
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Expanded Additional Skills */}
                <AnimatePresence>
                  {showMoreSkills && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                      className="mt-4 pt-4 border-t border-zinc-100 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3"
                    >
                      {MORE_SKILLS.map((skill) => {
                        const isSelected = selectedSkill?.id === skill.id;
                        return (
                          <button
                            key={skill.id}
                            type="button"
                            onClick={() => setSelectedSkill(isSelected ? null : skill)}
                            className={`px-3.5 py-3 rounded-xl text-left transition-all cursor-pointer border ${
                              isSelected
                                ? 'bg-[#FFF5EE] border-[#F26722]/50'
                                : 'bg-[#FAF6F3] border-transparent hover:border-[#F26722]/25'
                            }`}
                          >
                            <div className="text-xs font-semibold text-[#141414]">{skill.name}</div>
                            <div className="text-[11px] text-[#71717A] mt-0.5">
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
            <section id="work" className="bg-white py-12 sm:py-16">
              <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
                  className="flex flex-wrap items-end justify-between gap-4 mb-8"
                >
                  <div>
                    <h2 className="font-display text-2xl sm:text-[26px] font-bold text-[#141414] tracking-tight">
                      Selected Work
                    </h2>
                    <OrangeUnderline className="w-11 h-2 mt-1" />
                  </div>

                  <div className="flex items-center gap-5">
                    <button
                      type="button"
                      onClick={() => handleOpenLiveDemoPage()}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#F26722] hover:text-[#DC5816] transition-colors cursor-pointer whitespace-nowrap shrink-0 pb-1 border-b border-transparent hover:border-[#F26722]"
                    >
                      <Play className="w-3.5 h-3.5 fill-[#F26722]" />
                      <span>Live Demonstration</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveProject(null);
                        setShowAllProjects(true);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#141414] hover:text-[#F26722] transition-colors cursor-pointer whitespace-nowrap shrink-0 pb-1 border-b border-transparent hover:border-[#F26722]"
                    >
                      <span>View All Projects</span>
                      <ArrowRight className="w-4 h-4 text-[#F26722]" />
                    </button>
                  </div>
                </motion.div>

                {/* 3-Card Project Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {featuredProjects.map((project, idx) => (
                    <motion.article
                      key={project.id}
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
                      onClick={() => {
                        setShowAllProjects(false);
                        setActiveProject(project);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setShowAllProjects(false);
                          setActiveProject(project);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      className="group rounded-2xl border border-zinc-200/80 bg-white overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.08)] hover:border-zinc-300 hover:-translate-y-1 transition-all duration-200 cursor-pointer flex flex-col"
                    >
                      {/* Top Device Mockup Canvas */}
                      <div className="bg-[#FBF5F0] h-48 sm:h-52 p-4 flex items-center justify-center overflow-hidden">
                        <div className="w-full h-full transition-transform duration-300 group-hover:scale-[1.04]">
                          {renderProjectMockup(project.mockupType)}
                        </div>
                      </div>

                      {/* Card Content */}
                      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                              <h3 className="font-display text-[17px] font-bold text-[#141414] group-hover:text-[#F26722] transition-colors">
                                {project.title}
                              </h3>
                              <ExternalLink className="w-3.5 h-3.5 text-[#F26722] shrink-0" />
                            </div>
                          </div>
                          <p className="text-[13px] leading-relaxed text-[#52525B]">{project.description}</p>
                        </div>

                        {/* Clean Unboxed Metadata */}
                        <div className="flex items-center gap-2 text-[12px] font-medium text-[#71717A] pt-1">
                          {project.stack.map((tech, techIdx) => (
                            <React.Fragment key={tech}>
                              {techIdx > 0 && <span aria-hidden="true">·</span>}
                              <span>{tech}</span>
                            </React.Fragment>
                          ))}
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </div>
            </section>

            {/* 5. EXPERIENCE SECTION */}
            <section id="experience" className="bg-white py-12 sm:py-16">
              <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
                  className="inline-block mb-9"
                >
                  <h2 className="font-display text-2xl sm:text-[26px] font-bold text-[#141414] tracking-tight">
                    Experience
                  </h2>
                  <OrangeUnderline className="w-11 h-2 mt-1" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
                  {EXPERIENCES.map((exp, idx) => (
                    <motion.div
                      key={exp.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
                      className="relative flex items-start gap-4"
                    >
                      {/* Circle Icon */}
                      <div className="relative z-10 w-13 h-13 rounded-full bg-[#FAF6F3] flex items-center justify-center shrink-0 transition-transform duration-200 hover:scale-105">
                        {renderExperienceIcon(exp.icon)}
                      </div>

                      {/* Dashed Connector on Desktop */}
                      {idx < EXPERIENCES.length - 1 && (
                        <div
                          aria-hidden="true"
                          className="hidden md:block absolute top-6 left-[calc(100%-10px)] w-6 border-t border-dashed border-[#F26722]/45"
                        />
                      )}

                      {/* Details */}
                      <div className="space-y-1">
                        <div className="text-[12px] font-semibold text-[#F26722] tabular-nums">{exp.period}</div>
                        <h3 className="font-display text-[17px] font-bold text-[#141414] leading-snug">{exp.role}</h3>
                        <div className="text-[12px] font-medium text-[#F26722]/85">{exp.company}</div>
                        <p className="text-[13px] leading-relaxed text-[#52525B] pt-1">{exp.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* 6. MY PROCESS SECTION */}
            <section id="process" className="bg-white pt-10 pb-20 sm:pt-12 sm:pb-24">
              <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
                  className="inline-block mb-10"
                >
                  <h2 className="font-display text-2xl sm:text-[26px] font-bold text-[#141414] tracking-tight">
                    My Process
                  </h2>
                  <OrangeUnderline className="w-11 h-2 mt-1" />
                </motion.div>

                <div className="relative">
                  {/* Connecting dashed line across 5 steps on desktop */}
                  <div
                    aria-hidden="true"
                    className="hidden md:block absolute top-7 left-[10%] right-[10%] border-t border-dashed border-[#F26722]/45"
                  />

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 sm:gap-8 relative z-10">
                    {PROCESS_STEPS.map((step, idx) => {
                      const isActive = activeProcessStep === step.number;
                      return (
                        <motion.button
                          key={step.number}
                          type="button"
                          initial={{ opacity: 0, y: 18 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE_OUT_EXPO }}
                          onClick={() => setActiveProcessStep(isActive ? null : step.number)}
                          className="flex flex-col items-center text-center group cursor-pointer"
                        >
                          <div
                            className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-150 mb-4 group-hover:-translate-y-1 ${
                              isActive
                                ? 'bg-[#FFE8D9] ring-2 ring-[#F26722]/40'
                                : 'bg-[#FAF4EF] group-hover:bg-[#FFEFE4]'
                            }`}
                          >
                            {renderProcessIcon(step.icon)}
                          </div>

                          <span className="text-[11px] font-bold text-[#F26722] tabular-nums">{step.number}</span>
                          <span className="font-display text-[15px] font-bold text-[#141414] mt-0.5">{step.title}</span>
                          <span className="text-[12px] leading-snug text-[#52525B] mt-1 max-w-[155px]">
                            {step.description}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>

                  <AnimatePresence>
                    {activeProcessStep && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                        className="mt-7 max-w-xl mx-auto px-4 py-3 rounded-xl bg-[#FAF6F3] border border-[#F26722]/20 text-center text-xs text-[#3F3F46]"
                      >
                        <span className="font-semibold text-[#F26722] mr-1.5">
                          Step {activeProcessStep} —{' '}
                          {PROCESS_STEPS.find((s) => s.number === activeProcessStep)?.title}:
                        </span>
                        {PROCESS_STEPS.find((s) => s.number === activeProcessStep)?.detail}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </section>
          </motion.main>
        )}
      </AnimatePresence>

      {/* 7. FOOTER / CONTACT BAND */}
      <footer id="contact" className="bg-[#FAF6F3]">
        <div className="max-w-[1140px] mx-auto px-5 sm:px-8 py-12 sm:py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start md:items-center">
            {/* Left Heading */}
            <div className="md:col-span-4 space-y-1.5">
              <h2 className="font-display text-2xl sm:text-[26px] font-bold leading-snug text-[#141414]">
                Let&apos;s build something
                <br />
                meaningful <span className="text-[#F26722]">together.</span>
              </h2>
              <OrangeUnderline className="w-12 h-2" />
            </div>

            {/* Center Contact Info */}
            <div className="md:col-span-4 space-y-3 text-[13px] font-medium text-[#141414]">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex items-center gap-3 hover:text-[#F26722] transition-colors cursor-pointer"
                title="Click to copy email address"
              >
                {emailCopied ? (
                  <Check className="w-4 h-4 text-[#F26722] shrink-0" />
                ) : (
                  <Mail className="w-4 h-4 text-[#3F3F46] shrink-0" />
                )}
                <span>{emailCopied ? `Copied ${CONTACT_INFO.email}` : CONTACT_INFO.email}</span>
              </button>

              <a
                href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 hover:text-[#F26722] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#3F3F46] shrink-0" />
                <span className="tabular-nums">{CONTACT_INFO.phone}</span>
              </a>

              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#3F3F46] shrink-0" />
                <span>{CONTACT_INFO.location}</span>
              </div>
            </div>

            {/* Right Social Links */}
            <div className="md:col-span-4 md:justify-self-end space-y-3">
              <div className="text-[13px] font-bold text-[#141414]">Let&apos;s Connect</div>
              <div className="flex items-center gap-3">
                <a
                  href={CONTACT_INFO.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-10 h-10 rounded-lg bg-white border border-zinc-200/80 flex items-center justify-center text-[#141414] hover:border-[#F26722] hover:text-[#F26722] hover:-translate-y-0.5 transition-all shadow-2xs"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={CONTACT_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-lg bg-white border border-zinc-200/80 flex items-center justify-center text-[#141414] hover:border-[#F26722] hover:text-[#F26722] hover:-translate-y-0.5 transition-all shadow-2xs"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={CONTACT_INFO.socials.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                  className="w-10 h-10 rounded-lg bg-white border border-zinc-200/80 flex items-center justify-center text-[#141414] hover:border-[#F26722] hover:text-[#F26722] hover:-translate-y-0.5 transition-all shadow-2xs"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setIsContactOpen(true)}
                  aria-label="Open contact form"
                  className="w-10 h-10 rounded-lg bg-white border border-zinc-200/80 flex items-center justify-center text-[#141414] hover:border-[#F26722] hover:text-[#F26722] hover:-translate-y-0.5 transition-all shadow-2xs cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="bg-white border-t border-zinc-100 py-5">
          <div className="max-w-[1140px] mx-auto px-5 sm:px-8 flex items-center justify-center gap-1.5 text-xs text-[#71717A]">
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
    </div>
  );
}
