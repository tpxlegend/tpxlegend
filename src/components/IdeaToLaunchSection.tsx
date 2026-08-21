import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Rocket,
  CheckCircle2,
  Clock,
  ArrowRight,
  Sparkles,
  Calculator,
  Compass,
  Code2,
  Layers,
  Zap,
  Globe,
  Sliders,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import { IDEA_TO_LAUNCH_STEPS } from '../data/portfolioData';
import { IdeaToLaunchStep } from '../types';
import { playClickSound, playPopSound, playSuccessSound } from '../utils/audio';
import { KineticHeading, ScrambleText } from './TextAnimations';

interface IdeaToLaunchSectionProps {
  isDarkMode: boolean;
  onEstimateCommission?: (summary: string) => void;
}

export default function IdeaToLaunchSection({ isDarkMode, onEstimateCommission }: IdeaToLaunchSectionProps) {
  const [activePhaseIndex, setActivePhaseIndex] = useState(0);

  // Interactive Estimator State
  const [projectType, setProjectType] = useState<'saas' | 'landing' | 'ecommerce' | 'realtime' | 'design'>('saas');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    'auth',
    'database',
    'payments',
    'motion',
  ]);

  const activePhase: IdeaToLaunchStep = IDEA_TO_LAUNCH_STEPS[activePhaseIndex] || IDEA_TO_LAUNCH_STEPS[0];

  const projectTypes = [
    { id: 'saas', name: 'SaaS Web Application', baseWeeks: 3, baseInr: 29999, baseUsd: 399 },
    { id: 'landing', name: 'High-Impact Brand Site', baseWeeks: 1.5, baseInr: 14999, baseUsd: 199 },
    { id: 'ecommerce', name: 'Headless E-Commerce', baseWeeks: 3, baseInr: 34999, baseUsd: 449 },
    { id: 'realtime', name: 'Real-Time / 3D Canvas Web', baseWeeks: 3.5, baseInr: 39999, baseUsd: 499 },
    { id: 'design', name: 'Figma Design System Only', baseWeeks: 1.5, baseInr: 12999, baseUsd: 169 },
  ];

  const featureOptions = [
    { id: 'auth', name: 'User Authentication & RBAC', addDays: 3, addInr: 4999, addUsd: 65 },
    { id: 'database', name: 'PostgreSQL / Prisma Database', addDays: 4, addInr: 6999, addUsd: 90 },
    { id: 'payments', name: 'Stripe / Razorpay Checkout', addDays: 3, addInr: 4999, addUsd: 65 },
    { id: 'motion', name: '60fps Motion & WebGL Shaders', addDays: 4, addInr: 5999, addUsd: 80 },
    { id: 'realtime', name: 'WebSockets & Live State Sync', addDays: 5, addInr: 7999, addUsd: 110 },
    { id: 'seo', name: '100/100 SEO & Schema.org Setup', addDays: 2, addInr: 3999, addUsd: 50 },
  ];

  const toggleFeature = (featId: string) => {
    playClickSound();
    if (selectedFeatures.includes(featId)) {
      setSelectedFeatures(selectedFeatures.filter((f) => f !== featId));
    } else {
      setSelectedFeatures([...selectedFeatures, featId]);
    }
  };

  // Calculate totals
  const currentBase = projectTypes.find((p) => p.id === projectType) || projectTypes[0];
  const addedDays = selectedFeatures.reduce((acc, featId) => {
    const f = featureOptions.find((opt) => opt.id === featId);
    return acc + (f ? f.addDays : 0);
  }, 0);
  const totalWeeks = Math.max(1, +(currentBase.baseWeeks + addedDays / 7).toFixed(1));

  const totalInr = currentBase.baseInr + selectedFeatures.reduce((acc, featId) => {
    const f = featureOptions.find((opt) => opt.id === featId);
    return acc + (f ? f.addInr : 0);
  }, 0);

  const totalUsd = currentBase.baseUsd + selectedFeatures.reduce((acc, featId) => {
    const f = featureOptions.find((opt) => opt.id === featId);
    return acc + (f ? f.addUsd : 0);
  }, 0);

  const handleLaunchCommission = () => {
    playSuccessSound();
    const summary = `Idea to Launch: ${currentBase.name} (~${totalWeeks} wks, ₹${totalInr.toLocaleString()}) with ${selectedFeatures.join(', ')}`;
    if (onEstimateCommission) {
      onEstimateCommission(summary);
    }
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="idea-to-launch" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative select-none">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none -z-10" />

      {/* Kinetic Header */}
      <KineticHeading
        badgeCode="03"
        badgeLabel="END-TO-END PRODUCT INCUBATION"
        title="Idea to Launch Pipeline"
        subtitle="From initial concept to pixel-perfect Figma UI/UX, production TypeScript code, sub-second optimization, and global edge deployment."
        badgeColor="rose"
        isDarkMode={isDarkMode}
      />

      {/* 6-Phase Pipeline Progress Navigator */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5 sm:gap-2 mb-6 sm:mb-8">
        {IDEA_TO_LAUNCH_STEPS.map((step, idx) => {
          const isActive = activePhaseIndex === idx;
          return (
            <button
              key={step.phaseCode}
              id={`phase-step-${idx}-btn`}
              onClick={() => {
                playClickSound();
                setActivePhaseIndex(idx);
              }}
              className={`p-2 sm:p-3.5 rounded-xl sm:rounded-2xl border text-left font-mono transition-all duration-200 cursor-pointer relative overflow-hidden ${
                isActive
                  ? isDarkMode
                    ? 'bg-rose-500/15 border-rose-500 text-white shadow-lg shadow-rose-500/20'
                    : 'bg-rose-50 border-rose-500 text-zinc-950 shadow-md shadow-rose-400/20'
                  : isDarkMode
                    ? 'bg-zinc-950/80 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
                    : 'bg-white border-zinc-300 text-zinc-600 hover:text-zinc-950 hover:border-zinc-400'
              }`}
            >
              {isActive && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-rose-500" />
              )}
              <span className="text-[9px] sm:text-[10px] font-bold text-rose-400 block mb-0.5 sm:mb-1">
                {step.phase}
              </span>
              <span className="text-[11px] sm:text-xs font-bold truncate block">
                {step.title.split('&')[0]}
              </span>
              <span className="text-[9px] sm:text-[10px] text-zinc-500 block mt-0.5 sm:mt-1">
                {step.duration}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Phase Detailed Breakdown Card */}
      <motion.div
        key={activePhase.phaseCode}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className={`p-4 sm:p-6 md:p-8 rounded-2xl border mb-12 sm:mb-16 relative overflow-hidden ${
          isDarkMode
            ? 'bg-zinc-950/90 border-zinc-800 text-zinc-100 shadow-2xl'
            : 'bg-white border-zinc-300 text-zinc-900 shadow-xl'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4 pb-4 sm:pb-6 mb-4 sm:mb-6 border-b border-zinc-800">
          <div>
            <div className="flex items-center gap-2 text-[10px] sm:text-xs font-mono text-rose-400 mb-1">
              <span>[{activePhase.phaseCode}]</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                <span>TIMELINE: {activePhase.duration}</span>
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold font-mono tracking-tight">
              {activePhase.title}
            </h3>
            <p className="text-[11px] sm:text-xs font-mono text-zinc-400 mt-1">{activePhase.subtitle}</p>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-2.5 sm:px-3 py-1 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-[10px] sm:text-xs font-bold">
              ✓ {activePhase.metrics}
            </span>
          </div>
        </div>

        <p className={`text-xs sm:text-sm leading-relaxed mb-6 sm:mb-8 max-w-4xl ${isDarkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
          {activePhase.description}
        </p>

        {/* Deliverables & Key Activities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8 font-mono">
          <div>
            <h4 className="text-[11px] sm:text-xs font-bold text-zinc-400 mb-2 sm:mb-3">// SHIPPED DELIVERABLES:</h4>
            <div className="space-y-1.5 sm:space-y-2">
              {activePhase.deliverables.map((del, dIdx) => (
                <div
                  key={dIdx}
                  className={`p-2.5 sm:p-3 rounded-xl border flex items-start gap-2 text-[11px] sm:text-xs ${
                    isDarkMode ? 'bg-zinc-900/60 border-zinc-800 text-zinc-200' : 'bg-zinc-50 border-zinc-200 text-zinc-800'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                  <span>{del}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[11px] sm:text-xs font-bold text-zinc-400 mb-2 sm:mb-3">// STUDIO EXECUTION PROTOCOLS:</h4>
            <div className="space-y-1.5 sm:space-y-2">
              {activePhase.keyActivities.map((act, aIdx) => (
                <div
                  key={aIdx}
                  className={`p-2.5 sm:p-3 rounded-xl border flex items-start gap-2 text-[11px] sm:text-xs ${
                    isDarkMode ? 'bg-zinc-900/40 border-zinc-800 text-zinc-300' : 'bg-zinc-100 border-zinc-200 text-zinc-700'
                  }`}
                >
                  <Compass className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>{act}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tools Used in this Phase */}
        <div className="pt-4 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
          <div className="flex items-center gap-2">
            <span className="text-zinc-500 font-bold">CORE TOOLCHAIN:</span>
            <div className="flex flex-wrap gap-1.5">
              {activePhase.tools.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-0.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 text-[11px]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                playClickSound();
                setActivePhaseIndex((prev) => (prev > 0 ? prev - 1 : IDEA_TO_LAUNCH_STEPS.length - 1));
              }}
              className="px-3 py-1 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white cursor-pointer"
            >
              PREVIOUS
            </button>
            <button
              onClick={() => {
                playClickSound();
                setActivePhaseIndex((prev) => (prev < IDEA_TO_LAUNCH_STEPS.length - 1 ? prev + 1 : 0));
              }}
              className="px-3 py-1 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold cursor-pointer"
            >
              NEXT PHASE →
            </button>
          </div>
        </div>
      </motion.div>

      {/* Interactive Idea-to-Launch Estimator & Calculator Card */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className={`p-6 sm:p-8 rounded-2xl border relative overflow-hidden font-mono ${
          isDarkMode
            ? 'bg-zinc-950/95 border-rose-500/30 text-zinc-100 shadow-2xl'
            : 'bg-white border-rose-400/40 text-zinc-900 shadow-xl'
        }`}
      >
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-rose-400 font-bold">[INTERACTIVE // ESTIMATOR]</span>
              <h3 className="text-xl font-bold">Configure Your Idea to Launch Scope</h3>
            </div>
          </div>
          <span className="text-[11px] text-zinc-500 hidden sm:inline-block">LIVE TIMELINE ALGORITHM</span>
        </div>

        {/* Step 1: Select Project Archetype */}
        <div className="mb-6">
          <label className="text-xs font-bold text-zinc-400 block mb-3">// 1. SELECT PROJECT ARCHETYPE:</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {projectTypes.map((pt) => {
              const isSelected = projectType === pt.id;
              return (
                <button
                  key={pt.id}
                  id={`calc-type-${pt.id}-btn`}
                  onClick={() => {
                    playClickSound();
                    setProjectType(pt.id as any);
                  }}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-rose-500/20 border-rose-500 text-white font-bold'
                      : isDarkMode
                        ? 'bg-zinc-900/60 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                        : 'bg-zinc-50 border-zinc-200 text-zinc-800 hover:border-zinc-300'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span>{pt.name}</span>
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-rose-400" />}
                  </div>
                  <span className="text-[10px] text-zinc-500 font-normal">
                    Base: ~{pt.baseWeeks} wks • ₹{pt.baseInr.toLocaleString()} (${pt.baseUsd})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Select Feature Modules */}
        <div className="mb-8">
          <label className="text-xs font-bold text-zinc-400 block mb-3">// 2. SELECT FEATURE MODULES & INTEGRATIONS:</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {featureOptions.map((opt) => {
              const isChecked = selectedFeatures.includes(opt.id);
              return (
                <button
                  key={opt.id}
                  id={`calc-feat-${opt.id}-btn`}
                  onClick={() => toggleFeature(opt.id)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                    isChecked
                      ? 'bg-indigo-500/15 border-indigo-400 text-white font-bold'
                      : isDarkMode
                        ? 'bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                        : 'bg-zinc-50 border-zinc-200 text-zinc-700 hover:border-zinc-300'
                  }`}
                >
                  <div>
                    <span className="text-xs block">{opt.name}</span>
                    <span className="text-[10px] text-zinc-500 font-normal">
                      +{opt.addDays} days • +₹{opt.addInr.toLocaleString()} (${opt.addUsd})
                    </span>
                  </div>
                  <span
                    className={`w-4 h-4 rounded border flex items-center justify-center text-[10px] ${
                      isChecked ? 'bg-indigo-500 border-indigo-400 text-white' : 'border-zinc-700'
                    }`}
                  >
                    {isChecked ? '✓' : ''}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Calculation Summary Banner */}
        <div className="p-5 rounded-xl border border-zinc-800 bg-zinc-900/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-[10px] text-zinc-400 block">// ESTIMATED DELIVERY TIMELINE & BUDGET</span>
            <div className="flex items-baseline gap-3 mt-1">
              <span className="text-2xl sm:text-3xl font-bold text-rose-400 font-mono">
                ~{totalWeeks} Weeks
              </span>
              <span className="text-xl sm:text-2xl font-bold text-emerald-400 font-mono">
                ₹{totalInr.toLocaleString()}
                <span className="text-xs text-zinc-400 font-normal ml-1.5">(${totalUsd} USD)</span>
              </span>
            </div>
            <span className="text-[11px] text-zinc-500 mt-1 block">
              Includes full PRD, Figma design system, Next.js codebase, testing & edge deployment.
            </span>
          </div>

          <button
            id="book-calculated-idea-scope-btn"
            onClick={handleLaunchCommission}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-rose-600/30 cursor-pointer shrink-0 transition-transform active:scale-95"
          >
            <Rocket className="w-4 h-4" />
            <span>COMMISSION THIS SCOPE</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
