import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  Terminal,
  GitCommit,
  Layers,
} from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { playClickSound, playPopSound } from '../utils/audio';

interface ExperienceSectionProps {
  isDarkMode: boolean;
}

export default function ExperienceSection({ isDarkMode }: ExperienceSectionProps) {
  const [expandedId, setExpandedId] = useState<string>(EXPERIENCES[0].id);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.7', 'end 0.5'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  const toggleExpand = (id: string) => {
    playClickSound();
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto relative">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center text-center mb-16"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg text-xs font-mono font-bold border mb-3 bg-cyan-500/10 border-cyan-500/30 text-cyan-400">
          <Terminal className="w-3.5 h-3.5" />
          <span>03 // ENGINEERING TRAJECTORY & IMPACT</span>
        </div>
        <h2
          className={`text-3xl sm:text-5xl font-black font-heading tracking-tight uppercase ${
            isDarkMode ? 'text-white' : 'text-zinc-950'
          }`}
        >
          Work Experience & Production History
        </h2>
        <p className="mt-3 text-sm sm:text-base font-mono text-zinc-400 max-w-2xl">
          Track record of shipping production code, architecting design system foundations, and scaling frontend performance.
        </p>
      </motion.div>

      {/* Timeline Container */}
      <div ref={containerRef} className="relative pl-6 sm:pl-8 border-l border-zinc-800 space-y-10">
        {/* Animated Scroll-driven Laser Line */}
        <motion.div
          style={{ height: lineHeight }}
          className="absolute left-[-1px] top-0 w-[2px] bg-gradient-to-b from-indigo-500 via-cyan-400 to-rose-500 shadow-[0_0_10px_rgba(99,102,241,0.8)] z-10 origin-top"
        />

        {EXPERIENCES.map((exp, idx) => {
          const isExpanded = expandedId === exp.id;
          return (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative group"
            >
              {/* Timeline Indicator Dot */}
              <div
                className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full border-2 transition-transform duration-300 group-hover:scale-125 z-20 ${
                  isDarkMode
                    ? 'bg-zinc-950 border-indigo-400 shadow-md shadow-indigo-500/50'
                    : 'bg-white border-indigo-600 shadow-md shadow-indigo-600/30'
                }`}
              />

              {/* Experience Card */}
              <div
                onClick={() => toggleExpand(exp.id)}
                className={`p-6 sm:p-7 rounded-2xl border transition-all duration-200 cursor-pointer ${
                  isDarkMode
                    ? isExpanded
                      ? 'bg-zinc-950 border-indigo-500/50 shadow-2xl text-zinc-100'
                      : 'bg-zinc-950/70 hover:bg-zinc-900/80 border-zinc-800/80 text-zinc-300 shadow-lg'
                    : isExpanded
                      ? 'bg-white border-indigo-400 shadow-xl text-zinc-900'
                      : 'bg-zinc-50 hover:bg-white border-zinc-300 text-zinc-800 shadow-sm'
                }`}
              >
                {/* Header Info */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-[10px] text-zinc-500 mb-1">
                      <GitCommit className="w-3 h-3 text-indigo-400" />
                      <span>NODE_0{idx + 1} // COMMIT: #{exp.id.slice(0, 7)}</span>
                    </div>
                    <h3 className={`text-xl sm:text-2xl font-black font-heading uppercase ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>
                      {exp.role}{' '}
                      <span className="text-indigo-400 font-mono font-normal">@ {exp.company}</span>
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-400 mt-1">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                        {exp.period}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                        {exp.location}
                      </span>
                      <span>•</span>
                      <span className="px-2 py-0.5 rounded bg-zinc-900 text-zinc-300 border border-zinc-800">
                        [{exp.type.toUpperCase()}]
                      </span>
                    </div>
                  </div>

                  <button
                    className={`self-start sm:self-center p-2 rounded-lg border transition-transform duration-200 ${
                      isExpanded
                        ? 'rotate-90 bg-indigo-500/20 text-indigo-400 border-indigo-500/40'
                        : 'text-zinc-500 border-zinc-800 bg-zinc-900'
                    }`}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <p className={`text-xs sm:text-sm leading-relaxed mb-4 font-sans ${isDarkMode ? 'text-zinc-300' : 'text-zinc-600'}`}>
                  {exp.description}
                </p>

                {/* Highlights List */}
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-2.5 pt-4 border-t border-zinc-800/80 font-mono text-xs"
                  >
                    <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-2">
                      // KEY DELIVERABLES & IMPACT
                    </h4>
                    {exp.highlights.map((h, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span className={`font-sans text-xs sm:text-sm ${isDarkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>{h}</span>
                      </div>
                    ))}

                    <div className="pt-4 flex flex-wrap gap-1.5">
                      {exp.technologies.map((t, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 rounded text-[11px] bg-zinc-900 border border-zinc-800 text-zinc-400"
                        >
                          [{t}]
                        </span>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
