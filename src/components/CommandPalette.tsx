import React, { useState, useEffect, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  Command,
  Home,
  User,
  FolderGit2,
  Briefcase,
  Terminal,
  Mail,
  Volume2,
  VolumeX,
  ExternalLink,
  Sparkles,
  X,
  ArrowRight,
  Box,
  Server,
  Film,
  Layers,
  Code2,
  Monitor,
  Cpu,
  FileText,
} from 'lucide-react';
import { STUDIO_INFO } from '../data/portfolioData';
import { playClickSound, playPopSound } from '../utils/audio';
import { TPXLogo } from './TPXLogo';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  isDarkMode?: boolean;
  setIsDarkMode?: (val: boolean) => void;
  isMuted: boolean;
  setIsMuted: (val: boolean) => void;
  onSelectProject: (projectId: string) => void;
  onOpenResume?: () => void;
}

interface CommandItem {
  id: string;
  title: string;
  category: 'Navigation' | 'Services' | 'Actions' | 'External';
  icon: React.ReactNode;
  action: () => void;
}

export default function CommandPalette({
  isOpen,
  onClose,
  isDarkMode,
  setIsDarkMode,
  isMuted,
  setIsMuted,
  onSelectProject,
  onOpenResume,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Close on Escape & Global ⌘K trigger
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        playPopSound();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const scrollToSection = (id: string) => {
    playClickSound();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    onClose();
  };

  const commands: CommandItem[] = [
    // Navigation
    {
      id: 'nav-home',
      title: 'Go to [00 // OVERVIEW]',
      category: 'Navigation',
      icon: <Home className="w-4 h-4 text-indigo-400" />,
      action: () => scrollToSection('hero'),
    },
    {
      id: 'nav-services',
      title: 'Go to [01 // OUR SERVICES]',
      category: 'Navigation',
      icon: <Layers className="w-4 h-4 text-indigo-400" />,
      action: () => scrollToSection('services'),
    },
    {
      id: 'nav-projects',
      title: 'Go to [02 // OUR PROJECTS]',
      category: 'Navigation',
      icon: <Code2 className="w-4 h-4 text-cyan-400" />,
      action: () => scrollToSection('projects'),
    },
    {
      id: 'nav-sample-preview',
      title: 'Go to [03 // SAMPLE PREVIEWS & LIVE BUILDS]',
      category: 'Navigation',
      icon: <Monitor className="w-4 h-4 text-indigo-400" />,
      action: () => scrollToSection('sample-preview'),
    },
    {
      id: 'nav-idea-to-launch',
      title: 'Go to [04 // IDEA TO LAUNCH]',
      category: 'Navigation',
      icon: <Sparkles className="w-4 h-4 text-rose-400" />,
      action: () => scrollToSection('idea-to-launch'),
    },
    {
      id: 'nav-webdev',
      title: 'Go to [05 // WEB DEV & ENGINEERING]',
      category: 'Navigation',
      icon: <Terminal className="w-4 h-4 text-emerald-400" />,
      action: () => scrollToSection('web-development'),
    },
    {
      id: 'nav-design',
      title: 'Go to [06 // UI/UX DESIGN SYSTEMS]',
      category: 'Navigation',
      icon: <Sparkles className="w-4 h-4 text-cyan-400" />,
      action: () => scrollToSection('design-uiux'),
    },
    {
      id: 'nav-stack',
      title: 'Go to [07 // OUR TECH STACK]',
      category: 'Navigation',
      icon: <Cpu className="w-4 h-4 text-purple-400" />,
      action: () => scrollToSection('our-stack'),
    },
    {
      id: 'nav-about',
      title: 'Go to [08 // STUDIO ORIGIN]',
      category: 'Navigation',
      icon: <User className="w-4 h-4 text-amber-400" />,
      action: () => scrollToSection('about'),
    },
    {
      id: 'nav-contact',
      title: 'Go to [10 // DISPATCH & INQUIRY]',
      category: 'Navigation',
      icon: <Mail className="w-4 h-4 text-rose-400" />,
      action: () => scrollToSection('contact'),
    },

    // Live Sample Previews
    {
      id: 'prv-iota',
      title: 'Launch Live Preview: Sample Preview (Iota)',
      category: 'External',
      icon: <ExternalLink className="w-4 h-4 text-indigo-400" />,
      action: () => {
        window.open('https://sample-preview-iota.vercel.app/', '_blank');
        onClose();
      },
    },
    {
      id: 'prv-2',
      title: 'Launch Live Preview: Sample Preview 2 (V2)',
      category: 'External',
      icon: <ExternalLink className="w-4 h-4 text-cyan-400" />,
      action: () => {
        window.open('https://sample-preview2.vercel.app/', '_blank');
        onClose();
      },
    },
    {
      id: 'prv-3',
      title: 'Launch Live Preview: Sample Preview 3 (V3)',
      category: 'External',
      icon: <ExternalLink className="w-4 h-4 text-emerald-400" />,
      action: () => {
        window.open('https://sample-preview3.vercel.app/', '_blank');
        onClose();
      },
    },
    {
      id: 'prv-4',
      title: 'Launch Live Preview: Sample Preview 4 (V4)',
      category: 'External',
      icon: <ExternalLink className="w-4 h-4 text-amber-400" />,
      action: () => {
        window.open('https://sample-preview4.vercel.app/', '_blank');
        onClose();
      },
    },
    {
      id: 'prv-5',
      title: 'Launch Live Preview: Sample Preview 5 (V5)',
      category: 'External',
      icon: <ExternalLink className="w-4 h-4 text-purple-400" />,
      action: () => {
        window.open('https://sample-preview5.vercel.app/', '_blank');
        onClose();
      },
    },
    {
      id: 'prv-6',
      title: 'Launch Live Preview: Sample Preview 6 (V6)',
      category: 'External',
      icon: <ExternalLink className="w-4 h-4 text-pink-400" />,
      action: () => {
        window.open('https://sample-preview6.vercel.app/', '_blank');
        onClose();
      },
    },
    {
      id: 'prv-7',
      title: 'Launch Live Preview: Sample Preview 7 (V7)',
      category: 'External',
      icon: <ExternalLink className="w-4 h-4 text-blue-400" />,
      action: () => {
        window.open('https://sample-preview7.vercel.app/', '_blank');
        onClose();
      },
    },
    {
      id: 'prv-8',
      title: 'Launch Live Preview: Sample Preview 8 (V8)',
      category: 'External',
      icon: <ExternalLink className="w-4 h-4 text-teal-400" />,
      action: () => {
        window.open('https://sample-preview8.vercel.app/', '_blank');
        onClose();
      },
    },
    {
      id: 'prv-9',
      title: 'Launch Live Preview: Sample Preview 9 (V9)',
      category: 'External',
      icon: <ExternalLink className="w-4 h-4 text-yellow-400" />,
      action: () => {
        window.open('https://sample-preview9.vercel.app/', '_blank');
        onClose();
      },
    },
    {
      id: 'prv-10',
      title: 'Launch Live Preview: Sample Preview 10 (V10)',
      category: 'External',
      icon: <ExternalLink className="w-4 h-4 text-cyan-400" />,
      action: () => {
        window.open('https://sample-preview10.vercel.app/', '_blank');
        onClose();
      },
    },
    {
      id: 'prv-11',
      title: 'Launch Live Preview: Sample Preview 11 (V11)',
      category: 'External',
      icon: <ExternalLink className="w-4 h-4 text-indigo-400" />,
      action: () => {
        window.open('https://sample-preview11.vercel.app/', '_blank');
        onClose();
      },
    },
    {
      id: 'prv-12',
      title: 'Launch Live Preview: Sample Preview 12 (V12)',
      category: 'External',
      icon: <ExternalLink className="w-4 h-4 text-emerald-400" />,
      action: () => {
        window.open('https://sample-preview12.vercel.app/', '_blank');
        onClose();
      },
    },
    {
      id: 'prv-tpxlegend',
      title: 'Launch Live Preview: TPX Legend Flagship',
      category: 'External',
      icon: <ExternalLink className="w-4 h-4 text-rose-400" />,
      action: () => {
        window.open('https://tpxlegend.vercel.app/', '_blank');
        onClose();
      },
    },

    // Services
    {
      id: 'svc-web-app',
      title: 'Commission Full-Stack Web Application (Next.js 15)',
      category: 'Services',
      icon: <Terminal className="w-4 h-4 text-emerald-400" />,
      action: () => scrollToSection('services'),
    },
    {
      id: 'svc-uiux',
      title: 'Commission Figma UI/UX Design System',
      category: 'Services',
      icon: <Sparkles className="w-4 h-4 text-cyan-400" />,
      action: () => scrollToSection('services'),
    },
    {
      id: 'svc-idea-launch',
      title: 'Configure Idea-to-Launch Estimator',
      category: 'Services',
      icon: <Briefcase className="w-4 h-4 text-rose-400" />,
      action: () => scrollToSection('idea-to-launch'),
    },

    // Quick Actions
    {
      id: 'act-resume',
      title: 'View & Download Tayan Patra Official Resume (PDF)',
      category: 'Actions',
      icon: <FileText className="w-4 h-4 text-indigo-400" />,
      action: () => {
        playPopSound();
        if (onOpenResume) onOpenResume();
        onClose();
      },
    },
    {
      id: 'act-audio',
      title: `Toggle Sound FX (Currently ${isMuted ? 'Muted' : 'Enabled'})`,
      category: 'Actions',
      icon: isMuted ? <VolumeX className="w-4 h-4 text-zinc-400" /> : <Volume2 className="w-4 h-4 text-cyan-400" />,
      action: () => {
        playPopSound();
        setIsMuted(!isMuted);
        onClose();
      },
    },

    // External & Community
    {
      id: 'ext-discord',
      title: 'Join TP x STUDIO Discord Community',
      category: 'External',
      icon: <ExternalLink className="w-4 h-4 text-indigo-400" />,
      action: () => {
        window.open('https://discord.gg/tpxstudio', '_blank');
        onClose();
      },
    },
  ];

  const filteredCommands = commands.filter(
    (cmd) =>
      cmd.title.toLowerCase().includes(query.toLowerCase()) ||
      cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  // Keyboard navigation inside list
  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleKeyNavigation = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredCommands.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredCommands[selectedIndex]) {
        filteredCommands[selectedIndex].action();
      }
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 px-4 bg-black/60 backdrop-blur-md font-mono">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className={`w-full max-w-xl rounded-2xl border shadow-2xl overflow-hidden ${
            isDarkMode
              ? 'bg-[#09090b]/95 border-zinc-700/80 text-zinc-200'
              : 'bg-white/95 border-zinc-300 text-zinc-900'
          }`}
        >
          {/* Top Search Input Strip */}
          <div className="flex items-center gap-3 px-4 py-3.5 border-b border-zinc-800">
            <Search className="w-4 h-4 text-zinc-400" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyNavigation}
              placeholder="Search TP xSTUDIO (e.g., voxel, hosting, folia, discord)..."
              className="w-full bg-transparent text-sm focus:outline-none placeholder:text-zinc-500 font-mono"
            />
            <kbd className="hidden sm:inline px-2 py-0.5 text-[10px] font-bold rounded bg-zinc-800 text-zinc-400 border border-zinc-700">
              ESC
            </kbd>
            <button onClick={onClose} className="p-1 hover:text-white cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Results List */}
          <div className="max-h-80 overflow-y-auto p-2 space-y-1">
            {filteredCommands.length === 0 ? (
              <div className="py-8 text-center text-xs text-zinc-500">
                No matching studio records found for "{query}".
              </div>
            ) : (
              filteredCommands.map((cmd, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={cmd.id}
                    onClick={cmd.action}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={`w-full p-2.5 rounded-xl text-left text-xs flex items-center justify-between transition-colors cursor-pointer ${
                      isSelected
                        ? isDarkMode
                          ? 'bg-indigo-600/30 text-white border border-indigo-500/50'
                          : 'bg-indigo-50 text-indigo-900 border border-indigo-200'
                        : 'hover:bg-zinc-800/50 text-zinc-400 border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800">{cmd.icon}</div>
                      <div>
                        <div className="font-bold">{cmd.title}</div>
                        <div className="text-[10px] text-zinc-500">{cmd.category}</div>
                      </div>
                    </div>
                    {isSelected && <ArrowRight className="w-3.5 h-3.5 text-indigo-400" />}
                  </button>
                );
              })
            )}
          </div>

          {/* Bottom Shortcuts HUD */}
          <div className="px-4 py-2.5 bg-zinc-950 border-t border-zinc-800/80 flex items-center justify-between text-[10px] text-zinc-400">
            <div className="flex items-center gap-2">
              <TPXLogo size="xs" showText={true} glow={false} />
            </div>
            <div className="flex items-center gap-2 text-zinc-500 font-mono text-[9px]">
              <span>↑↓ NAVIGATE</span>
              <span>•</span>
              <span>↵ SELECT</span>
              <span>•</span>
              <span>ESC CLOSE</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
