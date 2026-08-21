import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ExternalLink,
  Github,
  Sparkles,
  ArrowUpRight,
  Layers,
  Code2,
  Terminal,
  Activity,
  CheckCircle2,
  Play,
  Monitor,
  Eye,
  Sliders,
  Maximize2,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { playClickSound, playPopSound, playSuccessSound } from '../utils/audio';
import { KineticHeading, ScrambleText } from './TextAnimations';
import ValorantStrategyBoard from './ValorantStrategyBoard';
import ZentraSpatialCanvas from './ZentraSpatialCanvas';

interface ProjectsSectionProps {
  isDarkMode: boolean;
}

export default function ProjectsSection({ isDarkMode }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [interactiveProject, setInteractiveProject] = useState<Project | null>(null);

  const categories = ['ALL', 'Full Stack', 'Web App', 'UI/UX Design', 'Cyber UI', 'Interactive'];

  const filteredProjects = selectedCategory === 'ALL'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === selectedCategory || (selectedCategory === 'Web App' && p.category === 'Full Stack'));

  const handleOpenInteractive = (project: Project) => {
    playSuccessSound();
    setInteractiveProject(project);
  };

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative select-none">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none -z-10" />

      {/* Kinetic Header */}
      <KineticHeading
        badgeCode="02"
        badgeLabel="SHIPPED CLIENT SYSTEMS & CASE STUDIES"
        title="Our Projects & Engineering Portfolio"
        subtitle="Explore production web applications, interactive design systems, and real-time platforms engineered by TP x STUDIO."
        badgeColor="cyan"
        isDarkMode={isDarkMode}
      />

      {/* Category Navigation Filter */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-8 sm:mb-12">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              id={`project-filter-${cat.toLowerCase().replace(/\s+/g, '-')}-btn`}
              onClick={() => {
                playClickSound();
                setSelectedCategory(cat);
              }}
              className={`px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[10px] sm:text-xs font-mono font-bold transition-all duration-200 cursor-pointer border flex items-center gap-1.5 sm:gap-2 ${
                isActive
                  ? isDarkMode
                    ? 'bg-cyan-600 border-cyan-400 text-white shadow-lg shadow-cyan-500/25 scale-[1.02]'
                    : 'bg-cyan-600 border-cyan-500 text-white shadow-md shadow-cyan-400/30 scale-[1.02]'
                  : isDarkMode
                    ? 'bg-zinc-950/80 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
                    : 'bg-white border-zinc-300 text-zinc-600 hover:text-zinc-900 hover:border-zinc-400'
              }`}
            >
              {isActive && <span className="w-1.5 h-1.5 rounded-full bg-indigo-300 animate-ping" />}
              <span>{cat}</span>
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-14">
        {filteredProjects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            className={`group rounded-2xl border p-4 sm:p-6 flex flex-col justify-between relative overflow-hidden transition-all duration-300 hover:scale-[1.01] ${
              isDarkMode
                ? 'bg-zinc-950/90 border-zinc-800/90 hover:border-cyan-500/50 text-zinc-100 shadow-2xl hover:shadow-cyan-500/10'
                : 'bg-white border-zinc-300/90 hover:border-cyan-500/50 text-zinc-900 shadow-lg hover:shadow-xl'
            }`}
          >
            {/* Top Accent Gradient Line */}
            <div
              className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r"
              style={{
                backgroundImage: `linear-gradient(to right, ${project.accentColor}, transparent)`,
              }}
            />

            <div>
              {/* Card Meta Bar */}
              <div className="flex items-center justify-between pb-2.5 sm:pb-3 mb-3 sm:mb-4 border-b border-zinc-800/60 font-mono text-[10px] sm:text-xs text-zinc-400">
                <span className="flex items-center gap-1.5 sm:gap-2">
                  <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full" style={{ backgroundColor: project.accentColor }} />
                  <span>{project.category.toUpperCase()}</span>
                </span>
                <span className="text-[10px] sm:text-[11px] text-zinc-500">{project.year}</span>
              </div>

              {/* Title & Tagline */}
              <h3 className={`text-lg sm:text-xl font-bold font-mono tracking-tight mb-1 sm:mb-1.5 ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>
                {project.title}
              </h3>
              <p className="text-[11px] sm:text-xs font-mono text-cyan-400 mb-2 sm:mb-3 line-clamp-1">
                {project.tagline}
              </p>
              <p className={`text-[11px] sm:text-xs leading-relaxed mb-3.5 sm:mb-5 line-clamp-3 ${isDarkMode ? 'text-zinc-300' : 'text-zinc-600'}`}>
                {project.description}
              </p>

              {/* Metrics Highlights */}
              <div className="space-y-1 sm:space-y-1.5 mb-3.5 sm:mb-5 font-mono text-[10px] sm:text-xs">
                {project.metrics.slice(0, 2).map((m, mIdx) => (
                  <div
                    key={mIdx}
                    className={`flex items-center gap-1.5 sm:gap-2 px-2 sm:px-2.5 py-1 rounded-lg border ${
                      isDarkMode ? 'bg-zinc-900/60 border-zinc-800/80 text-zinc-300' : 'bg-zinc-50 border-zinc-200 text-zinc-800'
                    }`}
                  >
                    <Activity className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-400 shrink-0" />
                    <span className="truncate">{m}</span>
                  </div>
                ))}
              </div>

              {/* Tech Stack Chips */}
              <div className="flex flex-wrap gap-1 sm:gap-1.5 mb-4 sm:mb-6">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className={`px-1.5 sm:px-2 py-0.5 rounded-lg text-[9px] sm:text-[10px] font-mono border ${
                      isDarkMode
                        ? 'bg-zinc-900 border-zinc-800 text-zinc-300'
                        : 'bg-zinc-100 border-zinc-200 text-zinc-700'
                    }`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Controls */}
            <div className="pt-3 sm:pt-4 border-t border-zinc-800/80 flex items-center justify-between font-mono text-[10px] sm:text-xs">
              <div className="flex items-center gap-1.5 sm:gap-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={playClickSound}
                    className={`p-1.5 sm:p-2 rounded-xl border flex items-center gap-1 transition-colors ${
                      isDarkMode
                        ? 'bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-zinc-300'
                        : 'bg-zinc-100 border-zinc-300 hover:bg-zinc-200 text-zinc-800'
                    }`}
                    title="Visit Live URL"
                  >
                    <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={playClickSound}
                    className={`p-1.5 sm:p-2 rounded-xl border flex items-center gap-1 transition-colors ${
                      isDarkMode
                        ? 'bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-zinc-300'
                        : 'bg-zinc-100 border-zinc-300 hover:bg-zinc-200 text-zinc-800'
                    }`}
                    title="Source Repository"
                  >
                    <Github className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </a>
                )}
                <button
                  id={`project-details-${project.id}-btn`}
                  onClick={() => {
                    playPopSound();
                    setSelectedProject(project);
                  }}
                  className={`p-1.5 sm:p-2 rounded-xl border flex items-center gap-1 transition-colors cursor-pointer ${
                    isDarkMode
                      ? 'bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-zinc-300'
                      : 'bg-zinc-100 border-zinc-300 hover:bg-zinc-200 text-zinc-800'
                  }`}
                  title="View full architectural overview"
                >
                  <Eye className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </button>
              </div>

              {/* Interactive Demo Launcher */}
              {project.interactiveType ? (
                <button
                  id={`launch-demo-${project.id}-btn`}
                  onClick={() => handleOpenInteractive(project)}
                  className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold flex items-center gap-1 sm:gap-1.5 transition-all shadow-md shadow-cyan-600/30 cursor-pointer"
                >
                  <Play className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-current" />
                  <span>RUN DEMO</span>
                </button>
              ) : (
                <button
                  onClick={() => {
                    playPopSound();
                    setSelectedProject(project);
                  }}
                  className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-bold flex items-center gap-1 transition-all cursor-pointer"
                >
                  <span>OVERVIEW</span>
                  <ArrowUpRight className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Project Architecture Overview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className={`max-w-3xl w-full rounded-2xl border p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto ${
                isDarkMode ? 'bg-zinc-950 border-zinc-800 text-zinc-100' : 'bg-white border-zinc-300 text-zinc-900'
              }`}
            >
              <button
                id="close-project-modal-btn"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white cursor-pointer"
              >
                ✕
              </button>

              <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-2">
                <span>[CASE_STUDY // {selectedProject.category.toUpperCase()}]</span>
                <span>•</span>
                <span>YEAR {selectedProject.year}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold font-mono tracking-tight mb-2">
                {selectedProject.title}
              </h3>
              <p className="text-xs font-mono text-zinc-400 mb-6">{selectedProject.tagline}</p>

              <div className="space-y-6">
                <div>
                  <h4 className="font-mono text-xs font-bold text-zinc-400 mb-2">// ARCHITECTURAL OVERVIEW:</h4>
                  <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                    {selectedProject.fullOverview}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-bold text-zinc-400 mb-3">// CORE FEATURES & BENCHMARKS:</h4>
                  <div className="space-y-2">
                    {selectedProject.features.map((feat, fIdx) => (
                      <div
                        key={fIdx}
                        className={`p-3 rounded-xl border flex items-start gap-2.5 text-xs ${
                          isDarkMode ? 'bg-zinc-900/60 border-zinc-800 text-zinc-200' : 'bg-zinc-50 border-zinc-200 text-zinc-800'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-bold text-zinc-400 mb-3">// PRODUCTION METRICS:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-xs">
                    {selectedProject.metrics.map((m, mIdx) => (
                      <div
                        key={mIdx}
                        className={`p-3 rounded-xl border text-center ${
                          isDarkMode ? 'bg-zinc-900/80 border-zinc-800 text-emerald-400 font-bold' : 'bg-zinc-100 border-zinc-200 text-emerald-600 font-bold'
                        }`}
                      >
                        {m}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
                <span className="text-zinc-500">TP x STUDIO ARCHITECTURE</span>
                <div className="flex flex-wrap items-center gap-2">
                  {selectedProject.interactiveType && (
                    <button
                      id="modal-run-demo-btn"
                      onClick={() => {
                        handleOpenInteractive(selectedProject);
                        setSelectedProject(null);
                      }}
                      className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold flex items-center gap-1.5 shadow-lg shadow-cyan-600/30 cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>LAUNCH SIMULATOR</span>
                    </button>
                  )}
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>VISIT LIVE URL</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Interactive Project Simulator Modal */}
      <AnimatePresence>
        {interactiveProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-black/90 backdrop-blur-lg">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-5xl h-[85vh] rounded-2xl border border-zinc-700 bg-zinc-950 p-4 sm:p-6 flex flex-col justify-between relative shadow-2xl overflow-hidden font-mono"
            >
              {/* Header Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-zinc-800">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  </div>
                  <span className="text-[11px] sm:text-xs text-cyan-400 font-bold truncate">
                    {interactiveProject.title.toUpperCase()} (LIVE SIMULATOR)
                  </span>
                </div>
                <button
                  id="close-interactive-sim-btn"
                  onClick={() => setInteractiveProject(null)}
                  className="px-3 py-1 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white text-xs cursor-pointer"
                >
                  EXIT [ESC]
                </button>
              </div>

              {/* Main Interactive Stage */}
              <div className="flex-1 my-4 relative rounded-xl border border-zinc-800 bg-zinc-900/60 overflow-hidden flex items-center justify-center">
                {interactiveProject.interactiveType === 'valorant-board' ? (
                  <ValorantStrategyBoard isDarkMode={true} />
                ) : interactiveProject.interactiveType === '2d-canvas' ? (
                  <ZentraSpatialCanvas isDarkMode={true} />
                ) : (
                  <div className="p-8 text-center max-w-lg">
                    <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 inline-block mb-4">
                      <Terminal className="w-8 h-8" />
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">{interactiveProject.title} Engine</h4>
                    <p className="text-xs text-zinc-400 mb-6">
                      P2P encrypted WebRTC pipeline with chunked streaming data buffers. Running zero-cloud client verification.
                    </p>
                    <a
                      href={interactiveProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-6 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold inline-flex items-center gap-2"
                    >
                      <span>OPEN FULL LIVE APPLICATION</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                )}
              </div>

              {/* Footer Bar */}
              <div className="pt-3 border-t border-zinc-800 flex items-center justify-between text-[11px] text-zinc-500">
                <span>STAGE: WebGL / Vector Canvas 60fps</span>
                <span className="text-emerald-400 font-bold">STATE: ACTIVE</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
