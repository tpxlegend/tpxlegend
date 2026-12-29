import React, { useEffect } from 'react';
import { X, ArrowUpRight, CheckCircle2, Github } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import {
  BigBrainsMockup,
  BoardInsightMockup,
  PgsAppMockup,
  WaveBitsMockup,
  MomeMoviesMockup,
  GetiyMockup,
  SiaBrawlMockup,
} from './Illustrations';
import { HoverDoodleBadge, DoodleVariant } from './HoverDoodle';
import GlareHover from './react-bits/GlareHover';

interface ProjectModalProps {
  project: ProjectItem | null;
  allProjects: ProjectItem[];
  showAllMode: boolean;
  onSelectProject: (project: ProjectItem) => void;
  onClose: () => void;
}

const DOODLE_VARIANTS: DoodleVariant[] = ['atom', 'code', 'spark', 'crown'];

function renderMockup(type: ProjectItem['mockupType']) {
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

export default function ProjectModal({
  project,
  allProjects,
  showAllMode,
  onSelectProject,
  onClose,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project && !showAllMode) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, showAllMode, onClose]);

  if (!project && !showAllMode) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project ? project.title : 'All Projects'}
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-white dark:bg-[#141417] rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/95 dark:bg-[#141417]/95 backdrop-blur-xs border-b border-zinc-100 dark:border-zinc-800">
          <div>
            <h3 className="font-display text-lg font-bold text-[#141414] dark:text-[#F4F4F5]">
              {project ? project.title : 'All Projects'}
            </h3>
            <p className="text-xs text-[#52525B] dark:text-zinc-400 mt-0.5">
              {project
                ? `${project.role} · ${project.year}`
                : `${allProjects.length} shipped products & digital experiences`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-zinc-500 dark:text-zinc-400 hover:text-[#141414] dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {project ? (
          <div className="p-6 space-y-6">
            <GlareHover
              width="100%"
              height="auto"
              borderRadius="0.75rem"
              borderColor="transparent"
              glareColor="#FF9B66"
              glareOpacity={0.28}
              glareSize={34}
              variant="streak"
              rimGlint={false}
              transitionDuration={650}
              className="bg-[#FBF5F0] dark:bg-[#1B1B20] rounded-xl p-6 h-56 flex items-center justify-center"
            >
              {renderMockup(project.mockupType)}
            </GlareHover>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-medium text-[#52525B] dark:text-zinc-400">
                  {project.stack.map((tech, idx) => (
                    <React.Fragment key={tech}>
                      {idx > 0 && <span aria-hidden="true">·</span>}
                      <span>{tech}</span>
                    </React.Fragment>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#141414] dark:text-[#F4F4F5] hover:text-[#F26722] dark:hover:text-[#F26722] transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>View on GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F26722] hover:text-[#DC5816] transition-colors"
                    >
                      <span>Visit Live Site</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

              <p className="text-[15px] leading-relaxed text-[#3F3F46] dark:text-zinc-300">{project.fullDescription}</p>
            </div>

            <div className="bg-[#FAF6F3] dark:bg-[#1B1B20] rounded-xl p-5 space-y-2.5">
              <h4 className="text-sm font-semibold text-[#141414] dark:text-[#F4F4F5]">Key Engineering Highlights</h4>
              <ul className="space-y-2">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#3F3F46] dark:text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-[#F26722] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {allProjects.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectProject(item)}
                className="group relative text-left border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden bg-white dark:bg-[#18181D] hover:border-[#F26722]/55 hover:-translate-y-1 hover:shadow-[0_14px_30px_-10px_rgba(242,103,34,0.22)] transition-all duration-250 cursor-pointer"
              >
                <HoverDoodleBadge variant={DOODLE_VARIANTS[idx % DOODLE_VARIANTS.length]} className="top-2.5 right-2.5" />
                <div className="bg-[#FBF5F0] dark:bg-[#1F1F26] h-36 p-3 flex items-center justify-center overflow-hidden">
                  <div className="w-full h-full transition-transform duration-300 group-hover:scale-105">
                    {renderMockup(item.mockupType)}
                  </div>
                </div>
                <div className="p-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-bold text-[#141414] dark:text-[#F4F4F5] group-hover:text-[#F26722] transition-colors">
                      {item.title}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#F26722] shrink-0" />
                  </div>
                  <p className="text-xs text-[#52525B] dark:text-zinc-400 line-clamp-2">{item.description}</p>
                  <div className="pt-1 flex items-center gap-1.5 text-[11px] text-[#71717A] dark:text-zinc-500">
                    {item.stack.map((tech, tIdx) => (
                      <React.Fragment key={tech}>
                        {tIdx > 0 && <span aria-hidden="true">·</span>}
                        <span>{tech}</span>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
