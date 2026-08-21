import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowUp, Terminal, Activity, Github, Linkedin, Twitter, GitBranch, ExternalLink, Code2, Layers, Sparkles, Rocket } from 'lucide-react';
import { STUDIO_INFO } from '../data/portfolioData';
import { playClickSound, playPopSound } from '../utils/audio';
import { TPXLogo } from './TPXLogo';

interface FooterProps {
  isDarkMode: boolean;
}

export default function Footer({ isDarkMode }: FooterProps) {
  const [apiStatus, setApiStatus] = useState<string>('EDGE NODES ONLINE');

  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => {
        if (data.status === 'healthy') setApiStatus('EDGE RUNTIME // 100% HEALTHY');
      })
      .catch(() => setApiStatus('NODES OPERATIONAL'));
  }, []);

  const scrollToTop = () => {
    playPopSound();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.footer
      id="main-footer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6 }}
      className={`border-t py-14 px-4 sm:px-6 lg:px-8 font-mono select-none ${
        isDarkMode
          ? 'bg-[#050508] border-zinc-800 text-zinc-400'
          : 'bg-zinc-100 border-zinc-300 text-zinc-600'
      }`}
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        {/* Top bar with logo and back to top */}
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 pb-8 border-b border-zinc-800">
          <div className="flex items-center gap-3">
            <TPXLogo size="md" showText={true} glow={true} animated={true} />
          </div>

          {/* Live API Health & Back to Top */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-[11px]">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-emerald-400 font-bold">{apiStatus}</span>
            </div>

            <button
              id="footer-back-to-top-btn"
              onClick={scrollToTop}
              className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 transition-colors cursor-pointer text-xs font-bold"
              title="Back to Top"
            >
              <span>TOP</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Philosophy Quote */}
        <div className="my-8 text-center max-w-2xl">
          <p
            className={`text-sm sm:text-base font-bold uppercase tracking-tight ${
              isDarkMode ? 'text-zinc-200' : 'text-zinc-800'
            }`}
          >
            &gt; "High-Performance TypeScript Web Applications, Mathematical Design Systems &amp; Edge Scaling."
          </p>
          <p className="text-[11px] text-zinc-500 mt-2">
            NEXT.JS 15 • REACT 19 • TYPESCRIPT 5.8 • FIGMA 5.0 • TAILWIND CSS • WEBRTC • PRISMA
          </p>
        </div>

        {/* Bottom copyright & socials */}
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-zinc-800/80 text-[11px] text-zinc-500">
          <div>
            © {new Date().getFullYear()} TP x STUDIO. ALL RIGHTS RESERVED.
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://discord.gg/tpxstudio"
              target="_blank"
              rel="noopener noreferrer"
              onClick={playClickSound}
              className="hover:text-indigo-400 transition-colors flex items-center gap-1 font-bold text-indigo-400"
            >
              <span>DISCORD COMMUNITY</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
