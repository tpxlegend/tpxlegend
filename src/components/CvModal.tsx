import React, { useEffect } from 'react';
import { X, Download, Mail, Phone, MapPin, Github, Globe, ArrowUpRight } from 'lucide-react';
import { CONTACT_INFO, CV_DATA } from '../data/portfolioData';
import { downloadTayanPatraResumePDF } from '../utils/generateResumePdf';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CvModal({ isOpen, onClose }: CvModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Developer Curriculum Vitae"
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-white dark:bg-[#141417] rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/95 dark:bg-[#141417]/95 backdrop-blur-xs border-b border-zinc-100 dark:border-zinc-800">
          <div>
            <h3 className="font-display text-lg font-bold text-[#141414] dark:text-[#F4F4F5]">
              Tayan Patra — DEV CV
            </h3>
            <p className="text-xs text-[#52525B] dark:text-zinc-400">
              {CONTACT_INFO.title} · {CONTACT_INFO.studioName}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={downloadTayanPatraResumePDF}
              className="px-4 py-2 rounded-lg bg-[#F26722] hover:bg-[#DC5816] text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-zinc-500 dark:text-zinc-400 hover:text-[#141414] dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
              aria-label="Close CV preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* CV Body */}
        <div className="p-6 sm:p-8 space-y-7">
          {/* Hero Header Card */}
          <div className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 border-t-[3px] border-t-[#F26722] bg-[#FAF6F3]/60 dark:bg-[#1A1A20] p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <div className="text-[10px] font-bold tracking-[0.16em] text-[#F26722] uppercase">
                  {CV_DATA.eyebrow}
                </div>
                <div>
                  <p className="text-sm font-medium text-[#52525B] dark:text-zinc-400">Hi, I&apos;m</p>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#141414] dark:text-[#F4F4F5] tracking-tight">
                    {CONTACT_INFO.firstName} <span className="text-[#F26722]">{CONTACT_INFO.lastName}.</span>
                  </h2>
                </div>
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#52525B] dark:text-zinc-300 max-w-xl">
                  {CV_DATA.heroIntro}
                </p>
              </div>
              <img
                src="/android-chrome-192x192.png"
                alt="TP x STUDIO Logo"
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl object-contain shrink-0 bg-white dark:bg-[#141417] p-1 border border-zinc-200/80 dark:border-zinc-700"
              />
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-4 pt-4 border-t border-zinc-200/70 dark:border-zinc-800 text-xs text-[#52525B] dark:text-zinc-400">
              <a
                href={CONTACT_INFO.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#141414] dark:text-[#F4F4F5] hover:text-[#F26722] font-medium transition-colors"
              >
                <Github className="w-3.5 h-3.5 text-[#F26722]" />
                <span>github.com/tpxlegend</span>
              </a>
              <a
                href={CONTACT_INFO.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#141414] dark:text-[#F4F4F5] hover:text-[#F26722] font-medium transition-colors"
              >
                <Globe className="w-3.5 h-3.5 text-[#F26722]" />
                <span>tpxstudio.runs-on.dev</span>
              </a>
              <span className="inline-flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#F26722]" />
                <span>{CONTACT_INFO.email}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Phone className="w-3.5 h-3.5 text-[#F26722]" />
                <span>{CONTACT_INFO.phone}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#F26722]" />
                <span>{CONTACT_INFO.location}</span>
              </span>
            </div>
          </div>

          {/* About Me */}
          <div className="space-y-3">
            <div>
              <h4 className="font-display text-base font-bold text-[#141414] dark:text-[#F4F4F5]">About me</h4>
              <p className="text-[11px] text-[#71717A] dark:text-zinc-400">What I bring to a team or project.</p>
            </div>

            <div className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-[#18181D] p-4 sm:p-5 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#FAF6F3] dark:bg-[#231915] border border-[#F26722]/25 flex items-center justify-center font-display font-bold text-xs text-[#F26722] shrink-0">
                  TP
                </div>
                <div>
                  <div className="text-sm font-bold text-[#141414] dark:text-[#F4F4F5]">{CONTACT_INFO.name}</div>
                  <div className="text-[11px] text-[#52525B] dark:text-zinc-400">{CV_DATA.aboutRole}</div>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-[#52525B] dark:text-zinc-300">{CV_DATA.aboutBio}</p>
            </div>

            {/* Quick Stats Strip */}
            <div className="grid grid-cols-3 gap-3">
              {CV_DATA.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl bg-[#FAF6F3] dark:bg-[#1B1B21] border border-zinc-200/70 dark:border-zinc-800 p-3.5"
                >
                  <div className="text-[11px] font-semibold text-[#52525B] dark:text-zinc-400">{stat.label}</div>
                  <div className="font-display text-lg sm:text-xl font-bold text-[#141414] dark:text-[#F4F4F5] mt-0.5 tabular-nums">
                    {stat.value}
                  </div>
                  <div className="text-[11px] text-[#71717A] dark:text-zinc-500 mt-0.5">{stat.sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills Table */}
          <div className="space-y-3">
            <div>
              <h4 className="font-display text-base font-bold text-[#141414] dark:text-[#F4F4F5]">Technical skills</h4>
              <p className="text-[11px] text-[#71717A] dark:text-zinc-400">
                Languages, frameworks, and deployment tools I work with.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 overflow-hidden">
              <div className="grid grid-cols-12 bg-[#FAF6F3] dark:bg-[#1B1B21] px-4 py-2.5 text-[11px] font-bold text-[#141414] dark:text-[#F4F4F5] border-b border-zinc-200/70 dark:border-zinc-800">
                <div className="col-span-4 sm:col-span-3">Category</div>
                <div className="col-span-8 sm:col-span-9">Stack &amp; Tools</div>
              </div>
              <div className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
                {CV_DATA.skillCategories.map((row) => (
                  <div key={row.category} className="grid grid-cols-12 px-4 py-3 text-xs gap-2 items-start">
                    <div className="col-span-4 sm:col-span-3 font-semibold text-[#141414] dark:text-[#F4F4F5]">
                      {row.category}
                    </div>
                    <div className="col-span-8 sm:col-span-9 text-[#52525B] dark:text-zinc-300 leading-relaxed">
                      {row.stack.join(' · ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Selected Projects */}
          <div className="space-y-3">
            <div>
              <h4 className="font-display text-base font-bold text-[#141414] dark:text-[#F4F4F5]">Selected projects</h4>
              <p className="text-[11px] text-[#71717A] dark:text-zinc-400">
                Open-source applications, web platforms, and interactive products I&apos;ve built.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 overflow-hidden divide-y divide-zinc-100 dark:divide-zinc-800/80">
              {CV_DATA.selectedProjects.map((proj) => (
                <div
                  key={proj.name}
                  className="p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3 bg-white dark:bg-[#18181D]"
                >
                  <div className="space-y-1 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-sm font-bold text-[#141414] dark:text-[#F4F4F5]">
                        {proj.name}
                      </span>
                      <span className="text-[11px] font-semibold text-[#F26722]">· {proj.type}</span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#52525B] dark:text-zinc-400">{proj.description}</p>
                  </div>
                  <div className="flex sm:flex-col items-center sm:items-end gap-3 sm:gap-1 shrink-0 pt-0.5">
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#F26722] hover:text-[#DC5816] transition-colors whitespace-nowrap"
                      >
                        <span>Live website</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#141414] dark:text-zinc-200 hover:text-[#F26722] transition-colors whitespace-nowrap"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience & Strengths */}
          <div className="space-y-3">
            <div>
              <h4 className="font-display text-base font-bold text-[#141414] dark:text-[#F4F4F5]">
                Experience &amp; strengths
              </h4>
              <p className="text-[11px] text-[#71717A] dark:text-zinc-400">
                My approach to building and shipping software products.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-[#FAF6F3]/60 dark:bg-[#1A1A20] p-4 sm:p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="font-display text-sm sm:text-[15px] font-bold text-[#141414] dark:text-[#F4F4F5]">
                  {CV_DATA.experience.title}
                </div>
                <span className="text-xs font-bold text-[#F26722] tabular-nums">{CV_DATA.experience.duration}</span>
              </div>
              <div className="text-[11px] font-semibold text-[#52525B] dark:text-zinc-400">
                {CV_DATA.experience.subtitle}
              </div>
              <p className="text-xs leading-relaxed text-[#52525B] dark:text-zinc-300">{CV_DATA.experience.summary}</p>
              <ul className="space-y-2 pt-1">
                {CV_DATA.experience.bullets.map((bullet) => (
                  <li key={bullet.heading} className="text-xs leading-relaxed text-[#52525B] dark:text-zinc-300 flex gap-2">
                    <span className="text-[#F26722] font-bold shrink-0">•</span>
                    <span>
                      <strong className="text-[#141414] dark:text-[#F4F4F5] font-semibold">{bullet.heading}:</strong>{' '}
                      {bullet.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Closing CTA */}
          <div className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 border-l-[3px] border-l-[#F26722] bg-white dark:bg-[#18181D] p-4 sm:p-5 space-y-1.5">
            <div className="font-display text-sm font-bold text-[#141414] dark:text-[#F4F4F5]">
              {CV_DATA.cta.heading}
            </div>
            <p className="text-xs leading-relaxed text-[#52525B] dark:text-zinc-400">
              Open to freelance web projects, Android app collaborations, open-source contributions, and developer
              roles. Explore more repositories at{' '}
              <a
                href={CONTACT_INFO.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#F26722] hover:underline"
              >
                github.com/tpxlegend
              </a>{' '}
              or message directly on{' '}
              <a
                href={CONTACT_INFO.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#25D366] hover:underline"
              >
                WhatsApp ({CONTACT_INFO.phone})
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
