import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Code2,
  Terminal,
  Cpu,
  Zap,
  Layers,
  Copy,
  Check,
  Smartphone,
  Tablet,
  Laptop,
  Monitor,
  CheckCircle2,
  Gauge,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { WEB_DEV_HIGHLIGHTS } from '../data/portfolioData';
import { playClickSound, playPopSound } from '../utils/audio';
import { KineticHeading, ScrambleText } from './TextAnimations';

interface WebDevSectionProps {
  isDarkMode: boolean;
}

export default function WebDevSection({ isDarkMode }: WebDevSectionProps) {
  const [activeHighlightIndex, setActiveHighlightIndex] = useState(0);
  const [copiedCode, setCopiedCode] = useState(false);
  const [viewportMode, setViewportMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [activeTab, setActiveTab] = useState<'code' | 'architecture' | 'vitals'>('code');

  const activeHighlight = WEB_DEV_HIGHLIGHTS[activeHighlightIndex] || WEB_DEV_HIGHLIGHTS[0];

  const handleCopyCode = () => {
    playPopSound();
    navigator.clipboard.writeText(activeHighlight.codeSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section id="web-development" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative select-none">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none -z-10" />

      {/* Kinetic Header */}
      <KineticHeading
        badgeCode="04"
        badgeLabel="FRONTEND & BACKEND ARCHITECTURE"
        title="Web Development & Modern Engineering"
        subtitle="We build high-performance web applications with Next.js 15, React 19, strict TypeScript, responsive layouts, and sub-frame spring motion."
        badgeColor="emerald"
        isDarkMode={isDarkMode}
      />

      {/* Interactive Tech Architecture Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
        {/* Left Column: Feature Selection */}
        <div className="lg:col-span-5 space-y-3">
          <span className="font-mono text-xs text-zinc-500 font-bold block mb-2">
            // SELECT ARCHITECTURAL CORE:
          </span>

          {WEB_DEV_HIGHLIGHTS.map((item, idx) => {
            const isActive = activeHighlightIndex === idx;
            return (
              <motion.button
                key={item.id}
                id={`webdev-highlight-${idx}-btn`}
                onClick={() => {
                  playClickSound();
                  setActiveHighlightIndex(idx);
                }}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className={`w-full p-4 rounded-2xl border text-left font-mono transition-all duration-200 cursor-pointer relative overflow-hidden ${
                  isActive
                    ? isDarkMode
                      ? 'bg-emerald-500/10 border-emerald-500 text-white shadow-lg shadow-emerald-500/20'
                      : 'bg-emerald-50 border-emerald-500 text-zinc-950 shadow-md shadow-emerald-400/20'
                    : isDarkMode
                      ? 'bg-zinc-950/80 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
                      : 'bg-white border-zinc-300 text-zinc-600 hover:text-zinc-950 hover:border-zinc-400'
                }`}
              >
                {isActive && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-400" />
                )}

                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] text-emerald-400 font-bold">
                    [{item.badge}]
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300">
                    {item.metrics}
                  </span>
                </div>

                <h4 className="text-sm font-bold truncate mb-1">{item.title}</h4>
                <p className="text-xs text-zinc-500 line-clamp-2">{item.subtitle}</p>
              </motion.button>
            );
          })}

          {/* Quick Stats Bento Banner */}
          <div className="p-4 rounded-2xl border border-zinc-800 bg-zinc-950/60 font-mono text-xs space-y-2">
            <div className="flex items-center justify-between text-zinc-400">
              <span>TYPESCRIPT CHECK</span>
              <span className="text-emerald-400 font-bold">100% PASS (0 ANY)</span>
            </div>
            <div className="flex items-center justify-between text-zinc-400">
              <span>REACT COMPONENT RE-RENDERS</span>
              <span className="text-cyan-400 font-bold">STABILIZED / MEMOIZED</span>
            </div>
            <div className="flex items-center justify-between text-zinc-400">
              <span>LIGHTHOUSE CORE VITALS</span>
              <span className="text-amber-400 font-bold">100/100 ALL METRICS</span>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Code & Architecture Inspector */}
        <div className="lg:col-span-7">
          <div className={`rounded-2xl border flex flex-col h-full font-mono relative overflow-hidden ${
            isDarkMode ? 'bg-zinc-950 border-zinc-800 text-zinc-100 shadow-2xl' : 'bg-zinc-900 border-zinc-700 text-zinc-100 shadow-xl'
          }`}>
            {/* Window Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800 bg-zinc-900/80">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-xs text-zinc-400 ml-2">
                  TP x STUDIO // {activeHighlight.title}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  id="copy-code-snippet-btn"
                  onClick={handleCopyCode}
                  className="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[11px] flex items-center gap-1 cursor-pointer transition-colors"
                >
                  {copiedCode ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedCode ? 'COPIED' : 'COPY'}</span>
                </button>
              </div>
            </div>

            {/* Code Body */}
            <div className="p-4 sm:p-6 flex-1 overflow-x-auto bg-[#0d1117] text-xs leading-relaxed text-zinc-200">
              <pre className="font-mono">
                <code>{activeHighlight.codeSnippet}</code>
              </pre>
            </div>

            {/* Code Footer with Tech Tags */}
            <div className="p-4 border-t border-zinc-800 bg-zinc-950/80 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap gap-1.5">
                {activeHighlight.techTags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <span className="text-[11px] text-zinc-500">
                PRODUCTION VERIFIED • 60FPS
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Live Core Web Vitals Benchmark Display */}
      <div className={`p-6 sm:p-8 rounded-2xl border font-mono ${
        isDarkMode ? 'bg-zinc-950/90 border-zinc-800 text-zinc-100 shadow-xl' : 'bg-white border-zinc-300 text-zinc-900 shadow-lg'
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 mb-6 border-b border-zinc-800">
          <div>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-bold mb-1">
              <Gauge className="w-4 h-4" />
              <span>// LIGHTHOUSE CORE WEB VITALS AUDIT</span>
            </div>
            <h3 className="text-xl font-bold">Sub-Second Paint Times & Zero Layout Shifts</h3>
          </div>
          <span className="px-3 py-1 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold self-start sm:self-auto">
            100/100 VERIFIED
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/50">
            <span className="text-3xl sm:text-4xl font-black text-emerald-400 block font-mono">100</span>
            <span className="text-xs text-zinc-400 mt-1 block">Performance</span>
            <span className="text-[10px] text-zinc-500 font-mono">FCP &lt; 0.6s</span>
          </div>
          <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/50">
            <span className="text-3xl sm:text-4xl font-black text-emerald-400 block font-mono">100</span>
            <span className="text-xs text-zinc-400 mt-1 block">Accessibility</span>
            <span className="text-[10px] text-zinc-500 font-mono">WCAG AA 4.5:1</span>
          </div>
          <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/50">
            <span className="text-3xl sm:text-4xl font-black text-emerald-400 block font-mono">100</span>
            <span className="text-xs text-zinc-400 mt-1 block">Best Practices</span>
            <span className="text-[10px] text-zinc-500 font-mono">HTTPS & CSP</span>
          </div>
          <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/50">
            <span className="text-3xl sm:text-4xl font-black text-emerald-400 block font-mono">100</span>
            <span className="text-xs text-zinc-400 mt-1 block">SEO Ranking</span>
            <span className="text-[10px] text-zinc-500 font-mono">Schema.org Rich</span>
          </div>
        </div>
      </div>
    </section>
  );
}
