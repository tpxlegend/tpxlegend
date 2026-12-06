import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { HoverDoodleBadge, DoodleVariant } from './HoverDoodle';

interface SelectedWorkCarouselProps {
  projects: ProjectItem[];
  isPausedByModal: boolean;
  onSelectProject: (project: ProjectItem) => void;
  renderMockup: (type: ProjectItem['mockupType']) => React.ReactNode;
}

const AUTO_SLIDE_INTERVAL_MS = 3800;
const DOODLE_VARIANTS: DoodleVariant[] = ['atom', 'code', 'spark', 'crown'];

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
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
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

  const goNext = useCallback(() => {
    if (!canSlide) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev >= total ? total : prev + 1));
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
      return;
    }
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev - 1);
  }, [canSlide, currentIndex, total]);

  const goToIndex = (index: number) => {
    if (!canSlide) return;
    setIsTransitioning(true);
    setCurrentIndex(index);
  };

  useEffect(() => {
    if (!canSlide || isHovered || isFocused || isPausedByModal || prefersReducedMotion) {
      return;
    }

    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        goNext();
      }
    }, AUTO_SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [canSlide, isHovered, isFocused, isPausedByModal, prefersReducedMotion, goNext]);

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
    >
      {/* 1x3 Viewport Track */}
      <div className="overflow-hidden -mx-5 px-2 py-7 -my-7">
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
                <article
                  onClick={() => onSelectProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  tabIndex={isClone ? -1 : 0}
                  role="button"
                  className="group relative w-full rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-[#141417] overflow-hidden shadow-[0_2px_12px_rgba(20,20,20,0.03)] hover:shadow-[0_20px_44px_-12px_rgba(242,103,34,0.22),0_12px_28px_-8px_rgba(20,20,20,0.10)] dark:hover:shadow-[0_20px_44px_-12px_rgba(242,103,34,0.28),0_12px_28px_-8px_rgba(0,0,0,0.6)] hover:border-[#F26722]/40 dark:hover:border-[#F26722]/45 hover:-translate-y-1.5 transition-[transform,box-shadow,border-color,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer flex flex-col"
                >
                  <HoverDoodleBadge variant={doodleVariant} className="top-3 right-3" />

                  {/* Top Device Mockup Canvas */}
                  <div className="relative bg-[#FBF5F0] dark:bg-[#1B1B20] h-48 sm:h-52 p-4 flex items-center justify-center overflow-hidden transition-colors duration-250">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgba(242,103,34,0.15),transparent_72%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    />
                    <div className="relative z-10 w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]">
                      {renderMockup(project.mockupType)}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <h3 className="font-display text-[17px] font-bold text-[#141414] dark:text-[#F4F4F5] group-hover:text-[#F26722] dark:group-hover:text-[#F26722] transition-colors duration-300">
                            {project.title}
                          </h3>
                          <ExternalLink className="w-3.5 h-3.5 text-[#F26722] shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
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
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isCurrent
                      ? 'w-6 bg-[#F26722]'
                      : 'w-2 bg-zinc-300 dark:bg-zinc-700 hover:bg-zinc-400 dark:hover:bg-zinc-500'
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous project slide"
              className="w-9 h-9 rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-[#141417] hover:border-[#F26722]/50 hover:text-[#F26722] text-[#141414] dark:text-[#F4F4F5] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next project slide"
              className="w-9 h-9 rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-[#141417] hover:border-[#F26722]/50 hover:text-[#F26722] text-[#141414] dark:text-[#F4F4F5] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
