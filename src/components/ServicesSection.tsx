import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Code2,
  Layers,
  Rocket,
  Terminal,
  Zap,
  Cpu,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Clock,
  ExternalLink,
  ChevronRight,
  Sliders,
} from 'lucide-react';
import { SERVICES_DATA } from '../data/portfolioData';
import { StudioService } from '../types';
import { playClickSound, playPopSound, playSuccessSound } from '../utils/audio';
import { KineticHeading, ScrambleText } from './TextAnimations';

interface ServicesSectionProps {
  isDarkMode: boolean;
  onSelectService?: (serviceTitle: string) => void;
}

export default function ServicesSection({ isDarkMode, onSelectService }: ServicesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [activeServiceModal, setActiveServiceModal] = useState<StudioService | null>(null);

  const categories = ['ALL', 'Web Development', 'UI/UX Design', 'Idea to Launch', 'Performance', 'Cloud & Systems'];

  const filteredServices = selectedCategory === 'ALL'
    ? SERVICES_DATA
    : SERVICES_DATA.filter((s) => s.category === selectedCategory);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className="w-5 h-5" />;
      case 'Layers':
        return <Layers className="w-5 h-5" />;
      case 'Rocket':
        return <Rocket className="w-5 h-5" />;
      case 'Terminal':
        return <Terminal className="w-5 h-5" />;
      case 'Zap':
        return <Zap className="w-5 h-5" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5" />;
      default:
        return <Sparkles className="w-5 h-5" />;
    }
  };

  const handleCommissionClick = (service: StudioService) => {
    playSuccessSound();
    if (onSelectService) {
      onSelectService(service.title);
    }
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative select-none">
      {/* Background Subtle Grid Element */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none -z-10" />

      {/* Kinetic Header */}
      <KineticHeading
        badgeCode="01"
        badgeLabel="STUDIO CAPABILITIES & ARCHITECTURE"
        title="Our Services & Creative Engineering"
        subtitle="We build high-performance web applications, bespoke design systems, and end-to-end digital products engineered for velocity, elegance, and scale."
        badgeColor="indigo"
        isDarkMode={isDarkMode}
      />

      {/* Category Navigation Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-8 sm:mb-12">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              id={`service-cat-${cat.toLowerCase().replace(/\s+/g, '-')}-btn`}
              onClick={() => {
                playClickSound();
                setSelectedCategory(cat);
              }}
              className={`px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[10px] sm:text-xs font-mono font-bold transition-all duration-200 cursor-pointer border flex items-center gap-1.5 sm:gap-2 ${
                isActive
                  ? isDarkMode
                    ? 'bg-indigo-600 border-indigo-400 text-white shadow-lg shadow-indigo-500/25 scale-[1.02]'
                    : 'bg-indigo-600 border-indigo-500 text-white shadow-md shadow-indigo-400/30 scale-[1.02]'
                  : isDarkMode
                    ? 'bg-zinc-950/80 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
                    : 'bg-white border-zinc-300 text-zinc-600 hover:text-zinc-900 hover:border-zinc-400'
              }`}
            >
              {isActive && <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-ping" />}
              <span>{cat}</span>
            </button>
          );
        })}
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-16">
        {filteredServices.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className={`group rounded-2xl border p-4 sm:p-6 flex flex-col justify-between relative overflow-hidden transition-all duration-300 hover:scale-[1.01] ${
              isDarkMode
                ? 'bg-zinc-950/90 border-zinc-800/90 hover:border-indigo-500/50 text-zinc-100 shadow-2xl hover:shadow-indigo-500/10'
                : 'bg-white border-zinc-300/90 hover:border-indigo-500/50 text-zinc-900 shadow-lg hover:shadow-xl'
            }`}
          >
            {/* Top Accent Gradient Bar */}
            <div
              className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r"
              style={{
                backgroundImage: `linear-gradient(to right, ${service.accentColor}, transparent)`,
              }}
            />

            <div>
              {/* Card Header */}
              <div className="flex items-center justify-between pb-2.5 sm:pb-3 mb-3 sm:mb-4 border-b border-zinc-800/60">
                <div className="flex items-center gap-2 sm:gap-2.5">
                  <div
                    className="p-2 sm:p-2.5 rounded-xl border flex items-center justify-center"
                    style={{
                      backgroundColor: `${service.accentColor}15`,
                      borderColor: `${service.accentColor}40`,
                      color: service.accentColor,
                    }}
                  >
                    {getServiceIcon(service.icon)}
                  </div>
                  <span className="font-mono text-[10px] sm:text-xs font-bold text-zinc-400">
                    [{service.code} // {service.category.toUpperCase()}]
                  </span>
                </div>

                {service.popular && (
                  <span className="px-2 py-0.5 rounded-md bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 font-mono text-[9px] sm:text-[10px] font-bold">
                    FLAGSHIP
                  </span>
                )}
              </div>

              {/* Title & Tagline */}
              <h3 className={`text-lg sm:text-xl font-bold font-mono tracking-tight mb-1.5 sm:mb-2 ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>
                {service.title}
              </h3>
              <p className="text-[11px] sm:text-xs font-mono text-indigo-400 mb-2 sm:mb-3">
                {service.tagline}
              </p>
              <p className={`text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 ${isDarkMode ? 'text-zinc-300' : 'text-zinc-600'}`}>
                {service.description}
              </p>

              {/* Key Deliverables Bullet Points */}
              <div className="space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                <span className="font-mono text-[10px] sm:text-[11px] font-bold text-zinc-400 block tracking-wider">
                  // CORE DELIVERABLES:
                </span>
                {service.deliverables.slice(0, 3).map((del, dIdx) => (
                  <div key={dIdx} className="flex items-start gap-2 text-[11px] sm:text-xs">
                    <CheckCircle2
                      className="w-3.5 h-3.5 mt-0.5 shrink-0"
                      style={{ color: service.accentColor }}
                    />
                    <span className={isDarkMode ? 'text-zinc-300' : 'text-zinc-700'}>{del}</span>
                  </div>
                ))}
              </div>

              {/* Technologies Chips */}
              <div className="flex flex-wrap gap-1 sm:gap-1.5 mb-4 sm:mb-6">
                {service.technologies.map((tech) => (
                  <span
                    key={tech}
                    className={`px-2 py-0.5 rounded-lg text-[9px] sm:text-[10px] font-mono border ${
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

            {/* Bottom Footer with Price, Turnaround & CTA */}
            <div className="pt-3 sm:pt-4 border-t border-zinc-800/80 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-1 text-[10px] sm:text-[11px] text-zinc-400 font-mono">
                  <Clock className="w-3 h-3 text-zinc-400" />
                  <span>{service.turnaround}</span>
                </div>
                <div className="font-mono font-bold text-sm sm:text-base text-emerald-400">
                  {service.priceStarting}
                  <span className="text-[9px] sm:text-[10px] text-zinc-500 font-normal ml-1">({service.priceUsd})</span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  id={`service-details-${service.id}-btn`}
                  onClick={() => {
                    playPopSound();
                    setActiveServiceModal(service);
                  }}
                  className={`p-1.5 sm:p-2 rounded-xl border text-xs font-mono transition-colors cursor-pointer ${
                    isDarkMode
                      ? 'bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-zinc-300'
                      : 'bg-zinc-100 border-zinc-300 hover:bg-zinc-200 text-zinc-800'
                  }`}
                  title="View full specs"
                >
                  <Sliders className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>

                <button
                  id={`service-commission-${service.id}-btn`}
                  onClick={() => handleCommissionClick(service)}
                  className="px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] sm:text-xs font-mono font-bold flex items-center gap-1 sm:gap-1.5 transition-all shadow-md shadow-indigo-600/30 cursor-pointer"
                >
                  <span>COMMISSION</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Interactive Service Details Modal */}
      <AnimatePresence>
        {activeServiceModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className={`max-w-2xl w-full rounded-2xl border p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto ${
                isDarkMode ? 'bg-zinc-950 border-zinc-800 text-zinc-100' : 'bg-white border-zinc-300 text-zinc-900'
              }`}
            >
              {/* Close Button */}
              <button
                id="close-service-modal-btn"
                onClick={() => setActiveServiceModal(null)}
                className="absolute top-4 right-4 p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white cursor-pointer"
              >
                ✕
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div
                  className="p-3 rounded-xl border flex items-center justify-center"
                  style={{
                    backgroundColor: `${activeServiceModal.accentColor}20`,
                    borderColor: `${activeServiceModal.accentColor}50`,
                    color: activeServiceModal.accentColor,
                  }}
                >
                  {getServiceIcon(activeServiceModal.icon)}
                </div>
                <div>
                  <span className="font-mono text-xs text-indigo-400">
                    [{activeServiceModal.code} // {activeServiceModal.category.toUpperCase()}]
                  </span>
                  <h3 className="text-2xl font-bold font-mono">{activeServiceModal.title}</h3>
                </div>
              </div>

              <p className="text-xs font-mono text-zinc-400 mb-6">{activeServiceModal.tagline}</p>
              <p className={`text-sm leading-relaxed mb-6 ${isDarkMode ? 'text-zinc-300' : 'text-zinc-600'}`}>
                {activeServiceModal.description}
              </p>

              {/* Full Deliverables */}
              <div className="mb-6">
                <h4 className="font-mono text-xs font-bold text-zinc-400 mb-3">// COMPLETE DELIVERABLES PACKAGE:</h4>
                <div className="space-y-2">
                  {activeServiceModal.deliverables.map((item, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl border flex items-start gap-2.5 text-xs ${
                        isDarkMode ? 'bg-zinc-900/60 border-zinc-800 text-zinc-200' : 'bg-zinc-50 border-zinc-200 text-zinc-800'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Strategic Benefits */}
              <div className="mb-6">
                <h4 className="font-mono text-xs font-bold text-zinc-400 mb-3">// CLIENT ROI & PERFORMANCE GUARANTEES:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeServiceModal.benefits.map((benefit, idx) => (
                    <div
                      key={idx}
                      className={`p-2.5 rounded-xl border flex items-center gap-2 text-xs ${
                        isDarkMode ? 'bg-zinc-900/40 border-zinc-800 text-zinc-300' : 'bg-zinc-100 border-zinc-200 text-zinc-700'
                      }`}
                    >
                      <ShieldCheck className="w-4 h-4 text-indigo-400 shrink-0" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="pt-4 border-t border-zinc-800 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-zinc-500 font-mono block">ESTIMATED COMMENCEMENT</span>
                  <span className="text-xl font-bold font-mono text-emerald-400">
                    {activeServiceModal.priceStarting}
                  </span>
                </div>

                <button
                  id="modal-dispatch-commission-btn"
                  onClick={() => {
                    handleCommissionClick(activeServiceModal);
                    setActiveServiceModal(null);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-mono font-bold text-xs flex items-center gap-2 shadow-lg shadow-indigo-600/30 cursor-pointer"
                >
                  <span>START PROJECT WITH TP x STUDIO</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
