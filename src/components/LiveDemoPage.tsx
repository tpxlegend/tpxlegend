import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  Monitor,
  Tablet,
  Smartphone,
  RotateCw,
  Sliders,
  Gamepad2,
  Sparkles,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';
import { LIVE_DEMOS, LiveDemoItem } from '../data/portfolioData';
import { OrangeUnderline } from './Illustrations';
import MagneticButton from './MagneticButton';

interface LiveDemoPageProps {
  initialDemoId?: string;
  onBackToPortfolio: () => void;
  onOpenContact: () => void;
}

type ViewportDevice = 'desktop' | 'tablet' | 'mobile';
type DemoTabMode = 'live-viewport' | 'interactive-sandbox';

export default function LiveDemoPage({
  initialDemoId,
  onBackToPortfolio,
  onOpenContact,
}: LiveDemoPageProps) {
  const [selectedDemo, setSelectedDemo] = useState<LiveDemoItem>(() => {
    if (initialDemoId) {
      const found = LIVE_DEMOS.find((d) => d.id === initialDemoId);
      if (found) return found;
    }
    return LIVE_DEMOS[0];
  });

  const [device, setDevice] = useState<ViewportDevice>('desktop');
  const [iframeKey, setIframeKey] = useState(0);
  const [isIframeLoading, setIsIframeLoading] = useState(true);
  const [tabMode, setTabMode] = useState<DemoTabMode>('live-viewport');

  // Interactive Photo Studio Sandbox State (Pixel Craft Live Demo)
  const [brightness, setBrightness] = useState(105);
  const [contrast, setContrast] = useState(108);
  const [saturation, setSaturation] = useState(115);
  const [hueRotate, setHueRotate] = useState(0);
  const [activePreset, setActivePreset] = useState('Warm Editorial');

  // Interactive Penfight Arena Mini-Sandbox State (Penzy Live Demo)
  const [playerPenX, setPlayerPenX] = useState(26);
  const [opponentPenX, setOpponentPenX] = useState(74);
  const [flickPower, setFlickPower] = useState(65);
  const [arenaStatus, setArenaStatus] = useState('Ready — Adjust power and flick your pen!');
  const [playerScore, setPlayerScore] = useState(0);

  const handleSelectDemo = (demo: LiveDemoItem) => {
    if (demo.id === selectedDemo.id) return;
    setIsIframeLoading(true);
    setSelectedDemo(demo);
    setIframeKey((prev) => prev + 1);
  };

  const handleReloadIframe = () => {
    setIsIframeLoading(true);
    setIframeKey((prev) => prev + 1);
  };

  const applyPhotoPreset = (name: string, b: number, c: number, s: number, h: number) => {
    setActivePreset(name);
    setBrightness(b);
    setContrast(c);
    setSaturation(s);
    setHueRotate(h);
  };

  const handleFlickPen = () => {
    const pushDistance = Math.round((flickPower / 100) * 34);
    const nextPlayerX = Math.min(68, playerPenX + pushDistance);
    const hitOpponent = nextPlayerX >= opponentPenX - 10;

    if (hitOpponent) {
      const nextOpponentX = opponentPenX + Math.round((flickPower / 100) * 28);
      setPlayerPenX(Math.min(64, opponentPenX - 6));
      if (nextOpponentX >= 92) {
        setOpponentPenX(95);
        setPlayerScore((s) => s + 1);
        setArenaStatus('Knockout! Opponent pen pushed off the desk! (+1 Point)');
      } else {
        setOpponentPenX(nextOpponentX);
        setArenaStatus('Direct impact! One more flick to knock them off the edge.');
      }
    } else {
      setPlayerPenX(nextPlayerX);
      setArenaStatus('Moved closer! Flick again to strike the opponent pen.');
    }
  };

  const handleResetArena = () => {
    setPlayerPenX(24);
    setOpponentPenX(74);
    setArenaStatus('Arena reset — Ready for next round!');
  };

  const viewportWidthClass =
    device === 'desktop'
      ? 'w-full'
      : device === 'tablet'
        ? 'w-full max-w-[768px]'
        : 'w-full max-w-[390px]';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen bg-white text-[#141414]"
    >
      {/* Top Hero Strip of Live Demonstration Page */}
      <section className="bg-[#FAF6F3] border-b border-zinc-200/70 py-10 sm:py-12">
        <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <button
              type="button"
              onClick={onBackToPortfolio}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#3F3F46] hover:text-[#F26722] transition-colors cursor-pointer group"
            >
              <ArrowLeft className="w-4 h-4 text-[#F26722] transition-transform duration-150 group-hover:-translate-x-0.5" />
              <span>Back to Portfolio</span>
            </button>

            {/* Mode Switcher Tabs */}
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-white border border-zinc-200/80 shadow-2xs">
              <button
                type="button"
                onClick={() => setTabMode('live-viewport')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  tabMode === 'live-viewport'
                    ? 'bg-[#141414] text-white'
                    : 'text-[#52525B] hover:text-[#141414]'
                }`}
              >
                Live App Viewport
              </button>
              <button
                type="button"
                onClick={() => setTabMode('interactive-sandbox')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  tabMode === 'interactive-sandbox'
                    ? 'bg-[#F26722] text-white'
                    : 'text-[#52525B] hover:text-[#141414]'
                }`}
              >
                Interactive Sandbox Lab
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8 space-y-2">
              <div className="inline-block">
                <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141414]">
                  Live <span className="text-[#F26722]">Demonstration</span>
                </h1>
                <OrangeUnderline className="w-16 h-2.5 mt-1" />
              </div>
              <p className="text-sm sm:text-[15px] text-[#52525B] max-w-2xl leading-relaxed">
                Test live deployed web applications in real time across desktop, tablet, and mobile viewports—or
                experiment with interactive creative &amp; physics engines right in your browser.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <a
                href={selectedDemo.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-lg bg-[#F26722] hover:bg-[#DC5816] text-white text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors shadow-xs whitespace-nowrap"
              >
                <span>Open {selectedDemo.title} in New Tab</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Horizontal Project Selector Strip */}
          <div className="mt-8 flex items-center gap-2.5 overflow-x-auto pb-1">
            {LIVE_DEMOS.map((demo) => {
              const isSelected = demo.id === selectedDemo.id;
              return (
                <button
                  key={demo.id}
                  type="button"
                  onClick={() => handleSelectDemo(demo)}
                  className={`px-4 py-2.5 rounded-xl text-left transition-all duration-150 cursor-pointer shrink-0 border ${
                    isSelected
                      ? 'bg-white border-[#F26722] shadow-xs -translate-y-0.5'
                      : 'bg-white/60 border-zinc-200/80 hover:bg-white hover:border-zinc-300'
                  }`}
                >
                  <div className="text-xs font-bold text-[#141414] whitespace-nowrap">{demo.title}</div>
                  <div className="text-[11px] text-[#71717A] whitespace-nowrap mt-0.5">
                    {demo.category} · {demo.year}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-10 sm:py-14">
        <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
          <AnimatePresence mode="wait">
            {tabMode === 'live-viewport' ? (
              <motion.div
                key="viewport-mode"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-8"
              >
                {/* Browser Frame Header Controls */}
                <div className="rounded-2xl border border-zinc-200 bg-[#FAF6F3] p-3 sm:p-4 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-3 border-b border-zinc-200/80">
                    {/* Traffic lights + URL bar */}
                    <div className="flex items-center gap-3 flex-1 min-w-[220px]">
                      <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#F26722]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-zinc-300" />
                        <span className="w-2.5 h-2.5 rounded-full bg-zinc-300" />
                      </div>

                      <div className="flex-1 max-w-md px-3 py-1.5 rounded-lg bg-white border border-zinc-200/90 text-xs text-[#52525B] truncate flex items-center justify-between gap-2">
                        <span className="truncate">{selectedDemo.liveUrl}</span>
                        <button
                          type="button"
                          onClick={handleReloadIframe}
                          title="Reload live preview"
                          className="text-zinc-400 hover:text-[#141414] transition-colors cursor-pointer shrink-0"
                        >
                          <RotateCw className={`w-3.5 h-3.5 ${isIframeLoading ? 'animate-spin text-[#F26722]' : ''}`} />
                        </button>
                      </div>
                    </div>

                    {/* Responsive Device Switcher */}
                    <div className="flex items-center gap-1.5 bg-white p-1 rounded-lg border border-zinc-200/80">
                      <button
                        type="button"
                        onClick={() => setDevice('desktop')}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                          device === 'desktop'
                            ? 'bg-[#141414] text-white'
                            : 'text-[#52525B] hover:text-[#141414]'
                        }`}
                      >
                        <Monitor className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Desktop</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setDevice('tablet')}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                          device === 'tablet'
                            ? 'bg-[#141414] text-white'
                            : 'text-[#52525B] hover:text-[#141414]'
                        }`}
                      >
                        <Tablet className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Tablet</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setDevice('mobile')}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                          device === 'mobile'
                            ? 'bg-[#141414] text-white'
                            : 'text-[#52525B] hover:text-[#141414]'
                        }`}
                      >
                        <Smartphone className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Mobile</span>
                      </button>
                    </div>
                  </div>

                  {/* Live Iframe Canvas Container */}
                  <div className="w-full flex justify-center bg-zinc-100/80 rounded-xl p-2 sm:p-4 overflow-hidden">
                    <div
                      className={`${viewportWidthClass} h-[540px] sm:h-[620px] bg-white rounded-xl border border-zinc-200/90 shadow-md overflow-hidden relative transition-all duration-300`}
                    >
                      {isIframeLoading && (
                        <div className="absolute inset-0 z-10 bg-[#FAF6F3] flex flex-col items-center justify-center gap-3 p-6 text-center">
                          <div className="w-8 h-8 rounded-full border-2 border-[#F26722]/30 border-t-[#F26722] animate-spin" />
                          <div className="space-y-1">
                            <p className="text-sm font-bold text-[#141414]">
                              Loading {selectedDemo.title} Live Environment...
                            </p>
                            <p className="text-xs text-[#71717A]">{selectedDemo.liveUrl}</p>
                          </div>
                        </div>
                      )}

                      <iframe
                        key={`${selectedDemo.id}-${iframeKey}`}
                        src={selectedDemo.liveUrl}
                        title={`${selectedDemo.title} Live Demonstration`}
                        onLoad={() => setIsIframeLoading(false)}
                        className="w-full h-full border-0"
                        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                      />
                    </div>
                  </div>
                </div>

                {/* Below-Viewport Technical Breakdown of Selected Live App */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#FAF6F3] rounded-2xl p-6 sm:p-8 border border-zinc-200/60">
                  <div className="lg:col-span-7 space-y-3">
                    <div className="text-xs font-semibold text-[#F26722]">
                      {selectedDemo.category} · Deployed {selectedDemo.year}
                    </div>
                    <h2 className="font-display text-2xl font-bold text-[#141414]">
                      {selectedDemo.title} — {selectedDemo.tagline}
                    </h2>
                    <p className="text-sm leading-relaxed text-[#52525B]">{selectedDemo.description}</p>
                    <div className="pt-2 flex flex-wrap items-center gap-2 text-xs font-medium text-[#71717A]">
                      {selectedDemo.stack.map((tech, idx) => (
                        <React.Fragment key={tech}>
                          {idx > 0 && <span aria-hidden="true">·</span>}
                          <span>{tech}</span>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-5 space-y-3 bg-white rounded-xl p-5 border border-zinc-200/70">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#141414]">
                      Live Architecture Highlights
                    </h3>
                    <ul className="space-y-2">
                      {selectedDemo.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-[#3F3F46]">
                          <CheckCircle2 className="w-4 h-4 text-[#F26722] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="sandbox-mode"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8"
              >
                {/* Sandbox 1: Pixel Craft Photo Filter & Color Grading Engine */}
                <div className="rounded-2xl border border-zinc-200 bg-white p-6 space-y-5 shadow-xs">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-lg bg-[#FAF6F3] flex items-center justify-center text-[#F26722]">
                        <Sliders className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-display text-base font-bold text-[#141414]">
                          Pixel Craft Color Grading Demo
                        </h3>
                        <p className="text-xs text-[#71717A]">Real-time CSS/Canvas filter pipeline</p>
                      </div>
                    </div>
                    <span className="text-xs font-medium text-[#F26722]">{activePreset}</span>
                  </div>

                  {/* Interactive Vector Canvas Preview */}
                  <div
                    className="rounded-xl bg-[#FBF5F0] p-6 h-52 flex items-center justify-center overflow-hidden border border-zinc-200/60 transition-all duration-150"
                    style={{
                      filter: `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%) hue-rotate(${hueRotate}deg)`,
                    }}
                  >
                    <svg viewBox="0 0 360 170" className="w-full h-full">
                      <rect x="10" y="10" width="340" height="150" rx="12" fill="#141414" />
                      <circle cx="95" cy="68" r="28" fill="#F26722" />
                      <path d="M18 148L95 88L165 132L235 66L342 148H18Z" fill="#27272A" />
                      <path d="M140 148L225 78L295 122L342 94V148H140Z" fill="#F26722" opacity="0.82" />
                      <circle cx="275" cy="48" r="10" fill="#FFFFFF" opacity="0.9" />
                    </svg>
                  </div>

                  {/* Preset Quick Buttons */}
                  <div className="flex flex-wrap items-center gap-2">
                    {[
                      { name: 'Warm Editorial', b: 105, c: 108, s: 115, h: 0 },
                      { name: 'High Contrast', b: 100, c: 138, s: 120, h: 0 },
                      { name: 'Cyber Sunset', b: 108, c: 115, s: 145, h: 315 },
                      { name: 'Noir Monochrome', b: 105, c: 125, s: 0, h: 0 },
                    ].map((preset) => (
                      <button
                        key={preset.name}
                        type="button"
                        onClick={() => applyPhotoPreset(preset.name, preset.b, preset.c, preset.s, preset.h)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer border ${
                          activePreset === preset.name
                            ? 'bg-[#141414] text-white border-[#141414]'
                            : 'bg-[#FAF6F3] text-[#3F3F46] border-transparent hover:border-zinc-300'
                        }`}
                      >
                        {preset.name}
                      </button>
                    ))}
                  </div>

                  {/* Sliders */}
                  <div className="grid grid-cols-2 gap-4 pt-1">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-medium text-[#52525B]">Brightness</span>
                        <span className="font-semibold text-[#141414] tabular-nums">{brightness}%</span>
                      </div>
                      <input
                        type="range"
                        min={60}
                        max={150}
                        value={brightness}
                        onChange={(e) => {
                          setActivePreset('Custom');
                          setBrightness(Number(e.target.value));
                        }}
                        className="w-full accent-[#F26722] cursor-pointer"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-medium text-[#52525B]">Contrast</span>
                        <span className="font-semibold text-[#141414] tabular-nums">{contrast}%</span>
                      </div>
                      <input
                        type="range"
                        min={60}
                        max={160}
                        value={contrast}
                        onChange={(e) => {
                          setActivePreset('Custom');
                          setContrast(Number(e.target.value));
                        }}
                        className="w-full accent-[#F26722] cursor-pointer"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-medium text-[#52525B]">Saturation</span>
                        <span className="font-semibold text-[#141414] tabular-nums">{saturation}%</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={200}
                        value={saturation}
                        onChange={(e) => {
                          setActivePreset('Custom');
                          setSaturation(Number(e.target.value));
                        }}
                        className="w-full accent-[#F26722] cursor-pointer"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-medium text-[#52525B]">Hue Shift</span>
                        <span className="font-semibold text-[#141414] tabular-nums">{hueRotate}°</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={360}
                        value={hueRotate}
                        onChange={(e) => {
                          setActivePreset('Custom');
                          setHueRotate(Number(e.target.value));
                        }}
                        className="w-full accent-[#F26722] cursor-pointer"
                      />
                    </div>
                  </div>
                </div>

                {/* Sandbox 2: Penzy Interactive Penfight Arena Mini-Game */}
                <div className="rounded-2xl border border-zinc-200 bg-white p-6 space-y-5 shadow-xs flex flex-col justify-between">
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-lg bg-[#FAF6F3] flex items-center justify-center text-[#F26722]">
                          <Gamepad2 className="w-4 h-4" />
                        </div>
                        <div>
                          <h3 className="font-display text-base font-bold text-[#141414]">
                            Penzy Penfight Physics Sandbox
                          </h3>
                          <p className="text-xs text-[#71717A]">Interactive impulse &amp; collision demo</p>
                        </div>
                      </div>
                      <div className="text-xs font-bold text-[#141414] tabular-nums">
                        Score: <span className="text-[#F26722]">{playerScore}</span>
                      </div>
                    </div>

                    {/* Desk Arena */}
                    <div className="rounded-xl bg-[#FBF5F0] border border-zinc-200/80 h-52 relative overflow-hidden flex items-center px-6">
                      {/* Desk Boundary Lines */}
                      <div className="absolute inset-y-4 left-4 right-4 border-2 border-dashed border-[#F26722]/30 rounded-lg pointer-events-none" />

                      {/* Player Pen (Orange) */}
                      <motion.div
                        animate={{ left: `${playerPenX}%` }}
                        transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-24 h-4 rounded-full bg-[#F26722] border-2 border-[#141414] shadow-sm flex items-center justify-end pr-1.5"
                      >
                        <span className="w-2 h-2 rounded-full bg-white" />
                      </motion.div>

                      {/* Opponent Pen (Dark) */}
                      <motion.div
                        animate={{
                          left: `${opponentPenX}%`,
                          opacity: opponentPenX >= 94 ? 0.25 : 1,
                          rotate: opponentPenX >= 94 ? 42 : 0,
                        }}
                        transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-24 h-4 rounded-full bg-[#141414] border-2 border-[#141414] shadow-sm flex items-center justify-start pl-1.5"
                      >
                        <span className="w-2 h-2 rounded-full bg-[#F26722]" />
                      </motion.div>
                    </div>

                    <p className="text-xs font-medium text-[#52525B] bg-[#FAF6F3] px-3.5 py-2.5 rounded-lg">
                      {arenaStatus}
                    </p>
                  </div>

                  {/* Controls */}
                  <div className="space-y-4 pt-2">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-medium text-[#52525B]">Flick Impulse Power</span>
                        <span className="font-semibold text-[#141414] tabular-nums">{flickPower}%</span>
                      </div>
                      <input
                        type="range"
                        min={25}
                        max={100}
                        value={flickPower}
                        onChange={(e) => setFlickPower(Number(e.target.value))}
                        className="w-full accent-[#F26722] cursor-pointer"
                      />
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={handleFlickPen}
                        disabled={opponentPenX >= 94}
                        className="flex-1 py-2.5 px-4 rounded-lg bg-[#F26722] hover:bg-[#DC5816] disabled:opacity-45 text-white text-xs font-semibold transition-colors cursor-pointer"
                      >
                        Flick Orange Pen
                      </button>
                      <button
                        type="button"
                        onClick={handleResetArena}
                        className="py-2.5 px-3.5 rounded-lg border border-zinc-200 hover:bg-zinc-50 text-[#141414] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reset</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom Callout Strip */}
          <div className="mt-12 rounded-2xl bg-[#FAF6F3] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border border-zinc-200/70">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F26722]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Custom Web &amp; Media Engineering</span>
              </div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#141414]">
                Want a custom interactive web app or live prototype built for your brand?
              </h3>
            </div>

            <MagneticButton
              onClick={onOpenContact}
              className="px-5 py-2.5 rounded-lg bg-[#141414] hover:bg-[#27272A] text-white text-xs sm:text-sm font-medium whitespace-nowrap cursor-pointer"
            >
              Start a Project
            </MagneticButton>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
