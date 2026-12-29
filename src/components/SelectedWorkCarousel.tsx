import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Pause, Play } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { HoverDoodleBadge, DoodleVariant } from './HoverDoodle';
import { SpotlightOverlay, useTiltSpotlight } from './InteractiveCard';
import GlareHover from './react-bits/GlareHover';

interface SelectedWorkCarouselProps {
  projects: ProjectItem[];
  isPausedByModal: boolean;
  onSelectProject: (project: ProjectItem) => void;
  renderMockup: (type: ProjectItem['mockupType']) => React.ReactNode;
}

const AUTO_SLIDE_INTERVAL_MS = 3800;
const DOODLE_VARIANTS: DoodleVariant[] = ['atom', 'code', 'spark', 'crown'];

function CarouselProjectCard({
  project,
  isClone,
  doodleVariant,
  onSelectProject,
  renderMockup,
}: {
  project: ProjectItem;
  isClone: boolean;
  doodleVariant: DoodleVariant;
  onSelectProject: (project: ProjectItem) => void;
  renderMockup: (type: ProjectItem['mockupType']) => React.ReactNode;
}) {
  const { ref, tiltHandlers } = useTiltSpotlight<HTMLElement>({ maxTilt: 4.5, scale: 1.02 });

  return (
    <article
      ref={ref}
      {...tiltHandlers}
      onClick={() => onSelectProject(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelectProject(project);
        }
      }}
      tabIndex={isClone ? -1 : 0}
      role="button"
      className="group relative w-full tilt-spotlight-surface rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-[#141417] overflow-hidden shadow-[0_2px_12px_rgba(20,20,20,0.03)] hover:shadow-[0_22px_48px_-14px_rgba(242,103,34,0.24),0_12px_28px_-8px_rgba(20,20,20,0.12)] dark:hover:shadow-[0_22px_48px_-14px_rgba(242,103,34,0.3),0_12px_28px_-8px_rgba(0,0,0,0.65)] hover:border-[#F26722]/45 dark:hover:border-[#F26722]/50 cursor-pointer flex flex-col"
    >
      <SpotlightOverlay />
      <HoverDoodleBadge variant={doodleVariant} className="top-3 right-3" />

      {/* Top Device Mockup Canvas with directional GlareHover sheen */}
      <GlareHover
        width="100%"
        height="auto"
        borderRadius="0px"
        borderColor="transparent"
        glareColor="#FF9B66"
        glareOpacity={0.3}
        glareSize={36}
        variant="streak"
        rimGlint={false}
        transitionDuration={650}
        className="relative bg-[#FBF5F0] dark:bg-[#1B1B20] h-48 sm:h-52 p-4 flex items-center justify-center overflow-hidden transition-colors duration-250"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgba(242,103,34,0.16),transparent_72%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        />
        <div className="relative z-10 w-full h-full flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] group-hover:-translate-y-0.5">
          {renderMockup(project.mockupType)}
        </div>
      </GlareHover>

      {/* Card Content */}
      <div className="relative z-10 p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <h3 className="font-display text-[17px] font-bold text-[#141414] dark:text-[#F4F4F5] group-hover:text-[#F26722] dark:group-hover:text-[#F26722] transition-colors duration-300">
                {project.title}
              </h3>
              <ExternalLink className="w-3.5 h-3.5 text-[#F26722] shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
            <span className="text-[11px] font-semibold text-[#71717A] dark:text-zinc-500 tabular-nums">
              {project.year}
            </span>
          </div>
          <p className="text-[13px] leading-relaxed text-[#52525B] dark:text-zinc-400 line-clamp-2">
            {project.description}
          </p>
        </div>

        {/* Clean Unboxed Metadata */}
        <div className="flex flex-wrap items-center gap-2 text-[12px] font-medium text-[#71717A] dark:text-zinc-500 pt-1">
          {project.stack.map((tech, techIdx) => (
            <React.Fragment key={tech}>
              {techIdx > 0 && <span aria-hidden="true">·</span>}
              <span>{tech}</span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function SelectedWorkCarousel({
  projects,
  isPausedByModal,
  onSelectProject,
  renderMockup,
}: SelectedWorkCarouselProps) {
  const [visibleCount, setVisibleCount] = useState<number>(() => {
    if (typeof window === 'undefined') return 3;
    if (window.innerWidth >= 768) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [progressTick, setProgressTick] = useState(0);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const dragStartXRef = useRef<number | null>(null);
  const total = projects.length;

  useEffect(() => {
    const updateLayout = () => {
      const nextCount = window.innerWidth >= 768 ? 3 : window.innerWidth >= 640 ? 2 : 1;
      setVisibleCount((prev) => {
        if (prev !== nextCount) {
          setIsTransitioning(false);
          setCurrentIndex(0);
          requestAnimationFrame(() => setIsTransitioning(true));
        }
        return nextCount;
      });
    };

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(motionQuery.matches);
    const onMotionChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);

    window.addEventListener('resize', updateLayout, { passive: true });
    motionQuery.addEventListener('change', onMotionChange);

    return () => {
      window.removeEventListener('resize', updateLayout);
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, []);

  const canSlide = total > visibleCount;
  const extendedSlides = canSlide ? [...projects, ...projects.slice(0, visibleCount)] : projects;
  const isPaused = !canSlide || isManuallyPaused || isHovered || isFocused || isPausedByModal || prefersReducedMotion;

  const goNext = useCallback(() => {
    if (!canSlide) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev >= total ? total : prev + 1));
    setProgressTick((t) => t + 1);
  }, [canSlide, total]);

  const goPrev = useCallback(() => {
    if (!canSlide) return;
    if (currentIndex <= 0) {
      setIsTransitioning(false);
      setCurrentIndex(total);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTransitioning(true);
          setCurrentIndex(total - 1);
        });
      });
      setProgressTick((t) => t + 1);
      return;
    }
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev - 1);
    setProgressTick((t) => t + 1);
  }, [canSlide, currentIndex, total]);

  const goToIndex = (index: number) => {
    if (!canSlide) return;
    setIsTransitioning(true);
    setCurrentIndex(index);
    setProgressTick((t) => t + 1);
  };

  useEffect(() => {
    if (isPaused) {
      return;
    }

    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        goNext();
      }
    }, AUTO_SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, goNext]);

  const handleTrackTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.target !== trackRef.current || e.propertyName !== 'transform') return;
    if (currentIndex >= total) {
      setIsTransitioning(false);
      setCurrentIndex(0);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTransitioning(true);
        });
      });
    }
  };

  // Touch swipe navigation
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    dragStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null) return;
    const delta = e.changedTouches[0].clientX - dragStartXRef.current;
    dragStartXRef.current = null;
    if (Math.abs(delta) > 48) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  // Keyboard arrow navigation when focused inside carousel
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  const normalizedDotIndex = total > 0 ? currentIndex % total : 0;
  const trackWidthPercent = (extendedSlides.length * 100) / visibleCount;
  const translatePercent =
    extendedSlides.length > 0 ? (currentIndex * 100) / extendedSlides.length : 0;

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsFocused(false);
        }
      }}
      onKeyDown={handleKeyDown}
      aria-roledescription="carousel"
      aria-label="Selected projects showcase"
    >
      {/* 1x3 Viewport Track */}
      <div
        className="overflow-hidden -mx-5 px-2 py-8 -my-8"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          ref={trackRef}
          onTransitionEnd={handleTrackTransitionEnd}
          className={`flex ${
            isTransitioning
              ? 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]'
              : 'transition-none'
          }`}
          style={{
            width: `${trackWidthPercent}%`,
            transform: `translate3d(-${translatePercent}%, 0, 0)`,
          }}
        >
          {extendedSlides.map((project, slideIdx) => {
            const isClone = slideIdx >= total;
            const doodleVariant = DOODLE_VARIANTS[slideIdx % DOODLE_VARIANTS.length];
            return (
              <div
                key={`${project.id}-${slideIdx}`}
                aria-hidden={isClone}
                className="flex-none px-3 flex"
                style={{ width: `${100 / extendedSlides.length}%` }}
              >
                <CarouselProjectCard
                  project={project}
                  isClone={isClone}
                  doodleVariant={doodleVariant}
                  onSelectProject={onSelectProject}
                  renderMockup={renderMockup}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Carousel Controls */}
      {canSlide && (
        <div className="flex items-center justify-between gap-4 mt-7">
          <div className="flex items-center gap-2" role="tablist" aria-label="Selected projects pagination">
            {projects.map((proj, idx) => {
              const isCurrent = normalizedDotIndex === idx;
              return (
                <button
                  key={proj.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Show ${proj.title}`}
                  onClick={() => goToIndex(idx)}
                  className={`relative h-1.5 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                    isCurrent
                      ? 'w-8 bg-[#F26722]/25 dark:bg-[#F26722]/20'
                      : 'w-2 bg-zinc-300 dark:bg-zinc-700 hover:bg-zinc-400 dark:hover:bg-zinc-500'
                  }`}
                >
                  {isCurrent && (
                    <span
                      key={`${normalizedDotIndex}-${progressTick}`}
                      className={`block h-full w-full rounded-full bg-[#F26722] ${
                        isPaused ? '' : 'animate-dot-progress'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsManuallyPaused((prev) => !prev)}
              aria-label={isManuallyPaused ? 'Play slideshow' : 'Pause slideshow'}
              title={isManuallyPaused ? 'Play slideshow' : 'Pause slideshow'}
              className="w-9 h-9 rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-[#141417] hover:border-[#F26722]/55 hover:text-[#F26722] active:scale-95 text-[#141414] dark:text-[#F4F4F5] flex items-center justify-center transition-all cursor-pointer"
            >
              {isManuallyPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous project slide"
              className="w-9 h-9 rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-[#141417] hover:border-[#F26722]/55 hover:text-[#F26722] active:scale-95 text-[#141414] dark:text-[#F4F4F5] flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next project slide"
              className="w-9 h-9 rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-[#141417] hover:border-[#F26722]/55 hover:text-[#F26722] active:scale-95 text-[#141414] dark:text-[#F4F4F5] flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
