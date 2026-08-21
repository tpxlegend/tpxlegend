import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Layers,
  Sparkles,
  Eye,
  Sliders,
  Palette,
  Type,
  Maximize2,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  MousePointer,
  Contrast,
  LayoutGrid,
  Zap,
  Loader2,
  Check,
  Activity,
  Radio,
  RefreshCw,
} from 'lucide-react';
import { DESIGN_SHOWCASE_DATA } from '../data/portfolioData';
import { playClickSound, playPopSound, playSuccessSound } from '../utils/audio';
import { KineticHeading, ScrambleText } from './TextAnimations';

interface DesignUiUxSectionProps {
  isDarkMode: boolean;
}

export default function DesignUiUxSection({ isDarkMode }: DesignUiUxSectionProps) {
  const [activeTab, setActiveTab] = useState<'tokens' | 'microinteractions' | 'comparison'>('tokens');
  const [wireframeSliderPos, setWireframeSliderPos] = useState(50);
  const [selectedTokenIndex, setSelectedTokenIndex] = useState(0);

  // Micro-interaction interactive states
  const [pulsarCount, setPulsarCount] = useState(0);
  const [isPulsarRippling, setIsPulsarRippling] = useState(false);
  const [dispatchStatus, setDispatchStatus] = useState<'idle' | 'transmitting' | 'success'>('idle');
  const [telemetryStage, setTelemetryStage] = useState(0);

  const tokens = [
    { label: 'Surface Primary', value: '#09090b', color: '#09090b', description: 'Ultra-deep neutral base canvas' },
    { label: 'Accent Indigo', value: '#6366f1', color: '#6366f1', description: 'Primary interactive trigger & focus state' },
    { label: 'Cyber Cyan', value: '#06b6d4', color: '#06b6d4', description: 'Secondary highlights & status indicators' },
    { label: 'Matrix Emerald', value: '#10b981', color: '#10b981', description: 'Positive metric telemetry & verification' },
    { label: 'Rose Danger', value: '#f43f5e', color: '#f43f5e', description: 'High-urgency triggers & action buttons' },
    { label: 'Text Zinc 100', value: '#f4f4f5', color: '#f4f4f5', description: 'High-contrast readable body text' },
  ];

  const handlePulsarClick = () => {
    playPopSound();
    setPulsarCount((prev) => prev + 1);
    setIsPulsarRippling(true);
    setTimeout(() => setIsPulsarRippling(false), 500);
  };

  const handleDispatchClick = () => {
    if (dispatchStatus !== 'idle') return;
    playPopSound();
    setDispatchStatus('transmitting');
    setTimeout(() => {
      playSuccessSound();
      setDispatchStatus('success');
      setTimeout(() => {
        setDispatchStatus('idle');
      }, 2400);
    }, 650);
  };

  const telemetryStages = [
    { label: 'VALIDATE TELEMETRY', icon: CheckCircle2, status: 'STANDBY // READY', progress: 0, color: 'text-emerald-400', border: 'border-emerald-500/50' },
    { label: 'SCANNING NODES 33%', icon: Activity, status: 'SCANNING 12/36 NODES', progress: 33, color: 'text-amber-400', border: 'border-amber-500/50' },
    { label: 'SYNCHRONIZING 78%', icon: Radio, status: 'EDGE CLUSTER SYNC', progress: 78, color: 'text-cyan-400', border: 'border-cyan-500/50' },
    { label: 'SYSTEM VERIFIED 100%', icon: ShieldCheck, status: 'INTEGRITY SECURED', progress: 100, color: 'text-emerald-400', border: 'border-emerald-500/60' },
  ];

  const handleTelemetryClick = () => {
    playClickSound();
    setTelemetryStage((prev) => (prev + 1) % telemetryStages.length);
  };

  return (
    <section id="design-uiux" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative select-none">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none -z-10" />

      {/* Kinetic Header */}
      <KineticHeading
        badgeCode="05"
        badgeLabel="ATOMIC DESIGN & ERGONOMICS"
        title="UI/UX Design Systems & Interfaces"
        subtitle="We craft deliberate, accessible, and high-converting visual systems with mathematical token hierarchies, micro-interactions, and pixel-perfect Figma components."
        badgeColor="indigo"
        isDarkMode={isDarkMode}
      />

      {/* Navigation Mode Selector Tabs */}
      <div className="flex justify-center mb-10">
        <div className={`p-1.5 rounded-2xl border flex items-center gap-1 font-mono text-xs ${
          isDarkMode ? 'bg-zinc-950 border-zinc-800' : 'bg-zinc-100 border-zinc-300'
        }`}>
          <button
            id="design-tab-tokens-btn"
            onClick={() => {
              playClickSound();
              setActiveTab('tokens');
            }}
            className={`px-4 py-2 rounded-xl transition-all font-bold cursor-pointer flex items-center gap-2 ${
              activeTab === 'tokens'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Palette className="w-3.5 h-3.5" />
            <span>DESIGN TOKENS</span>
          </button>

          <button
            id="design-tab-micro-btn"
            onClick={() => {
              playClickSound();
              setActiveTab('microinteractions');
            }}
            className={`px-4 py-2 rounded-xl transition-all font-bold cursor-pointer flex items-center gap-2 ${
              activeTab === 'microinteractions'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>MICRO-INTERACTIONS</span>
          </button>

          <button
            id="design-tab-compare-btn"
            onClick={() => {
              playClickSound();
              setActiveTab('comparison');
            }}
            className={`px-4 py-2 rounded-xl transition-all font-bold cursor-pointer flex items-center gap-2 ${
              activeTab === 'comparison'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>WIREFRAME TO PROD</span>
          </button>
        </div>
      </div>

      {/* Tab 1: Design Tokens & Typography Scale */}
      {activeTab === 'tokens' && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-8"
        >
          {/* Color & Token Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 font-mono">
            {tokens.map((token, idx) => {
              const isSelected = selectedTokenIndex === idx;
              return (
                <button
                  key={token.label}
                  id={`token-card-${idx}-btn`}
                  onClick={() => {
                    playPopSound();
                    setSelectedTokenIndex(idx);
                  }}
                  className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-indigo-500/15 border-indigo-400 scale-[1.02] shadow-lg shadow-indigo-500/20'
                      : isDarkMode
                        ? 'bg-zinc-950/80 border-zinc-800 hover:border-zinc-700'
                        : 'bg-white border-zinc-300 hover:border-zinc-400'
                  }`}
                >
                  <div
                    className="w-full h-12 rounded-xl border border-white/10 mb-3 shadow-inner"
                    style={{ backgroundColor: token.color }}
                  />
                  <span className="text-[11px] font-bold block truncate text-zinc-300">
                    {token.label}
                  </span>
                  <span className="text-[10px] text-zinc-500 block">{token.value}</span>
                </button>
              );
            })}
          </div>

          {/* Token Details Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
            {/* Mathematical Typographic Scale */}
            <div className={`p-6 rounded-2xl border ${
              isDarkMode ? 'bg-zinc-950/90 border-zinc-800 text-zinc-200' : 'bg-white border-zinc-300 text-zinc-800'
            }`}>
              <div className="flex items-center gap-2 text-indigo-400 font-bold mb-4">
                <Type className="w-4 h-4" />
                <span>// TYPOGRAPHIC STEP RATIO</span>
              </div>
              <div className="space-y-3">
                <div className="flex items-baseline justify-between border-b border-zinc-800/60 pb-2">
                  <span className="text-xl font-bold font-heading">Display H1</span>
                  <span className="text-zinc-500 text-[11px]">32px / Step 1.333</span>
                </div>
                <div className="flex items-baseline justify-between border-b border-zinc-800/60 pb-2">
                  <span className="text-base font-bold">Heading H2</span>
                  <span className="text-zinc-500 text-[11px]">24px / 1.5 Line Height</span>
                </div>
                <div className="flex items-baseline justify-between border-b border-zinc-800/60 pb-2">
                  <span className="text-sm font-semibold">Subhead H3</span>
                  <span className="text-zinc-500 text-[11px]">18px / Medium Contrast</span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-xs">Body Regular</span>
                  <span className="text-zinc-500 text-[11px]">16px / 65ch Width</span>
                </div>
              </div>
            </div>

            {/* Nested Corner Radii Math */}
            <div className={`p-6 rounded-2xl border ${
              isDarkMode ? 'bg-zinc-950/90 border-zinc-800 text-zinc-200' : 'bg-white border-zinc-300 text-zinc-800'
            }`}>
              <div className="flex items-center gap-2 text-cyan-400 font-bold mb-4">
                <Sliders className="w-4 h-4" />
                <span>// NESTED RADIUS FORMULA</span>
              </div>
              <p className="text-zinc-400 text-xs mb-4 leading-relaxed">
                <strong className="text-white">R_inner = R_outer - Padding</strong>
                <br />
                Eliminates visual distortion between concentric containers for optical harmony.
              </p>
              <div className="p-4 rounded-2xl border border-cyan-500/40 bg-zinc-900/60 text-center">
                <div className="p-3 rounded-xl border border-cyan-500/20 bg-zinc-800/40">
                  <span className="text-[10px] text-cyan-300 font-bold">Inner = 16px (24px - 8px)</span>
                </div>
              </div>
            </div>

            {/* WCAG Contrast Validator */}
            <div className={`p-6 rounded-2xl border ${
              isDarkMode ? 'bg-zinc-950/90 border-zinc-800 text-zinc-200' : 'bg-white border-zinc-300 text-zinc-800'
            }`}>
              <div className="flex items-center gap-2 text-emerald-400 font-bold mb-4">
                <Contrast className="w-4 h-4" />
                <span>// ACCESSIBILITY & CONTRAST</span>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">Zinc-100 on Dark:</span>
                  <span className="text-emerald-400 font-bold">7.8:1 (AAA)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">Indigo-400 on Dark:</span>
                  <span className="text-emerald-400 font-bold">5.2:1 (AA)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">Focus Ring Outline:</span>
                  <span className="text-emerald-400 font-bold">2px Solid</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">Touch Target Floor:</span>
                  <span className="text-emerald-400 font-bold">44px x 44px</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Tab 2: Micro-Interactions & Spring Motion */}
      {activeTab === 'microinteractions' && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className={`p-6 sm:p-8 rounded-2xl border font-mono ${
            isDarkMode ? 'bg-zinc-950/90 border-zinc-800 text-zinc-100 shadow-2xl' : 'bg-white border-zinc-300 text-zinc-900 shadow-xl'
          }`}
        >
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-zinc-800">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-400" />
              <h3 className="text-xl font-bold">Tactile Micro-Interactions & Audio Feedback</h3>
            </div>
            <span className="text-xs text-zinc-500">SPRING STIFFNESS: 380 • DAMPING: 30</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Interactive Button 1: Cyber Pulsar */}
            <div className="relative p-6 rounded-2xl border border-zinc-800 bg-zinc-900/50 flex flex-col items-center justify-center text-center space-y-4 overflow-hidden">
              {/* Dynamic Ripple Shockwave */}
              <AnimatePresence>
                {isPulsarRippling && (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0.8 }}
                    animate={{ scale: 2.2, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className="absolute inset-0 rounded-2xl border-2 border-indigo-400 pointer-events-none -z-0"
                  />
                )}
              </AnimatePresence>

              <div className="flex items-center gap-1.5 text-xs text-indigo-400 font-bold">
                <Zap className="w-3.5 h-3.5" />
                <span>// CYBER PULSAR SPRING</span>
              </div>

              <motion.button
                id="demo-cyber-pulsar-btn"
                whileHover={{ scale: 1.06, rotate: [-0.5, 0.5, 0] }}
                whileTap={{ scale: 0.92 }}
                onClick={handlePulsarClick}
                className="relative px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-bold text-xs shadow-xl shadow-indigo-600/40 cursor-pointer flex items-center gap-2 select-none border border-indigo-400/40 transition-shadow duration-300"
              >
                <motion.div
                  animate={{ rotate: pulsarCount * 45 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                >
                  <Sparkles className="w-4 h-4 text-cyan-200" />
                </motion.div>
                <span>{pulsarCount === 0 ? 'TRIGGER SPRING PULSE' : `PULSAR ACTIVE ×${pulsarCount}`}</span>
              </motion.button>

              <div className="flex flex-col items-center gap-0.5 text-[10px] text-zinc-400">
                <span className="text-indigo-300 font-bold">
                  {pulsarCount === 0 ? 'Click to trigger acoustic ripple' : `⚡ Energy Burst: +${pulsarCount * 25}MeV`}
                </span>
                <span className="text-zinc-500 text-[9px]">Spring Stiffness: 380 • Mass: 1.0</span>
              </div>
            </div>

            {/* Interactive Button 2: Neon Glass Depress & Packet Dispatch */}
            <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900/50 flex flex-col items-center justify-center text-center space-y-4">
              <div className="flex items-center gap-1.5 text-xs text-cyan-400 font-bold">
                <MousePointer className="w-3.5 h-3.5" />
                <span>// PACKET DISPATCH PROTOCOL</span>
              </div>

              <motion.button
                id="demo-cyber-glow-btn"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.94 }}
                onClick={handleDispatchClick}
                disabled={dispatchStatus === 'transmitting'}
                className={`relative px-6 py-3.5 rounded-xl font-bold text-xs shadow-xl cursor-pointer flex items-center gap-2 select-none border transition-all duration-300 ${
                  dispatchStatus === 'transmitting'
                    ? 'bg-cyan-950/80 border-cyan-400 text-cyan-300 shadow-cyan-500/30'
                    : dispatchStatus === 'success'
                      ? 'bg-emerald-950/80 border-emerald-400 text-emerald-300 shadow-emerald-500/40'
                      : 'bg-zinc-900 border-cyan-500/50 hover:border-cyan-400 text-cyan-300 shadow-cyan-500/10 hover:shadow-cyan-500/25'
                }`}
              >
                {dispatchStatus === 'transmitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-cyan-400" />
                    <span>ENCRYPTING STREAM...</span>
                  </>
                ) : dispatchStatus === 'success' ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>200 OK • DISPATCHED</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 text-cyan-400" />
                    <span>DISPATCH PACKET</span>
                  </>
                )}
              </motion.button>

              <div className="flex flex-col items-center gap-0.5 text-[10px] text-zinc-400">
                <span className={dispatchStatus === 'success' ? 'text-emerald-400 font-bold' : 'text-cyan-300'}>
                  {dispatchStatus === 'success'
                    ? '✓ Response: 11.2ms Indian Edge Ping'
                    : dispatchStatus === 'transmitting'
                      ? 'Transmitting payload to cluster...'
                      : 'Tactile depressed glass feedback'}
                </span>
                <span className="text-zinc-500 text-[9px]">Zero Layout Shift (CLS: 0.00)</span>
              </div>
            </div>

            {/* Interactive Button 3: Matrix State Machine */}
            <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900/50 flex flex-col items-center justify-center text-center space-y-4">
              <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-bold">
                <Activity className="w-3.5 h-3.5" />
                <span>// MATRIX STATE MACHINE</span>
              </div>

              {(() => {
                const currentStage = telemetryStages[telemetryStage];
                const IconComponent = currentStage.icon;
                return (
                  <>
                    <motion.button
                      id="demo-matrix-pulse-btn"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleTelemetryClick}
                      className={`relative px-6 py-3.5 rounded-xl bg-zinc-900 font-bold text-xs shadow-xl cursor-pointer flex items-center gap-2 select-none border transition-all duration-300 ${currentStage.border} ${currentStage.color}`}
                    >
                      <IconComponent className={`w-4 h-4 ${telemetryStage > 0 ? 'animate-pulse' : ''}`} />
                      <span>{currentStage.label}</span>
                    </motion.button>

                    <div className="w-full max-w-[200px] flex flex-col items-center gap-1.5">
                      {/* Mini progress bar */}
                      <div className="w-full h-1.5 rounded-full bg-zinc-800 overflow-hidden border border-zinc-700">
                        <motion.div
                          className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400"
                          animate={{ width: `${currentStage.progress}%` }}
                          transition={{ type: 'spring', stiffness: 200, damping: 25 }}
                        />
                      </div>
                      <span className="text-[10px] text-zinc-400 font-bold">
                        {currentStage.status}
                      </span>
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        </motion.div>
      )}

      {/* Tab 3: Wireframe to Production Comparison */}
      {activeTab === 'comparison' && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className={`p-6 sm:p-8 rounded-2xl border font-mono ${
            isDarkMode ? 'bg-zinc-950/90 border-zinc-800 text-zinc-100 shadow-2xl' : 'bg-white border-zinc-300 text-zinc-900 shadow-xl'
          }`}
        >
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-zinc-800">
            <div>
              <span className="text-xs text-indigo-400 font-bold">[INTERACTIVE // COMPARISON]</span>
              <h3 className="text-xl font-bold">Figma Wireframe Blueprint vs. Production Code</h3>
            </div>
            <span className="text-xs text-zinc-500">DRAG SLIDER TO REVEAL</span>
          </div>

          {/* Comparison Stage with Slider */}
          <div className="relative rounded-2xl border border-zinc-800 overflow-hidden h-72 sm:h-96 bg-zinc-900">
            {/* Background Layer: Production High-Fidelity */}
            <div className="absolute inset-0 p-8 flex flex-col justify-between bg-gradient-to-br from-zinc-950 via-zinc-900 to-indigo-950/40 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-emerald-400" />
                  <span className="text-xs font-bold text-indigo-400">TP x STUDIO PROD RELEASE</span>
                </div>
                <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                  100/100 LIGHTHOUSE
                </span>
              </div>

              <div className="space-y-2 max-w-md">
                <h4 className="text-2xl font-bold text-white">Production High-Fidelity UI</h4>
                <p className="text-xs text-zinc-300">
                  Full Next.js 15 server component hydration, glowing cyber gradients, responsive grids, and instant interaction.
                </p>
                <div className="pt-2 flex gap-2">
                  <button className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold shadow-md shadow-indigo-600/30">
                    Live Action
                  </button>
                  <button className="px-4 py-2 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-bold">
                    Telemetry
                  </button>
                </div>
              </div>

              <span className="text-[10px] text-zinc-500">LAYER: PRODUCTION CODE (CSS VARIABLES + TAILWIND)</span>
            </div>

            {/* Top Layer: Wireframe Blueprint (Clipped by Slider) */}
            <div
              className="absolute inset-0 p-8 flex flex-col justify-between bg-zinc-950 border-r-2 border-indigo-500 text-zinc-400 pointer-events-none"
              style={{
                clipPath: `polygon(0 0, ${wireframeSliderPos}% 0, ${wireframeSliderPos}% 100%, 0 100%)`,
              }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full border border-dashed border-zinc-500" />
                  <span className="text-xs font-bold text-zinc-400">FIGMA WIREFRAME SPEC</span>
                </div>
                <span className="text-xs px-2 py-0.5 rounded border border-dashed border-zinc-600 text-zinc-400">
                  LOW-FI BLUEPRINT
                </span>
              </div>

              <div className="space-y-2 max-w-md">
                <div className="h-8 w-48 bg-zinc-800/80 rounded border border-dashed border-zinc-600" />
                <div className="h-12 w-72 bg-zinc-800/60 rounded border border-dashed border-zinc-700" />
                <div className="pt-2 flex gap-2">
                  <div className="h-8 w-24 bg-zinc-800 rounded border border-zinc-600" />
                  <div className="h-8 w-24 bg-zinc-800 rounded border border-zinc-600" />
                </div>
              </div>

              <span className="text-[10px] text-zinc-600">LAYER: FIGMA LOW-FIDELITY SCHEMATIC</span>
            </div>

            {/* Slider Drag Handle */}
            <input
              id="wireframe-compare-slider"
              type="range"
              min="0"
              max="100"
              value={wireframeSliderPos}
              onChange={(e) => setWireframeSliderPos(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
            />
          </div>
        </motion.div>
      )}
    </section>
  );
}
