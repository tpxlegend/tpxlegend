import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ExternalLink,
  Monitor,
  Tablet,
  Smartphone,
  RotateCw,
  Copy,
  Check,
  Maximize2,
  Minimize2,
  Sparkles,
  ShieldCheck,
  Zap,
  Globe,
  ArrowUpRight,
  Layers,
  Code2,
  Activity,
  Compass,
} from 'lucide-react';
import { SAMPLE_PREVIEWS_DATA } from '../data/portfolioData';
import { SamplePreviewItem } from '../types';
import { playClickSound, playPopSound, playSuccessSound } from '../utils/audio';
import { KineticHeading } from './TextAnimations';

interface SamplePreviewSectionProps {
  isDarkMode: boolean;
}

type ViewportMode = 'desktop' | 'tablet' | 'mobile';

export default function SamplePreviewSection({ isDarkMode }: SamplePreviewSectionProps) {
  const [selectedPreviewId, setSelectedPreviewId] = useState<string>(SAMPLE_PREVIEWS_DATA[0].id);
  const [viewportMode, setViewportMode] = useState<ViewportMode>('desktop');
  const [isLoadingIframe, setIsLoadingIframe] = useState<boolean>(true);
  const [iframeKey, setIframeKey] = useState<number>(0);
  const [copiedUrl, setCopiedUrl] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const activePreview: SamplePreviewItem =
    SAMPLE_PREVIEWS_DATA.find((p) => p.id === selectedPreviewId) || SAMPLE_PREVIEWS_DATA[0];

  const handleSelectPreview = (item: SamplePreviewItem) => {
    if (item.id === selectedPreviewId) return;
    playClickSound();
    setIsLoadingIframe(true);
    setSelectedPreviewId(item.id);
    setIframeKey((prev) => prev + 1);
  };

  const handleReloadIframe = () => {
    playPopSound();
    setIsLoadingIframe(true);
    setIframeKey((prev) => prev + 1);
  };

  const handleCopyUrl = (url: string) => {
    playSuccessSound();
    navigator.clipboard.writeText(url);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  const getViewportWidth = () => {
    switch (viewportMode) {
      case 'mobile':
        return 'max-w-[390px]';
      case 'tablet':
        return 'max-w-[768px]';
      case 'desktop':
      default:
        return 'w-full';
    }
  };

  return (
    <section
      id="sample-preview"
      className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative select-none"
    >
      {/* Subtle Background Glow */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none -z-10" />

      {/* Kinetic Heading */}
      <KineticHeading
        badgeCode="02.5"
        badgeLabel="LIVE PRODUCTION DEPLOYMENTS & INTERACTIVE SHOWCASE"
        title="Sample Preview"
        subtitle="Explore live interactive website previews, client prototypes, and digital systems engineered by TP x STUDIO. Test responsive viewports or launch direct builds."
        badgeColor="indigo"
        isDarkMode={isDarkMode}
      />

      {/* Preview Switcher Bar */}
      <div className="flex items-center justify-center mb-10 w-full">
        <div
          className={`flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 p-2 sm:p-3 rounded-2xl sm:rounded-3xl border max-w-6xl shadow-sm ${
            isDarkMode
              ? 'bg-zinc-950/90 border-zinc-800/90 backdrop-blur-md'
              : 'bg-zinc-100 border-zinc-200 shadow-inner'
          }`}
        >
          {SAMPLE_PREVIEWS_DATA.map((preview, idx) => {
            const isActive = preview.id === selectedPreviewId;
            return (
              <button
                key={preview.id}
                id={`sample-preview-tab-${preview.id}`}
                onClick={() => handleSelectPreview(preview)}
                className={`px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl font-mono text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center gap-2 shrink-0 ${
                  isActive
                    ? isDarkMode
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30 scale-[1.02]'
                      : 'bg-white text-indigo-700 shadow-md border border-zinc-200/90 font-bold scale-[1.02]'
                    : isDarkMode
                      ? 'text-zinc-300 hover:text-white hover:bg-zinc-900/80'
                      : 'text-zinc-700 hover:text-zinc-950 hover:bg-zinc-200/70'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    isActive ? 'bg-cyan-300 animate-pulse' : 'bg-zinc-500'
                  }`}
                />
                <span className="font-sans font-medium sm:font-semibold">
                  {preview.title.replace(' (V', ' V').replace(')', '')}
                </span>
                <span
                  className={`text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded-md font-mono shrink-0 ${
                    isActive
                      ? isDarkMode
                        ? 'bg-indigo-700 text-indigo-100'
                        : 'bg-indigo-50 text-indigo-700'
                      : isDarkMode
                        ? 'bg-zinc-800/80 text-zinc-400'
                        : 'bg-zinc-200/80 text-zinc-600'
                  }`}
                >
                  {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Interactive Studio Viewport Container */}
      <div
        className={`rounded-2xl border transition-all duration-300 overflow-hidden shadow-2xl ${
          isDarkMode
            ? 'bg-zinc-950/90 border-zinc-800 shadow-black/80'
            : 'bg-white border-zinc-200 shadow-zinc-300/60'
        } ${isFullscreen ? 'fixed inset-4 z-50 rounded-2xl flex flex-col' : ''}`}
      >
        {/* Browser Frame Window Header */}
        <div
          className={`px-3 sm:px-4 py-2.5 sm:py-3 border-b flex flex-wrap items-center justify-between gap-3 ${
            isDarkMode ? 'bg-zinc-900/90 border-zinc-800' : 'bg-zinc-100/90 border-zinc-200'
          }`}
        >
          {/* macOS Style Window Dots & Active Status */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block border border-rose-600/40" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block border border-amber-600/40" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block border border-emerald-600/40" />
            </div>

            <div className="hidden sm:flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>LIVE EDGE HOSTING</span>
            </div>
          </div>

          {/* Secure URL Address Bar */}
          <div
            className={`flex-1 max-w-xl mx-auto flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg border text-xs font-mono transition-colors ${
              isDarkMode
                ? 'bg-zinc-950/90 border-zinc-800 text-zinc-300'
                : 'bg-white border-zinc-300 text-zinc-700'
            }`}
          >
            <div className="flex items-center gap-2 overflow-hidden truncate">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="text-emerald-400/80 shrink-0">https://</span>
              <span className="truncate font-semibold text-indigo-400">
                {activePreview.url.replace('https://', '')}
              </span>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {/* Copy URL Button */}
              <button
                id="copy-preview-url-btn"
                onClick={() => handleCopyUrl(activePreview.url)}
                title="Copy Live Preview URL"
                className={`p-1 rounded transition-colors ${
                  isDarkMode
                    ? 'hover:bg-zinc-800 text-zinc-400 hover:text-white'
                    : 'hover:bg-zinc-100 text-zinc-600 hover:text-zinc-900'
                }`}
              >
                {copiedUrl ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>

              {/* Reload Button */}
              <button
                id="reload-preview-iframe-btn"
                onClick={handleReloadIframe}
                title="Reload Preview Frame"
                className={`p-1 rounded transition-colors ${
                  isDarkMode
                    ? 'hover:bg-zinc-800 text-zinc-400 hover:text-white'
                    : 'hover:bg-zinc-100 text-zinc-600 hover:text-zinc-900'
                }`}
              >
                <RotateCw className={`w-3.5 h-3.5 ${isLoadingIframe ? 'animate-spin' : ''}`} />
              </button>

              {/* Open in New Tab Button */}
              <a
                id="open-preview-external-link"
                href={activePreview.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playClickSound()}
                title="Open in Full Browser Tab"
                className={`p-1 rounded transition-colors ${
                  isDarkMode
                    ? 'hover:bg-zinc-800 text-zinc-400 hover:text-cyan-400'
                    : 'hover:bg-zinc-100 text-zinc-600 hover:text-indigo-600'
                }`}
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Viewport Resizer Controls & Fullscreen Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Viewport switchers */}
            <div
              className={`flex items-center p-0.5 rounded-lg border ${
                isDarkMode ? 'bg-zinc-950 border-zinc-800' : 'bg-zinc-200 border-zinc-300'
              }`}
            >
              <button
                id="viewport-desktop-btn"
                onClick={() => {
                  playClickSound();
                  setViewportMode('desktop');
                }}
                title="Desktop View (100%)"
                className={`p-1.5 rounded transition-all ${
                  viewportMode === 'desktop'
                    ? isDarkMode
                      ? 'bg-zinc-800 text-cyan-400 shadow-sm'
                      : 'bg-white text-indigo-600 shadow-sm'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
              </button>

              <button
                id="viewport-tablet-btn"
                onClick={() => {
                  playClickSound();
                  setViewportMode('tablet');
                }}
                title="Tablet View (768px)"
                className={`p-1.5 rounded transition-all ${
                  viewportMode === 'tablet'
                    ? isDarkMode
                      ? 'bg-zinc-800 text-cyan-400 shadow-sm'
                      : 'bg-white text-indigo-600 shadow-sm'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <Tablet className="w-3.5 h-3.5" />
              </button>

              <button
                id="viewport-mobile-btn"
                onClick={() => {
                  playClickSound();
                  setViewportMode('mobile');
                }}
                title="Mobile View (390px)"
                className={`p-1.5 rounded transition-all ${
                  viewportMode === 'mobile'
                    ? isDarkMode
                      ? 'bg-zinc-800 text-cyan-400 shadow-sm'
                      : 'bg-white text-indigo-600 shadow-sm'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Fullscreen Modal Toggle */}
            <button
              id="preview-fullscreen-toggle-btn"
              onClick={() => {
                playClickSound();
                setIsFullscreen((prev) => !prev);
              }}
              title={isFullscreen ? 'Exit Fullscreen' : 'Expand Viewport'}
              className={`p-1.5 rounded-lg border transition-colors ${
                isDarkMode
                  ? 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
                  : 'bg-zinc-200 border-zinc-300 text-zinc-700 hover:text-zinc-950'
              }`}
            >
              {isFullscreen ? (
                <Minimize2 className="w-3.5 h-3.5" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Live Iframe Viewport Display Area */}
        <div
          className={`relative w-full flex items-center justify-center p-2 sm:p-4 overflow-hidden transition-colors ${
            isDarkMode ? 'bg-[#09090b]' : 'bg-zinc-100'
          } ${isFullscreen ? 'flex-1 min-h-0' : 'min-h-[500px] sm:min-h-[640px]'}`}
        >
          {/* Viewport Frame with Responsive Constraints */}
          <div
            className={`relative transition-all duration-300 h-full flex flex-col items-center justify-center ${getViewportWidth()} ${
              viewportMode !== 'desktop'
                ? isDarkMode
                  ? 'rounded-2xl border-4 border-zinc-800 shadow-2xl bg-zinc-950 overflow-hidden'
                  : 'rounded-2xl border-4 border-zinc-300 shadow-xl bg-white overflow-hidden'
                : 'rounded-xl overflow-hidden'
            }`}
            style={{ minHeight: isFullscreen ? '100%' : '560px', height: isFullscreen ? '100%' : '560px' }}
          >
            {/* Loading Overlay */}
            {isLoadingIframe && (
              <div
                className={`absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 backdrop-blur-sm transition-opacity duration-300 ${
                  isDarkMode ? 'bg-zinc-950/80 text-white' : 'bg-white/80 text-zinc-900'
                }`}
              >
                <div className="relative">
                  <div className="w-10 h-10 rounded-full border-2 border-indigo-500/20 border-t-indigo-500 animate-spin" />
                  <Sparkles className="w-4 h-4 text-cyan-400 absolute inset-0 m-auto animate-pulse" />
                </div>
                <div className="text-xs font-mono tracking-wider flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                  <span>INITIALIZING SECURE PREVIEW STREAM...</span>
                </div>
              </div>
            )}

            {/* Embedded Live Iframe */}
            <iframe
              key={`${activePreview.id}-${iframeKey}`}
              ref={iframeRef}
              src={activePreview.url}
              title={activePreview.title}
              onLoad={() => setIsLoadingIframe(false)}
              className="w-full h-full border-0 bg-transparent"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              loading="lazy"
            />
          </div>
        </div>

        {/* Viewport Bottom Status Bar & Quick Specs */}
        <div
          className={`px-4 sm:px-6 py-3.5 border-t flex flex-wrap items-center justify-between gap-4 ${
            isDarkMode ? 'bg-zinc-950/95 border-zinc-800' : 'bg-white border-zinc-200'
          }`}
        >
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs font-mono">
            <div className="flex items-center gap-1.5 text-indigo-400 font-bold">
              <Code2 className="w-4 h-4" />
              <span>{activePreview.title}</span>
            </div>
            <span className="text-zinc-600 hidden sm:inline">•</span>
            <span className="text-zinc-400">{activePreview.tagline}</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={activePreview.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playSuccessSound()}
              className="px-4 py-1.5 rounded-xl font-mono text-xs font-bold bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white shadow-lg shadow-indigo-500/20 flex items-center gap-2 transition-all duration-200 hover:scale-[1.02] cursor-pointer"
            >
              <span>Launch Live Site</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
