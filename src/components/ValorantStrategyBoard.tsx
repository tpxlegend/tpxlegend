import React, { useState, useRef, useEffect } from 'react';
import { Play, RotateCcw, Shield, Swords, Sparkles, MessageSquare } from 'lucide-react';
import { playClickSound, playPopSound } from '../utils/audio';

interface AgentToken {
  id: string;
  name: string;
  role: 'Duelist' | 'Initiator' | 'Controller' | 'Sentinel';
  color: string;
  x: number;
  y: number;
  label: string;
}

const INITIAL_AGENTS: AgentToken[] = [
  { id: '1', name: 'Jett', role: 'Duelist', color: '#38bdf8', x: 25, y: 70, label: 'Entry' },
  { id: '2', name: 'Sova', role: 'Initiator', color: '#3b82f6', x: 20, y: 85, label: 'Dart' },
  { id: '3', name: 'Omen', role: 'Controller', color: '#818cf8', x: 45, y: 75, label: 'Smoke' },
  { id: '4', name: 'Killjoy', role: 'Sentinel', color: '#facc15', x: 15, y: 60, label: 'Flank' },
  { id: '5', name: 'Reyna', role: 'Duelist', color: '#ec4899', x: 35, y: 80, label: 'Refrag' },
];

export default function ValorantStrategyBoard() {
  const [agents, setAgents] = useState<AgentToken[]>(INITIAL_AGENTS);
  const [selectedAgent, setSelectedAgent] = useState<string | null>('1');
  const [activeSite, setActiveSite] = useState<'A' | 'B' | 'Mid'>('A');
  const [isSimulating, setIsSimulating] = useState(false);
  const [coachNote, setCoachNote] = useState<string>(
    'Coach Tier-1: Execute A-Split. Omen smokes Heaven & Screens; Jett dashes front site on Sova recon contact.'
  );
  const canvasRef = useRef<HTMLDivElement>(null);

  const handleReset = () => {
    playPopSound();
    setAgents(INITIAL_AGENTS);
    setIsSimulating(false);
    setCoachNote('Coach Tier-1: Board reset. Select target site or drag agent tokens to orchestrate execution.');
  };

  const handleSimulate = () => {
    playClickSound();
    setIsSimulating(true);
    setCoachNote('Executing strategy: Jett dashing onto Site A generator, Sova dart active, Omen smoke deployed at Heaven.');

    // Animate tokens forward to execute
    setAgents([
      { id: '1', name: 'Jett', role: 'Duelist', color: '#38bdf8', x: 70, y: 25, label: 'On Site' },
      { id: '2', name: 'Sova', role: 'Initiator', color: '#3b82f6', x: 45, y: 45, label: 'Post-Plant' },
      { id: '3', name: 'Omen', role: 'Controller', color: '#818cf8', x: 60, y: 40, label: 'Cover' },
      { id: '4', name: 'Killjoy', role: 'Sentinel', color: '#facc15', x: 30, y: 65, label: 'Turret Lock' },
      { id: '5', name: 'Reyna', role: 'Duelist', color: '#ec4899', x: 65, y: 35, label: 'Trade Kill' },
    ]);
  };

  const handleDrag = (id: string, e: React.MouseEvent<HTMLDivElement>) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const xPercent = Math.max(5, Math.min(95, ((e.clientX - rect.left) / rect.width) * 100));
    const yPercent = Math.max(5, Math.min(95, ((e.clientY - rect.top) / rect.height) * 100));

    setAgents((prev) =>
      prev.map((agent) => (agent.id === id ? { ...agent, x: xPercent, y: yPercent } : agent))
    );
  };

  return (
    <div className="w-full bg-[#0a0a0f] text-zinc-100 rounded-2xl border border-zinc-800 p-4 sm:p-6 overflow-hidden flex flex-col gap-4">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-zinc-800/80">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-rose-500 animate-pulse" />
          <span className="text-xs font-mono font-bold text-rose-400 uppercase tracking-wider">
            Elevate Tactical VOD & Strategy Board
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center bg-zinc-900 rounded-lg p-1 border border-zinc-800 text-xs font-mono">
            {(['A', 'Mid', 'B'] as const).map((site) => (
              <button
                key={site}
                onClick={() => {
                  playPopSound();
                  setActiveSite(site);
                }}
                className={`px-2.5 py-1 rounded-md transition-colors ${
                  activeSite === site
                    ? 'bg-rose-500/20 text-rose-300 font-bold border border-rose-500/40'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Site {site}
              </button>
            ))}
          </div>

          <button
            onClick={handleSimulate}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold shadow-md shadow-rose-600/30 transition-all cursor-pointer"
          >
            <Play className="w-3 h-3" />
            <span>Execute Strat</span>
          </button>

          <button
            onClick={handleReset}
            className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs transition-colors cursor-pointer"
            title="Reset Board"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Interactive Minimap Area */}
      <div
        ref={canvasRef}
        className="relative w-full h-72 sm:h-80 bg-zinc-950 rounded-xl border border-zinc-800/80 overflow-hidden select-none"
        style={{
          backgroundImage: `
            radial-gradient(circle at 75% 30%, rgba(244, 63, 94, 0.15) 0%, transparent 40%),
            radial-gradient(circle at 25% 80%, rgba(56, 189, 248, 0.1) 0%, transparent 40%),
            linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 100% 100%, 24px 24px, 24px 24px',
        }}
      >
        {/* Site markers */}
        <div className="absolute top-6 right-12 px-3 py-1 rounded border border-rose-500/40 bg-rose-950/40 text-rose-400 font-mono text-xs font-bold">
          [SITE A] Plant Zone
        </div>
        <div className="absolute top-1/2 right-1/2 translate-x-1/2 -translate-y-1/2 px-2.5 py-0.5 rounded border border-amber-500/30 bg-amber-950/20 text-amber-400 font-mono text-[10px]">
          [MID COURTYARD]
        </div>
        <div className="absolute top-6 left-12 px-3 py-1 rounded border border-cyan-500/40 bg-cyan-950/40 text-cyan-400 font-mono text-xs font-bold">
          [SITE B] Defend
        </div>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded border border-indigo-500/30 bg-indigo-950/20 text-indigo-400 font-mono text-[10px]">
          [ATTACKER SPAWN]
        </div>

        {/* Tactical execution line */}
        {isSimulating && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <line
              x1="25%"
              y1="70%"
              x2="70%"
              y2="25%"
              stroke="#f43f5e"
              strokeWidth="2"
              strokeDasharray="4 4"
              className="animate-pulse"
            />
            <line
              x1="45%"
              y1="75%"
              x2="60%"
              y2="40%"
              stroke="#818cf8"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
          </svg>
        )}

        {/* Draggable Agent Tokens */}
        {agents.map((agent) => {
          const isSelected = selectedAgent === agent.id;
          return (
            <div
              key={agent.id}
              onClick={() => {
                playPopSound();
                setSelectedAgent(agent.id);
              }}
              onMouseDown={(e) => {
                const moveHandler = (moveEvent: MouseEvent) => {
                  if (!canvasRef.current) return;
                  const rect = canvasRef.current.getBoundingClientRect();
                  const xPercent = Math.max(5, Math.min(95, ((moveEvent.clientX - rect.left) / rect.width) * 100));
                  const yPercent = Math.max(5, Math.min(95, ((moveEvent.clientY - rect.top) / rect.height) * 100));
                  setAgents((prev) =>
                    prev.map((a) => (a.id === agent.id ? { ...a, x: xPercent, y: yPercent } : a))
                  );
                };
                const upHandler = () => {
                  window.removeEventListener('mousemove', moveHandler);
                  window.removeEventListener('mouseup', upHandler);
                };
                window.addEventListener('mousemove', moveHandler);
                window.addEventListener('mouseup', upHandler);
              }}
              onTouchStart={(e) => {
                const moveHandler = (moveEvent: TouchEvent) => {
                  if (!canvasRef.current || !moveEvent.touches[0]) return;
                  const rect = canvasRef.current.getBoundingClientRect();
                  const touch = moveEvent.touches[0];
                  const xPercent = Math.max(5, Math.min(95, ((touch.clientX - rect.left) / rect.width) * 100));
                  const yPercent = Math.max(5, Math.min(95, ((touch.clientY - rect.top) / rect.height) * 100));
                  setAgents((prev) =>
                    prev.map((a) => (a.id === agent.id ? { ...a, x: xPercent, y: yPercent } : a))
                  );
                };
                const upHandler = () => {
                  window.removeEventListener('touchmove', moveHandler);
                  window.removeEventListener('touchend', upHandler);
                };
                window.addEventListener('touchmove', moveHandler, { passive: true });
                window.addEventListener('touchend', upHandler);
              }}
              style={{
                left: `${agent.x}%`,
                top: `${agent.y}%`,
                transform: 'translate(-50%, -50%)',
              }}
              className={`absolute cursor-grab active:cursor-grabbing transition-shadow duration-150 flex flex-col items-center group z-10`}
            >
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs shadow-lg transition-transform ${
                  isSelected ? 'scale-110 ring-2 ring-white ring-offset-2 ring-offset-black' : 'group-hover:scale-105'
                }`}
                style={{
                  backgroundColor: agent.color,
                  color: '#000',
                }}
              >
                {agent.name.slice(0, 2).toUpperCase()}
              </div>
              <span className="text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-black/80 text-white mt-1 whitespace-nowrap">
                {agent.name} • {agent.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Bottom Coach Feedback Box */}
      <div className="flex items-start gap-3 p-3 rounded-xl bg-zinc-900/90 border border-zinc-800 text-xs text-zinc-300">
        <MessageSquare className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
        <div className="flex-1 font-mono leading-relaxed">
          <span className="font-bold text-rose-400 mr-2">[Live Coach Feedback]:</span>
          {coachNote}
        </div>
      </div>
    </div>
  );
}
