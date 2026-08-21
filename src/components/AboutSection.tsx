import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Sparkles,
  Compass,
  Zap,
  Layers,
  Code2,
  Cpu,
  MonitorCheck,
  CheckCircle2,
  Copy,
  Check,
  Terminal,
  Server,
  Binary,
} from 'lucide-react';
import { PHILOSOPHY_PILLARS } from '../data/portfolioData';
import { playClickSound, playPopSound, playSuccessSound } from '../utils/audio';
import { KineticHeading, ScrambleText } from './TextAnimations';
import { TPXLogo } from './TPXLogo';

interface AboutSectionProps {
  isDarkMode: boolean;
}

const SAMPLE_CODE = `// Production Spring Physics Engine
export const createSmoothSpring = (stiffness = 380, damping = 30) => ({
  type: "spring",
  stiffness,
  damping,
  mass: 0.8,
});

// Spatial Audio Inverse-Square Attenuation
export function computeSpatialAudio(userPos: [number, number], peerPos: [number, number]) {
  const dx = peerPos[0] - userPos[0];
  const dy = peerPos[1] - userPos[1];
  const dist = Math.hypot(dx, dy);
  const maxRange = 350; // px
  return Math.max(0, 1 - dist / maxRange); // 0.0 to 1.0 volume gain
}`;

