import React, { useState, useEffect, useRef } from 'react';
import { Volume2, Users, Send, Radio, MessageCircle, Move } from 'lucide-react';
import { playClickSound, playPopSound, playBlipSound } from '../utils/audio';

interface Peer {
  id: string;
  name: string;
  x: number;
  y: number;
  color: string;
  bubbleText?: string;
}

export default function ZentraSpatialCanvas() {
  const [userPos, setUserPos] = useState<{ x: number; y: number }>({ x: 180, y: 150 });
  const [userChat, setUserChat] = useState<string>('Hey team! Testing spatial audio 🎙️');
  const [inputMessage, setInputMessage] = useState('');
  const [peers, setPeers] = useState<Peer[]>([
    { id: 'peer-1', name: 'Elena (Design)', x: 340, y: 130, color: '#ec4899', bubbleText: 'Loving the new layout!' },
    { id: 'peer-2', name: 'Devon (Backend)', x: 120, y: 260, color: '#38bdf8', bubbleText: 'WebSocket sync is sub-30ms' },
  ]);
  const canvasRef = useRef<HTMLDivElement>(null);

  // Proximity calculation to nearest peer
  const getProximityMetrics = () => {
    let closestDist = Infinity;
    let closestPeer: Peer | null = null;

    peers.forEach((peer) => {
      const dist = Math.hypot(peer.x - userPos.x, peer.y - userPos.y);
      if (dist < closestDist) {
        closestDist = dist;
        closestPeer = peer;
      }
    });

    const maxAudioRange = 220; // px
    const volumePercent = Math.max(0, Math.min(100, Math.round((1 - closestDist / maxAudioRange) * 100)));

    return {
      closestDist: Math.round(closestDist),
      closestPeer,
      volumePercent: isNaN(volumePercent) ? 0 : volumePercent,
      inProximity: closestDist <= maxAudioRange,
    };
  };

  const { closestDist, closestPeer, volumePercent, inProximity } = getProximityMetrics();

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const step = 16;
      if (['ArrowUp', 'KeyW'].includes(e.code)) {
        setUserPos((p) => ({ ...p, y: Math.max(30, p.y - step) }));
        playBlipSound();
      } else if (['ArrowDown', 'KeyS'].includes(e.code)) {
        setUserPos((p) => ({ ...p, y: Math.min(270, p.y + step) }));
        playBlipSound();
      } else if (['ArrowLeft', 'KeyA'].includes(e.code)) {
        setUserPos((p) => ({ ...p, x: Math.max(30, p.x - step) }));
        playBlipSound();
      } else if (['ArrowRight', 'KeyD'].includes(e.code)) {
        setUserPos((p) => ({ ...p, x: Math.min(450, p.x + step) }));
        playBlipSound();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = Math.max(30, Math.min(rect.width - 30, e.clientX - rect.left));
    const y = Math.max(30, Math.min(rect.height - 30, e.clientY - rect.top));
    setUserPos({ x, y });
    playPopSound();
  };

  const handleCanvasTouch = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!canvasRef.current || !e.touches[0]) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const touch = e.touches[0];
    const x = Math.max(30, Math.min(rect.width - 30, touch.clientX - rect.left));
    const y = Math.max(30, Math.min(rect.height - 30, touch.clientY - rect.top));
    setUserPos({ x, y });
    playPopSound();
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;
    playClickSound();
    setUserChat(inputMessage.trim());
    setInputMessage('');
  };

  return (
    <div className="w-full bg-[#08080d] text-zinc-100 rounded-2xl border border-zinc-800 p-4 sm:p-6 flex flex-col gap-4 overflow-hidden">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-zinc-800/80">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-indigo-500 animate-pulse" />
          <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider">
            Zentra 2D Spatial Audio Metaverse Demo
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-300">
            <Users className="w-3.5 h-3.5 text-indigo-400" />
            3 Active in Room
          </span>
          <span
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md border ${
              inProximity
                ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                : 'bg-zinc-900 border-zinc-800 text-zinc-400'
            }`}
          >
            <Volume2 className="w-3.5 h-3.5" />
            {inProximity ? `Proximity Voice (${volumePercent}%)` : 'Out of range (0%)'}
          </span>
        </div>
      </div>

      {/* Interactive 2D Grid Stage */}
      <div
        ref={canvasRef}
        onClick={handleCanvasClick}
        onTouchStart={handleCanvasTouch}
        onTouchMove={handleCanvasTouch}
        className="relative w-full h-72 sm:h-80 bg-zinc-950 rounded-xl border border-zinc-800/80 overflow-hidden cursor-crosshair select-none"
        style={{
          backgroundImage: `
            radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.08) 0%, transparent 60%),
            linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 28px 28px, 28px 28px',
        }}
      >
        {/* Spatial Proximity Falloff Circle around user */}
        <div
          className="absolute rounded-full border border-indigo-500/30 bg-indigo-500/5 pointer-events-none transition-all duration-100 animate-pulse-slow"
          style={{
            left: `${userPos.x}px`,
            top: `${userPos.y}px`,
            width: '220px',
            height: '220px',
            transform: 'translate(-50%, -50%)',
          }}
        />

        {/* Room Furniture / Zones */}
        <div className="absolute top-4 left-6 px-3 py-1.5 rounded-lg border border-zinc-800 bg-zinc-900/60 text-zinc-400 text-[10px] font-mono pointer-events-none">
          🛋️ Lounge & Audio Zone
        </div>
        <div className="absolute bottom-4 right-6 px-3 py-1.5 rounded-lg border border-zinc-800 bg-zinc-900/60 text-zinc-400 text-[10px] font-mono pointer-events-none">
          💻 Whiteboard Podium
        </div>

        {/* Peers in room */}
        {peers.map((peer) => (
          <div
            key={peer.id}
            style={{
              left: `${peer.x}px`,
              top: `${peer.y}px`,
              transform: 'translate(-50%, -50%)',
            }}
            className="absolute flex flex-col items-center pointer-events-none transition-all duration-300"
          >
            {peer.bubbleText && (
              <div className="mb-1.5 px-2.5 py-1 rounded-lg bg-zinc-900/90 border border-zinc-700 text-zinc-200 text-[10px] font-medium shadow-md whitespace-nowrap animate-bounce">
                {peer.bubbleText}
              </div>
            )}
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs text-white shadow-lg ring-2 ring-white/20"
              style={{ backgroundColor: peer.color }}
            >
              {peer.name[0]}
            </div>
            <span className="text-[10px] font-mono text-zinc-400 mt-1">{peer.name}</span>
          </div>
        ))}

        {/* User's Avatar */}
        <div
          style={{
            left: `${userPos.x}px`,
            top: `${userPos.y}px`,
            transform: 'translate(-50%, -50%)',
          }}
          className="absolute flex flex-col items-center pointer-events-none transition-all duration-150 z-20"
        >
          {userChat && (
            <div className="mb-1.5 px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-[11px] font-medium shadow-lg whitespace-nowrap border border-indigo-400">
              {userChat}
            </div>
          )}
          <div className="relative">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center font-bold text-xs text-white shadow-xl ring-2 ring-indigo-300">
              YOU
            </div>
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 border-2 border-zinc-950 rounded-full" />
          </div>
          <span className="text-[10px] font-mono font-bold text-indigo-300 mt-1">Arnav (You)</span>
        </div>

        {/* Control hint overlay */}
        <div className="absolute bottom-3 left-3 flex items-center gap-2 px-2.5 py-1 rounded bg-black/70 text-zinc-400 text-[10px] font-mono pointer-events-none">
          <Move className="w-3 h-3" />
          Use WASD or Click anywhere to move avatar
        </div>
      </div>

      {/* Bottom Chat Bar */}
      <form onSubmit={handleSendMessage} className="flex items-center gap-2">
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          placeholder="Speak into the spatial room (Press Enter to send chat bubble)..."
          className="flex-1 px-3.5 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-indigo-500 font-mono"
        />
        <button
          type="submit"
          className="flex items-center gap-1 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md transition-colors cursor-pointer"
        >
          <Send className="w-3 h-3" />
          <span>Send</span>
        </button>
      </form>
    </div>
  );
}
