import React, { useEffect } from 'react';
import { X, Download, Mail, Phone, MapPin } from 'lucide-react';
import { CONTACT_INFO, EXPERIENCES, PROJECTS, PRIMARY_SKILLS, MORE_SKILLS } from '../data/portfolioData';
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

  const allSkillNames = [...PRIMARY_SKILLS, ...MORE_SKILLS].map((s) => s.name);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Curriculum Vitae"
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white rounded-2xl border border-zinc-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/95 backdrop-blur-xs border-b border-zinc-100">
          <div>
            <h3 className="font-display text-lg font-bold text-[#141414]">Curriculum Vitae</h3>
            <p className="text-xs text-[#52525B]">
              {CONTACT_INFO.name} — {CONTACT_INFO.title}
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
              className="p-2 rounded-lg text-zinc-500 hover:text-[#141414] hover:bg-zinc-100 transition-colors cursor-pointer"
              aria-label="Close CV preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="border-b border-zinc-100 pb-5">
            <h2 className="font-display text-2xl font-bold text-[#141414]">
              {CONTACT_INFO.firstName} <span className="text-[#F26722]">{CONTACT_INFO.lastName}</span>
            </h2>
            <p className="text-sm font-medium text-[#52525B] mt-0.5">{CONTACT_INFO.title}</p>
            <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-[#52525B]">
              <span className="inline-flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#F26722]" />
                {CONTACT_INFO.email}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#F26722]" />
                {CONTACT_INFO.phone}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#F26722]" />
                {CONTACT_INFO.location}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-display text-sm font-bold text-[#141414] uppercase tracking-wider">Summary</h4>
            <p className="text-xs leading-relaxed text-[#52525B]">
              Creative and technically driven Full-Stack Web Developer &amp; Video Editor with 3+ years of hands-on
              experience creating modern websites, interactive web applications, and digital media. Successfully
              developed 50+ projects combining responsive frontend &amp; backend engineering with cinematic visual
              storytelling.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-display text-sm font-bold text-[#141414] uppercase tracking-wider">Experience</h4>
            <div className="space-y-4">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <div className="text-sm font-bold text-[#141414]">
                      {exp.role} <span className="font-medium text-[#F26722]">· {exp.company}</span>
                    </div>
                    <p className="text-xs text-[#52525B] mt-0.5">{exp.description}</p>
                  </div>
                  <span className="text-xs font-medium text-[#71717A] shrink-0 tabular-nums">{exp.period}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-display text-sm font-bold text-[#141414] uppercase tracking-wider">Selected Work</h4>
            <div className="space-y-3">
              {PROJECTS.filter((p) => p.featured).map((proj) => (
                <div key={proj.id} className="bg-[#FAF6F3] rounded-xl p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#141414]">{proj.title}</span>
                    <span className="text-[11px] text-[#71717A]">{proj.stack.join(' · ')}</span>
                  </div>
                  <p className="text-xs text-[#52525B] mt-1">{proj.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-display text-sm font-bold text-[#141414] uppercase tracking-wider">
              Technical &amp; Creative Stack
            </h4>
            <p className="text-xs text-[#52525B] leading-relaxed">{allSkillNames.join(' · ')}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
