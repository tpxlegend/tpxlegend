import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FileText,
  Download,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Github,
  Globe,
  Sparkles,
  CheckCircle2,
  Printer,
  Code2,
  Video,
  Wrench,
  ChevronDown,
  ChevronUp,
  Award,
  Languages,
  Eye,
} from 'lucide-react';
import { playClickSound, playPopSound, playSuccessSound } from '../utils/audio';
import { downloadTayanPatraResumePDF } from '../utils/generateResumePdf';

interface ResumeSectionProps {
  isDarkMode?: boolean;
  onOpenModal?: () => void;
}

export default function ResumeSection({ isDarkMode = true, onOpenModal }: ResumeSectionProps) {
  const [isExpandedSummary, setIsExpandedSummary] = useState(true);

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
      fullstack: {
        title: 'Full-Stack Development',
        tech: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Node.js', 'PHP', 'MySQL'],
        capabilities: [
          'Responsive Web Development',
          'Frontend & Backend Development',
          'REST API Integration',
          'Interactive UI Development',
          'Modern UI/UX Implementation',
          'Database Integration',
          'Web Application Development',
          'Website Deployment & Optimization',
        ],
      },
      video: {
        title: 'Video Editing & Post-Production',
        tech: ['Adobe Premiere Pro', 'Adobe After Effects'],
        capabilities: [
          'Professional Video Editing',
          'Motion Graphics',
          'Visual Effects',
          'Cinematic Editing',
          'Color Correction & Grading',
          'Transitions & Visual Effects',
          'Short-form & Social Media Content',
        ],
      },
      tools: {
        title: 'Development Tools',
        tech: ['Git', 'GitHub', 'VS Code', 'Vercel', 'Browser Developer Tools'],
      },
    },
    featuredProjects: [
      {
        name: 'PIXEL CRAFT',
        type: 'Online Photo Editing Studio',
        desc: 'A modern web-based creative editing platform focused on providing users with an accessible digital photo-editing experience.',
        liveUrl: 'https://pixelcraftart.vercel.app/',
        displayUrl: 'pixelcraftart.vercel.app',
      },
      {
        name: 'ZIGO SERIES',
        type: 'Streaming Directory Platform',
        desc: 'A modern streaming-directory web platform designed with a polished interface and organized content discovery experience.',
        liveUrl: 'https://zigoseries.vercel.app/',
        displayUrl: 'zigoseries.vercel.app',
      },
      {
        name: 'PENZY',
        type: 'Online Penfight Game',
        desc: 'An interactive browser-based multiplayer-style gaming project featuring a modern gaming interface and engaging user experience.',
        liveUrl: 'https://penzy.vercel.app/',
        displayUrl: 'penzy.vercel.app',
      },
      {
        name: 'PINZO GO',
        type: 'Web Application',
        desc: 'A modern web application developed with a focus on responsive design, interactive functionality, and a clean user experience.',
        liveUrl: 'https://pinzo-go.vercel.app/',
        displayUrl: 'pinzo-go.vercel.app',
      },
      {
        name: 'ANONYX',
        type: 'Anonymous Chatting Web App',
        desc: 'A privacy-focused anonymous communication platform designed around a modern, simple, and responsive interface.',
        liveUrl: 'https://anonyx.vercel.app/',
        displayUrl: 'anonyx.vercel.app',
      },
    ],
    experience: {
      role: 'FULL-STACK WEB DEVELOPER & VIDEO EDITOR',
      company: 'Independent Developer / Freelancer',
      period: '3+ Years Experience',
      projectsCompleted: '50+ Projects Completed',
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
    additionalInfo: {
      experienceYears: '3+ Years',
      projectsCount: '50+ Completed',
      primaryRoles: 'Full-Stack Web Developer · Video Editor',
      location: 'West Bengal, India',
    },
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

  const handlePrint = () => {
    playClickSound();
    window.print();
  };

  const handleDownloadPdf = () => {
    playSuccessSound();
    downloadTayanPatraResumePDF();
  };

  return (
    <section id="resume" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto relative select-none">
      {/* Background Glow Accents */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Tag */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold border mb-3 bg-gradient-to-r from-indigo-500/10 via-cyan-500/10 to-indigo-500/10 border-indigo-500/30 text-indigo-300 shadow-lg shadow-indigo-500/10">
          <Award className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
          <span>08 // OFFICIAL CURRICULUM VITAE</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-white uppercase">
          Tayan Patra <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-400 to-indigo-300">• Resume</span>
        </h2>
        <p className="mt-3 text-xs sm:text-sm font-mono text-zinc-400 max-w-2xl">
          Full-Stack Web Developer & Video Editor with 3+ Years of Experience shipping 50+ production projects.
        </p>
      </motion.div>

      {/* Main Resume Container Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative bg-zinc-950/90 backdrop-blur-2xl border border-zinc-800/90 rounded-3xl p-6 sm:p-10 shadow-2xl shadow-black/90 space-y-8 overflow-hidden"
      >
        {/* Top Metallic Bar & Action Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-zinc-800/80">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-indigo-400 font-bold mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>CANDIDATE DOSSIER // VERIFIED</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black font-heading tracking-tight text-white uppercase">
              {RESUME_DATA.name}
            </h3>
            <p className="text-xs sm:text-sm font-mono font-bold text-cyan-400 mt-0.5 tracking-wide">
              {RESUME_DATA.title}
            </p>
          </div>

          {/* Action Buttons Toolbar */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {/* Download PDF Button */}
            <button
              id="download-resume-pdf-btn"
              onClick={handleDownloadPdf}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs font-bold bg-gradient-to-r from-indigo-600 via-cyan-600 to-indigo-500 hover:from-indigo-500 hover:to-cyan-500 text-white shadow-lg shadow-indigo-600/30 border border-indigo-400/40 cursor-pointer transition-all duration-200 active:scale-95"
              title="Download Tayan Patra Official Resume PDF"
            >
              <Download className="w-4 h-4 text-cyan-200 animate-bounce" />
              <span>DOWNLOAD RESUME PDF</span>
            </button>

            {/* Print Button */}
            <button
              onClick={handlePrint}
              className="p-2.5 rounded-xl font-mono text-xs font-bold bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-700/80 cursor-pointer transition-all duration-200"
              title="Print Resume"
            >
              <Printer className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Contact Info Badges Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono text-xs">
          <div className="p-3 rounded-xl bg-zinc-900/70 border border-zinc-800/80 flex items-center gap-2 text-zinc-300">
            <MapPin className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
            <span className="truncate">{RESUME_DATA.location}</span>
          </div>

          <a
            href={`tel:${RESUME_DATA.phone}`}
            className="p-3 rounded-xl bg-zinc-900/70 border border-zinc-800/80 flex items-center gap-2 text-zinc-300 hover:text-cyan-300 hover:border-cyan-500/40 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span className="truncate">{RESUME_DATA.phone}</span>
          </a>

          <a
            href={`mailto:${RESUME_DATA.email}`}
            className="p-3 rounded-xl bg-zinc-900/70 border border-zinc-800/80 flex items-center gap-2 text-zinc-300 hover:text-emerald-300 hover:border-emerald-500/40 transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="truncate">{RESUME_DATA.email}</span>
          </a>

          <a
            href={`https://${RESUME_DATA.github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl bg-zinc-900/70 border border-zinc-800/80 flex items-center gap-2 text-zinc-300 hover:text-indigo-300 hover:border-indigo-500/40 transition-colors"
          >
            <Github className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
            <span className="truncate">{RESUME_DATA.github}</span>
          </a>
        </div>

        {/* Executive Summary */}
        <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-indigo-950/30 via-zinc-900/50 to-zinc-900/50 border border-indigo-500/30">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-indigo-400">
              <FileText className="w-4 h-4" />
              <span>// EXECUTIVE SUMMARY</span>
            </div>
            <button
              onClick={() => setIsExpandedSummary(!isExpandedSummary)}
              className="text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              {isExpandedSummary ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>

          <p className="text-xs sm:text-sm leading-relaxed text-zinc-300 font-sans">
            {RESUME_DATA.summary}
          </p>
        </div>

        {/* Core Technical Skills Grid */}
        <div>
          <div className="flex items-center gap-2 font-mono text-xs font-bold text-cyan-400 mb-4 uppercase tracking-wider">
            <Wrench className="w-4 h-4" />
            <span>// CORE TECHNICAL SKILLS</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Full Stack Web Dev */}
            <div className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800/90 hover:border-indigo-500/40 transition-colors space-y-3">
              <div className="flex items-center gap-2 text-indigo-400 font-mono text-xs font-bold">
                <Code2 className="w-4 h-4" />
                <span>{RESUME_DATA.skills.fullstack.title}</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {RESUME_DATA.skills.fullstack.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded text-[11px] font-mono bg-indigo-950/80 border border-indigo-500/40 text-indigo-300 font-bold"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="space-y-1.5 pt-2 border-t border-zinc-800/80 text-[11px] font-mono text-zinc-400">
                {RESUME_DATA.skills.fullstack.capabilities.map((c, idx) => (
                  <div key={idx} className="flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-indigo-400" />
                    <span>{c}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Video Editing & Post Production */}
            <div className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800/90 hover:border-cyan-500/40 transition-colors space-y-3">
              <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold">
                <Video className="w-4 h-4" />
                <span>{RESUME_DATA.skills.video.title}</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {RESUME_DATA.skills.video.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded text-[11px] font-mono bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 font-bold"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="space-y-1.5 pt-2 border-t border-zinc-800/80 text-[11px] font-mono text-zinc-400">
                {RESUME_DATA.skills.video.capabilities.map((c, idx) => (
                  <div key={idx} className="flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-cyan-400" />
                    <span>{c}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Dev Tools & Infrastructure */}
            <div className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800/90 hover:border-emerald-500/40 transition-colors space-y-3">
              <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-bold">
                <Wrench className="w-4 h-4" />
                <span>{RESUME_DATA.skills.tools.title}</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {RESUME_DATA.skills.tools.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded text-[11px] font-mono bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 font-bold"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="pt-2 border-t border-zinc-800/80 text-xs font-mono text-zinc-400 leading-relaxed">
                Proficient with modern developer workflows, continuous integration, version control, cloud deployment pipelines, and browser profiling tools.
              </div>
            </div>
          </div>
        </div>

        {/* Featured Live Projects */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-emerald-400 uppercase tracking-wider">
              <Globe className="w-4 h-4" />
              <span>// FEATURED PRODUCTION PROJECTS</span>
            </div>
            <span className="text-[10px] font-mono text-zinc-500">50+ PROJECTS TOTAL</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {RESUME_DATA.featuredProjects.map((p, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800 hover:border-indigo-500/50 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-bold font-heading text-white group-hover:text-indigo-300 transition-colors">
                      {p.name}
                    </h4>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400">
                      #{idx + 1}
                    </span>
                  </div>
                  <p className="text-[11px] font-mono font-bold text-cyan-400 mb-2">{p.type}</p>
                  <p className="text-xs text-zinc-400 leading-relaxed mb-3">{p.desc}</p>
                </div>

                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-indigo-400 hover:text-indigo-300 pt-2 border-t border-zinc-800/80"
                >
                  <span>{p.displayUrl}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Experience Details */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-indigo-400 uppercase tracking-wider">
              <Award className="w-4 h-4" />
              <span>// EXPERIENCE & IMPACT</span>
            </div>
            <span className="text-xs font-mono text-zinc-400 font-bold bg-indigo-950/80 border border-indigo-500/30 px-2.5 py-1 rounded-lg">
              {RESUME_DATA.experience.period}
            </span>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800/90 space-y-4">
            <div>
              <h4 className="text-lg font-black font-heading text-white">
                {RESUME_DATA.experience.role}
              </h4>
              <p className="text-xs font-mono text-cyan-400 font-bold">
                {RESUME_DATA.experience.company} • {RESUME_DATA.experience.projectsCompleted}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs font-mono text-zinc-300">
              {RESUME_DATA.experience.bulletPoints.map((bullet, idx) => (
                <div key={idx} className="flex items-start gap-2 p-2 rounded-lg bg-zinc-900/80 border border-zinc-800/60">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="leading-snug">{bullet}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Project Experience Areas Breakdown */}
        <div>
          <div className="flex items-center gap-2 font-mono text-xs font-bold text-cyan-400 mb-4 uppercase tracking-wider">
            <Globe className="w-4 h-4" />
            <span>// PROJECT EXPERIENCE & SCOPE (50+ COMPLETED)</span>
          </div>

          <div className="p-5 rounded-2xl bg-zinc-900/50 border border-zinc-800/90 space-y-3">
            <p className="text-xs font-mono text-zinc-400">
              Broad range of completed digital productions spanning web application development, creative gaming, video editing, and post-production motion graphics:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
              {RESUME_DATA.projectAreas.map((area, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-xl bg-zinc-950/80 border border-zinc-800/80 hover:border-cyan-500/40 text-xs font-mono font-bold text-zinc-300 flex items-center gap-2 transition-all"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                  <span className="truncate">{area}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Strengths, Languages & Additional Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          {/* Professional Strengths */}
          <div className="md:col-span-2 p-5 rounded-2xl bg-zinc-900/50 border border-zinc-800/80 space-y-3">
            <div className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>PROFESSIONAL STRENGTHS</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {RESUME_DATA.strengths.map((strength, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-lg text-xs font-mono bg-zinc-900 text-zinc-300 border border-zinc-700/80 hover:border-indigo-500/50 transition-colors"
                >
                  {strength}
                </span>
              ))}
            </div>
          </div>

          {/* Languages & Additional Info */}
          <div className="space-y-4">
            <div className="p-5 rounded-2xl bg-zinc-900/50 border border-zinc-800/80 space-y-3">
              <div className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                <Languages className="w-3.5 h-3.5" />
                <span>LANGUAGES</span>
              </div>
              <div className="space-y-2 font-mono text-xs">
                {RESUME_DATA.languages.map((lang, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-zinc-900/80 border border-zinc-800">
                    <span className="text-white font-bold">{lang.name}</span>
                    <span className="text-zinc-400 text-[10px]">{lang.level}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-gradient-to-r from-zinc-900 via-indigo-950/40 to-zinc-900 border border-indigo-500/30 text-xs font-mono space-y-2">
              <div className="text-indigo-400 font-bold flex items-center gap-1.5 text-[11px] uppercase">
                <Award className="w-3.5 h-3.5" />
                <span>ADDITIONAL DOSSIER INFO</span>
              </div>
              <div className="text-zinc-300 space-y-1 text-[11px]">
                <div>• Experience: <strong>{RESUME_DATA.additionalInfo.experienceYears}</strong></div>
                <div>• Completed Projects: <strong>{RESUME_DATA.additionalInfo.projectsCount}</strong></div>
                <div>• Location: <strong>{RESUME_DATA.additionalInfo.location}</strong></div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
