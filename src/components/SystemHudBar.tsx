import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Terminal, Cpu, Activity, Clock, ShieldCheck, Wifi } from 'lucide-react';

interface SystemHudBarProps {
  isDarkMode: boolean;
  activeSection: string;
}

export default function SystemHudBar({ isDarkMode, activeSection }: SystemHudBarProps) {
  const [timeStr, setTimeStr] = useState('');
  const [fps, setFps] = useState(60);
  const [lat, setLat] = useState(14);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const istTime = now.toLocaleTimeString('en-US', {
        timeZone: 'Asia/Kolkata',
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      setTimeStr(`${istTime} IST`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Smooth FPS simulation
  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    let animId: number;

    const calcFps = () => {
      frameCount++;
      const now = performance.now();
      if (now - lastTime >= 1000) {
        setFps(Math.min(60, Math.round((frameCount * 1000) / (now - lastTime))));
        frameCount = 0;
        lastTime = now;
        setLat(Math.floor(10 + Math.random() * 8));
      }
      animId = requestAnimationFrame(calcFps);
    };

    animId = requestAnimationFrame(calcFps);
    return () => cancelAnimationFrame(animId);
  }, []);

  const sectionIndexMap: Record<string, string> = {
    hero: '00 // INIT',
    about: '01 // ORIGIN',
    projects: '02 // DEPLOYMENTS',
    experience: '03 // TRAJECTORY',
    skills: '04 // ARSENAL',
    playground: '05 // ENGINE',
    guestbook: '06 // TRANSMISSIONS',
    contact: '07 // DISPATCH',
  };

  return (
    <div
      id="system-hud-bar"
      className={`w-full border-b text-[10px] sm:text-[11px] font-mono select-none px-3 sm:px-6 py-1.5 flex items-center justify-between transition-colors z-30 relative ${
        isDarkMode
          ? 'bg-[#060608]/90 border-zinc-800/80 text-zinc-400 backdrop-blur-md'
          : 'bg-zinc-100/90 border-zinc-300/80 text-zinc-600 backdrop-blur-md'
      }`}
    >
      {/* Left Telemetry: Coordinates & Status */}
      <div className="flex items-center gap-3 sm:gap-6">
        <div className="flex items-center gap-1.5 font-bold text-emerald-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          <span className="truncate">SYS_READY [200 OK]</span>
        </div>

        <div className="hidden md:flex items-center gap-1.5 text-zinc-400">
          <Terminal className="w-3 h-3 text-indigo-400" />
          <span>LOC: 28°36'N 77°12'E [NDLS]</span>
        </div>

        <div className="hidden lg:flex items-center gap-1.5 text-zinc-400">
          <span>BUILD: v2.4.2</span>
          <span className="text-zinc-600">#8f92a1c</span>
        </div>
      </div>

      {/* Center: Current Section HUD State */}
      <div className="flex items-center gap-2 font-semibold">
        <span className="text-indigo-400 font-bold">
          {sectionIndexMap[activeSection] || 'SYS // MONITOR'}
        </span>
      </div>

      {/* Right Telemetry: FPS, Latency, Local IST Time */}
      <div className="flex items-center gap-3 sm:gap-5">
        <div className="hidden sm:flex items-center gap-1 text-zinc-400">
          <Activity className="w-3 h-3 text-cyan-400" />
          <span>{fps} FPS</span>
        </div>

        <div className="hidden sm:flex items-center gap-1 text-zinc-400">
          <Wifi className="w-3 h-3 text-emerald-400" />
          <span>{lat}ms</span>
        </div>

        <div className="flex items-center gap-1.5 font-bold text-zinc-300">
          <Clock className="w-3 h-3 text-indigo-400" />
          <span>{timeStr || '12:00:00 IST'}</span>
        </div>
      </div>
    </div>
  );
}
