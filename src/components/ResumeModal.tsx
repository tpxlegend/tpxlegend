import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Download,
  Mail,
  Phone,
  MapPin,
  Github,
  Globe,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  Code2,
  Video,
  Wrench,
  Award,
  Languages,
} from 'lucide-react';
import { playClickSound, playPopSound, playSuccessSound } from '../utils/audio';
import { downloadTayanPatraResumePDF } from '../utils/generateResumePdf';
import { ScrambleText } from './TextAnimations';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  isDarkMode?: boolean;
}

export default function ResumeModal({ isOpen, onClose, isDarkMode = true }: ResumeModalProps) {
  if (!isOpen) return null;

  const RESUME_DATA = {
    name: 'TAYAN PATRA',
    title: 'FULL-STACK WEB DEVELOPER & VIDEO EDITOR',
    location: 'West Bengal, India',
    phone: '+91 7047336254',
    email: 'captainbl1z3.in@gmail.com',
    portfolio: 'tpxstudio.vercel.app',
    github: 'github.com/tpxlegend',
    summary:
      'Creative and technically driven Full-Stack Web Developer & Video Editor with 3+ years of hands-on experience creating modern websites, interactive web applications, and digital media. Successfully developed 50+ projects, combining strong frontend and backend development skills with professional video editing and visual storytelling. Experienced in building responsive, performance-focused websites from concept to deployment, with a strong interest in modern UI/UX, animation, interactive experiences, and creative digital products.',
    skills: {
      fullstack: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Node.js', 'PHP', 'MySQL'],
      fullstackCapabilities: [
        'Responsive Web Development',
        'Frontend & Backend Development',
        'REST API Integration',
        'Interactive UI Development',
        'Modern UI/UX Implementation',
        'Database Integration',
        'Web Application Development',
        'Website Deployment & Optimization',
      ],
      video: ['Adobe Premiere Pro', 'Adobe After Effects'],
      videoCapabilities: [
        'Professional Video Editing',
        'Motion Graphics',
        'Visual Effects',
        'Cinematic Editing',
        'Color Correction & Grading',
        'Transitions & Visual Effects',
        'Short-form & Social Media Content',
      ],
      tools: ['Git', 'GitHub', 'VS Code', 'Vercel', 'Browser Developer Tools'],
    },
    featuredProjects: [
      { name: 'PIXEL CRAFT', type: 'Online Photo Editing Studio', desc: 'A modern web-based creative editing platform focused on providing users with an accessible digital photo-editing experience.', url: 'https://pixelcraftart.vercel.app/', label: 'pixelcraftart.vercel.app' },
      { name: 'ZIGO SERIES', type: 'Streaming Directory Platform', desc: 'A modern streaming-directory web platform designed with a polished interface and organized content discovery experience.', url: 'https://zigoseries.vercel.app/', label: 'zigoseries.vercel.app' },
      { name: 'PENZY', type: 'Online Penfight Game', desc: 'An interactive browser-based multiplayer-style gaming project featuring a modern gaming interface and engaging user experience.', url: 'https://penzy.vercel.app/', label: 'penzy.vercel.app' },
      { name: 'PINZO GO', type: 'Web Application', desc: 'A modern web application developed with a focus on responsive design, interactive functionality, and a clean user experience.', url: 'https://pinzo-go.vercel.app/', label: 'pinzo-go.vercel.app' },
      { name: 'ANONYX', type: 'Anonymous Chatting Web App', desc: 'A privacy-focused anonymous communication platform designed around a modern, simple, and responsive interface.', url: 'https://anonyx.vercel.app/', label: 'anonyx.vercel.app' },
    ],
    experience: {
      role: 'FULL-STACK WEB DEVELOPER & VIDEO EDITOR',
      company: 'Independent Developer / Freelancer · 3+ Years',
      bulletPoints: [
        'Developed and deployed 50+ web and digital projects.',
        'Built complete web applications from initial concept and UI design through development, testing, and deployment.',
        'Developed responsive interfaces optimized for mobile, tablet, and desktop devices.',
        'Implemented frontend functionality using JavaScript, React, and TypeScript.',
        'Developed backend functionality using Node.js and PHP.',
        'Worked with MySQL for structured data storage and application functionality.',
        'Created modern UI systems with animations, interactive components, and polished visual effects.',
        'Deployed and maintained production websites using modern hosting platforms.',
        'Edited video content using Adobe Premiere Pro and After Effects.',
        'Created motion graphics, visual effects, transitions, and cinematic edits.',
        'Combined technical development and creative design to produce complete digital experiences.',
      ],
    },
    projectAreas: [
      'Web Applications',
      'Interactive Websites',
      'Gaming Websites',
      'Creative Tools',
      'Streaming Platforms',
      'Anonymous Communication Platforms',
      'Portfolio Websites',
      'UI/UX Projects',
      'Digital Media Projects',
      'Video Editing & Motion Graphics',
    ],
    strengths: [
      'Full-Stack Web Development',
      'Creative Problem Solving',
      'UI/UX Design',
      'Responsive Design',
      'Modern Web Animation',
      'Video Editing',
      'Motion Graphics',
      'Visual Storytelling',
      'Project Development',
      'Independent Project Management',
      'Fast Learning & Adaptability',
      'Attention to Detail',
    ],
    languages: [
      { name: 'Bengali', level: 'Native / Primary' },
      { name: 'Hindi', level: 'Fluent' },
      { name: 'English', level: 'Professional Working' },
    ],
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl bg-zinc-950 border border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-2xl z-10 my-8 max-h-[90vh] overflow-y-auto space-y-6"
        >
          {/* Close Button */}
          <button
            onClick={() => {
              playClickSound();
              onClose();
            }}
            className="absolute top-5 right-5 p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Title Header */}
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-indigo-500/10 border border-indigo-500/30 text-indigo-400">
              <Award className="w-3.5 h-3.5" />
              <span>OFFICIAL RESUME DOSSIER</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black font-heading text-white">
              <ScrambleText text={RESUME_DATA.name} duration={1500} />
            </h2>
            <p className="text-xs sm:text-sm font-mono font-bold text-cyan-400">
              <ScrambleText text={RESUME_DATA.title} duration={1500} delay={200} />
            </p>
          </div>

          {/* Action Toolbar */}
          <div className="flex flex-wrap items-center gap-2 pt-2 pb-4 border-b border-zinc-800">
            <button
              id="modal-download-resume-pdf-btn"
              onClick={() => {
                playSuccessSound();
                downloadTayanPatraResumePDF();
              }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs font-bold bg-gradient-to-r from-indigo-600 via-cyan-600 to-indigo-500 hover:from-indigo-500 hover:to-cyan-500 text-white shadow-lg shadow-indigo-600/30 border border-indigo-400/40 cursor-pointer transition-all duration-200 active:scale-95"
            >
              <Download className="w-4 h-4 text-cyan-200 animate-bounce" />
              <span>DOWNLOAD RESUME PDF</span>
            </button>
          </div>

          {/* Contact Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-zinc-300">
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800">
              <MapPin className="w-3.5 h-3.5 text-indigo-400" />
              <span>{RESUME_DATA.location}</span>
            </div>
            <a href={`tel:${RESUME_DATA.phone}`} className="flex items-center gap-2 p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800 hover:text-cyan-300">
              <Phone className="w-3.5 h-3.5 text-cyan-400" />
              <span>{RESUME_DATA.phone}</span>
            </a>
            <a href={`mailto:${RESUME_DATA.email}`} className="flex items-center gap-2 p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800 hover:text-emerald-300">
              <Mail className="w-3.5 h-3.5 text-emerald-400" />
              <span>{RESUME_DATA.email}</span>
            </a>
            <a href={`https://${RESUME_DATA.github}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800 hover:text-indigo-300">
              <Github className="w-3.5 h-3.5 text-indigo-400" />
              <span>{RESUME_DATA.github}</span>
            </a>
          </div>

          {/* Summary */}
          <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800 text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans">
            <div className="font-mono text-xs font-bold text-indigo-400 mb-1">// SUMMARY</div>
            {RESUME_DATA.summary}
          </div>

          {/* Core Technical Skills */}
          <div className="space-y-2">
            <div className="font-mono text-xs font-bold text-cyan-400">// CORE TECHNICAL SKILLS</div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono">
              <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-2">
                <div className="font-bold text-indigo-400 flex items-center gap-1.5">
                  <Code2 className="w-3.5 h-3.5" />
                  <span>Full-Stack Web Dev</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {RESUME_DATA.skills.fullstack.map((s, i) => (
                    <span key={i} className="px-1.5 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-500/30 text-[10px]">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-2">
                <div className="font-bold text-cyan-400 flex items-center gap-1.5">
                  <Video className="w-3.5 h-3.5" />
                  <span>Video & Motion</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {RESUME_DATA.skills.video.map((s, i) => (
                    <span key={i} className="px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30 text-[10px]">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-2">
                <div className="font-bold text-emerald-400 flex items-center gap-1.5">
                  <Wrench className="w-3.5 h-3.5" />
                  <span>Dev Tools</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {RESUME_DATA.skills.tools.map((s, i) => (
                    <span key={i} className="px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/30 text-[10px]">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Featured Projects */}
          <div className="space-y-2">
            <div className="font-mono text-xs font-bold text-emerald-400">// FEATURED PROJECTS</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {RESUME_DATA.featuredProjects.map((p, idx) => (
                <a
                  key={idx}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-zinc-900/70 border border-zinc-800 hover:border-indigo-500/50 flex items-center justify-between group"
                >
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-indigo-300">{p.name}</div>
                    <div className="text-[10px] font-mono text-cyan-400 font-bold">{p.type}</div>
                    <div className="text-[11px] text-zinc-400 line-clamp-1 mt-0.5">{p.desc}</div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-zinc-500 group-hover:text-indigo-400 shrink-0 ml-2" />
                </a>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="space-y-2">
            <div className="font-mono text-xs font-bold text-indigo-400">// EXPERIENCE (3+ YEARS & 50+ PROJECTS)</div>
            <div className="p-4 rounded-2xl bg-zinc-900/50 border border-zinc-800 space-y-2">
              <div className="text-xs font-bold text-white">{RESUME_DATA.experience.role}</div>
              <div className="text-[11px] font-mono text-cyan-400 font-bold">{RESUME_DATA.experience.company}</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] font-mono text-zinc-300 pt-2">
                {RESUME_DATA.experience.bulletPoints.map((bp, idx) => (
                  <div key={idx} className="flex items-start gap-1.5 p-1.5 rounded bg-zinc-900/80 border border-zinc-800">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{bp}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Project Areas */}
          <div className="space-y-2">
            <div className="font-mono text-xs font-bold text-cyan-400">// PROJECT SCOPE & AREAS</div>
            <div className="flex flex-wrap gap-1.5 font-mono text-xs">
              {RESUME_DATA.projectAreas.map((area, idx) => (
                <span key={idx} className="px-2 py-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-300 text-[11px]">
                  • {area}
                </span>
              ))}
            </div>
          </div>

          {/* Strengths & Languages */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="p-3.5 rounded-xl bg-zinc-900/50 border border-zinc-800 space-y-2">
              <div className="font-mono text-xs font-bold text-indigo-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>PROFESSIONAL STRENGTHS</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {RESUME_DATA.strengths.map((s, i) => (
                  <span key={i} className="px-1.5 py-0.5 rounded bg-zinc-900 text-zinc-300 border border-zinc-800 text-[10px]">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-zinc-900/50 border border-zinc-800 space-y-2 font-mono text-xs">
              <div className="font-bold text-cyan-400 flex items-center gap-1.5">
                <Languages className="w-3.5 h-3.5" />
                <span>LANGUAGES</span>
              </div>
              <div className="space-y-1 text-[11px]">
                {RESUME_DATA.languages.map((l, i) => (
                  <div key={i} className="flex items-center justify-between p-1.5 rounded bg-zinc-900 border border-zinc-800">
                    <span className="text-white font-bold">{l.name}</span>
                    <span className="text-zinc-400 text-[10px]">{l.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