export default function AboutSection({ isDarkMode }: AboutSectionProps) {
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(SAMPLE_CODE);
    setCopiedCode(true);
    playSuccessSound();
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-indigo-400" />;
      case 'Compass':
        return <Compass className="w-5 h-5 text-cyan-400" />;
      case 'Zap':
        return <Zap className="w-5 h-5 text-amber-400" />;
      case 'Layers':
        return <Layers className="w-5 h-5 text-rose-400" />;
      default:
        return <Cpu className="w-5 h-5 text-indigo-400" />;
    }
  };

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative select-none">
      {/* Section Header with KineticHeading */}
      <KineticHeading
        badgeCode="07"
        badgeLabel="ORIGIN & ARCHITECTURAL DIRECTIVE"
        title="Obsessive Craft Meets Production Rigor"
        subtitle="Visual craft is not a cosmetic skin. It is the logical output of mathematical spacing scales, sub-frame DOM profiling, and resilient system boundaries."
        badgeColor="indigo"
        isDarkMode={isDarkMode}
      />

      {/* Studio Accreditation Banner with Official TPX Logo */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className={`mb-8 p-4 sm:p-5 rounded-2xl border flex flex-col sm:flex-row items-center justify-between gap-4 font-mono ${
          isDarkMode
            ? 'bg-zinc-950/80 border-zinc-800/90 text-zinc-300'
            : 'bg-white border-zinc-300 text-zinc-800 shadow-sm'
        }`}
      >
        <div className="flex items-center gap-3">
          <TPXLogo size="sm" showText={true} glow={true} animated={true} />
          <div className="hidden md:block h-6 w-[1px] bg-zinc-800" />
          <div className="hidden md:flex flex-col text-[11px] text-zinc-400">
            <span className="text-indigo-400 font-bold">OFFICIAL DIGITAL ATELIER</span>
            <span>tpxstudio.vercel.app</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>GLOBAL COMMISSIONS OPEN</span>
          </span>
        </div>
      </motion.div>

      {/* Modern Brutalist Bento Grid Layout with Crosshair Accents */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mb-14 relative">
        {/* Card 1: Interface Engineering (Span 7) */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className={`md:col-span-7 p-6 sm:p-8 rounded-2xl border flex flex-col justify-between relative overflow-hidden ${
            isDarkMode
              ? 'bg-zinc-950/85 border-zinc-800 text-zinc-100 shadow-2xl'
              : 'bg-white border-zinc-300 text-zinc-900 shadow-lg'
          }`}
        >
          <div className="absolute top-3 right-4 font-mono text-[10px] text-zinc-500">
            [SYS_MOD // 01.A]
          </div>

          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                <MonitorCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className={`text-xl font-bold font-mono ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>
                  INTERFACE ENGINEERING
                </h3>
                <p className="text-xs font-mono text-indigo-400">Design Systems &amp; Component Architecture</p>
              </div>
            </div>

            <p className={`text-xs sm:text-sm leading-relaxed ${isDarkMode ? 'text-zinc-300' : 'text-zinc-600'}`}>
              Frontend development structured as an exact engineering discipline. Implementing
              mathematical design tokens, strict accessibility standards (WCAG AA), 60fps spring physics,
              and 0.0 Cumulative Layout Shift (CLS).
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-6 font-mono text-xs">
              {[
                { tag: '[PERF]', label: 'Zero Layout Shift (0.0 CLS)' },
                { tag: '[TOKEN]', label: 'Mathematical Spacing Scale' },
                { tag: '[A11Y]', label: 'WCAG AA Keyboard Navigation' },
                { tag: '[PHYSICS]', label: '60fps Spring Simulation' },
                { tag: '[STATE]', label: 'Predictable Store Contracts' },
                { tag: '[DOM]', label: 'Sub-Frame Render Cycles' },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className={`flex items-center gap-2 p-2 rounded-xl border ${
                    isDarkMode ? 'bg-zinc-900/60 border-zinc-800 text-zinc-300' : 'bg-zinc-50 border-zinc-200 text-zinc-800'
                  }`}
                >
                  <span className="text-[10px] font-bold text-indigo-400">{item.tag}</span>
                  <span className="truncate">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-zinc-800/80 flex items-center justify-between text-[11px] text-zinc-400 font-mono">
            <span>CORE: TypeScript • React 18 • Tailwind</span>
            <span className="text-emerald-400 font-bold">STATUS: 60FPS VERIFIED</span>
          </div>
        </motion.div>

        {/* Card 2: Interactive Code Snippet Card (Span 5) */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className={`md:col-span-5 p-5 sm:p-6 rounded-2xl border flex flex-col justify-between font-mono relative ${
            isDarkMode
              ? 'bg-[#08080c] border-zinc-800 shadow-2xl'
              : 'bg-zinc-900 text-zinc-100 border-zinc-800 shadow-xl'
          }`}
        >
          <div className="absolute top-3 right-4 font-mono text-[10px] text-zinc-500">
            [SYS_MOD // 01.B]
          </div>

          <div>
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-800">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                <span className="text-[11px] text-zinc-400 ml-2">spatialPhysics.ts</span>
              </div>
              <button
                id="copy-code-snippet-btn"
                onClick={handleCopyCode}
                className="p-1.5 rounded-xl bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 text-xs flex items-center gap-1 transition-colors cursor-pointer"
                title="Copy snippet"
              >
                {copiedCode ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span className="text-[10px]">COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span className="text-[10px]">COPY</span>
                  </>
                )}
              </button>
            </div>

            <pre className="text-[11px] text-zinc-300 overflow-x-auto leading-relaxed scrollbar-thin">
              <code>{SAMPLE_CODE}</code>
            </pre>
          </div>

          <div className="mt-4 pt-3 border-t border-zinc-800 flex items-center justify-between text-[11px] text-zinc-400">
            <span>ENGINE: Motion &amp; Vector Math</span>
            <span className="text-emerald-400 font-bold">TYPE_CHECK: PASSED</span>
          </div>
        </motion.div>

        {/* Card 3: Backend & Realtime Architecture (Span 6) */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className={`md:col-span-6 p-6 sm:p-8 rounded-2xl border flex flex-col justify-between relative ${
            isDarkMode
              ? 'bg-zinc-950/85 border-zinc-800 text-zinc-100 shadow-2xl'
              : 'bg-white border-zinc-300 text-zinc-900 shadow-lg'
          }`}
        >
          <div className="absolute top-3 right-4 font-mono text-[10px] text-zinc-500">
            [SYS_MOD // 01.C]
          </div>

          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                <Server className="w-5 h-5" />
              </div>
              <div>
                <h3 className={`text-xl font-bold font-mono ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>
                  DISTRIBUTED &amp; REAL-TIME
                </h3>
                <p className="text-xs font-mono text-cyan-400">WebSockets, WebRTC &amp; Node.js Mesh</p>
              </div>
            </div>

            <p className={`text-xs sm:text-sm leading-relaxed ${isDarkMode ? 'text-zinc-300' : 'text-zinc-600'}`}>
              Beyond client UI, architecting resilient backend systems with WebSocket state synchronization,
              low-latency spatial audio pipelines, structured RESTful API schemas, and PostgreSQL persistence.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-1.5 font-mono text-xs">
            {['Node.js', 'Socket.io', 'WebRTC Mesh', 'PostgreSQL', 'MongoDB', 'Docker', 'JWT Auth'].map(
              (tag, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-xl text-[11px] font-medium bg-zinc-900 border border-zinc-800 text-zinc-300"
                >
                  [{tag}]
                </span>
              )
            )}
          </div>
        </motion.div>

        {/* Card 4: Developer Experience & Speed (Span 6) */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className={`md:col-span-6 p-6 sm:p-8 rounded-2xl border flex flex-col justify-between relative ${
            isDarkMode
              ? 'bg-zinc-950/85 border-zinc-800 text-zinc-100 shadow-2xl'
              : 'bg-white border-zinc-300 text-zinc-900 shadow-lg'
          }`}
        >
          <div className="absolute top-3 right-4 font-mono text-[10px] text-zinc-500">
            [SYS_MOD // 01.D]
          </div>

          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h3 className={`text-xl font-bold font-mono ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>
                  ENGINEERING VELOCITY &amp; CI/CD
                </h3>
                <p className="text-xs font-mono text-amber-400">Vite, Strict TypeScript &amp; Automated Pipelines</p>
              </div>
            </div>

            <p className={`text-xs sm:text-sm leading-relaxed ${isDarkMode ? 'text-zinc-300' : 'text-zinc-600'}`}>
              Speed of feedback defines product quality. Utilizing instant HMR Vite bundling, strict
              type enforcement, automated test harnesses, and clean trunk-based Git workflows.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-1.5 font-mono text-xs">
            {['Vite Bundler', 'Strict TypeScript', 'Git Hooks', 'Vitest', 'Postman', 'Linux Environment'].map(
              (tag, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-xl text-[11px] font-medium bg-zinc-900 border border-zinc-800 text-zinc-300"
                >
                  [{tag}]
                </span>
              )
            )}
          </div>
        </motion.div>
      </div>

      {/* 4 Core Pillars in Digital Brutalism Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {PHILOSOPHY_PILLARS.map((pillar, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className={`p-5 rounded-2xl border transition-all duration-200 hover:border-indigo-500/50 ${
              isDarkMode
                ? 'bg-zinc-950/80 border-zinc-800 text-zinc-100'
                : 'bg-zinc-50 border-zinc-300 text-zinc-900'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="p-2 rounded-xl bg-zinc-900 border border-zinc-800">
                {getIcon(pillar.icon)}
              </div>
              <span className="font-mono text-[10px] text-zinc-500">0{idx + 1}</span>
            </div>
            <h4 className={`text-sm font-bold font-mono mb-1.5 ${isDarkMode ? 'text-white' : 'text-zinc-900'}`}>
              {pillar.title}
            </h4>
            <p className={`text-xs leading-relaxed ${isDarkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
              {pillar.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
