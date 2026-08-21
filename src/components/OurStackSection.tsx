import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Cpu,
  Layers,
  Code2,
  Database,
  Sparkles,
  Terminal,
  Server,
  Zap,
  Globe,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { playClickSound, playPopSound } from '../utils/audio';
import { KineticHeading, ScrambleText } from './TextAnimations';
import StackBreakdown3D from './StackBreakdown3D';

interface OurStackSectionProps {
  isDarkMode: boolean;
}

export default function OurStackSection({ isDarkMode }: OurStackSectionProps) {
  const [selectedCategoryIndex, setSelectedCategoryIndex] = useState(0);
  const [show3DExplodedMode, setShow3DExplodedMode] = useState(true);

  const activeCategory = SKILL_CATEGORIES[selectedCategoryIndex] || SKILL_CATEGORIES[0];

  return (
    <section id="our-stack" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative select-none">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none -z-10" />

      {/* Kinetic Header */}
      <KineticHeading
        badgeCode="06"
        badgeLabel="PRODUCTION TOOLCHAIN & ARCHITECTURE"
        title="Our Tech Stack & Engineering Core"
        subtitle="Every framework, language, and design tool we use is selected for maximum velocity, mathematical precision, and scalable performance."
        badgeColor="purple"
        isDarkMode={isDarkMode}
      />

      {/* Category Tab Selector */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
        {SKILL_CATEGORIES.map((cat, idx) => {
          const isActive = selectedCategoryIndex === idx;
          return (
            <button
              key={cat.name}
              id={`stack-cat-${idx}-btn`}
              onClick={() => {
                playClickSound();
                setSelectedCategoryIndex(idx);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all duration-200 cursor-pointer border flex items-center gap-2 ${
                isActive
                  ? isDarkMode
                    ? 'bg-purple-600 border-purple-400 text-white shadow-lg shadow-purple-500/25 scale-[1.02]'
                    : 'bg-purple-600 border-purple-500 text-white shadow-md shadow-purple-400/30 scale-[1.02]'
                  : isDarkMode
                    ? 'bg-zinc-950/80 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
                    : 'bg-white border-zinc-300 text-zinc-600 hover:text-zinc-900 hover:border-zinc-400'
              }`}
            >
              {isActive && <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-ping" />}
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>

      {/* Active Category Skills Breakdown */}
      <motion.div
        key={activeCategory.name}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className={`p-6 sm:p-8 rounded-2xl border mb-12 font-mono ${
          isDarkMode ? 'bg-zinc-950/90 border-zinc-800 text-zinc-100 shadow-2xl' : 'bg-white border-zinc-300 text-zinc-900 shadow-xl'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-6 border-b border-zinc-800">
          <div>
            <span className="text-xs text-purple-400 font-bold">
              [STACK_LAYER // {activeCategory.name.toUpperCase()}]
            </span>
            <h3 className="text-xl font-bold tracking-tight mt-0.5">{activeCategory.name}</h3>
          </div>
          <p className="text-xs text-zinc-400 max-w-md sm:text-right">{activeCategory.description}</p>
        </div>

        {/* Skill Items Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {activeCategory.skills.map((skill, sIdx) => (
            <div
              key={skill.name}
              className={`p-4 rounded-xl border transition-all ${
                isDarkMode
                  ? 'bg-zinc-900/60 border-zinc-800 hover:border-purple-500/50'
                  : 'bg-zinc-50 border-zinc-200 hover:border-purple-400'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-zinc-200">{skill.name}</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-purple-500/15 border border-purple-500/30 text-purple-400 font-bold">
                  {skill.tag || skill.level}
                </span>
              </div>

              {/* Progress Level Bar */}
              <div className="w-full h-1.5 rounded-full bg-zinc-800 overflow-hidden mb-1.5">
                <div
                  className="h-full bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full"
                  style={{ width: `${skill.percentage}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-[10px] text-zinc-500">
                <span>Proficiency: {skill.level}</span>
                <span className="text-emerald-400 font-bold">{skill.percentage}%</span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* 3D Isometric Exploded Stack View */}
      <div className={`p-6 sm:p-8 rounded-2xl border font-mono ${
        isDarkMode ? 'bg-zinc-950/90 border-zinc-800 text-zinc-100 shadow-xl' : 'bg-white border-zinc-300 text-zinc-900 shadow-lg'
      }`}>
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-zinc-800">
          <div className="flex items-center gap-2 text-xs text-purple-400 font-bold">
            <Layers className="w-4 h-4" />
            <span>// 3D ISOMETRIC ARCHITECTURE MODEL</span>
          </div>
          <span className="text-[11px] text-zinc-500">SCROLL-LINKED 3D MATRIX</span>
        </div>

        <StackBreakdown3D isDarkMode={isDarkMode} />
      </div>
    </section>
  );
}
