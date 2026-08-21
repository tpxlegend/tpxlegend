import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, RefreshCw, Magnet, Waves, Flame, Terminal, Play, Cpu, Zap } from 'lucide-react';
import { playClickSound, playPopSound, playBlipSound } from '../utils/audio';
import { KineticHeading, ScrambleText } from './TextAnimations';

interface InteractivePlaygroundProps {
  isDarkMode: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
}

export default function InteractivePlayground({ isDarkMode }: InteractivePlaygroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [physicsMode, setPhysicsMode] = useState<'gravity' | 'nebula' | 'vortex'>('nebula');
  const [fps, setFps] = useState<number>(60);
  const [particleCount, setParticleCount] = useState<number>(90);
  const mouseRef = useRef<{ x: number; y: number; isDown: boolean }>({ x: -100, y: -100, isDown: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let lastTime = performance.now();
    let frameCounter = 0;

    // Resize canvas
    const updateSize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    updateSize();
    window.addEventListener('resize', updateSize);

    const colors = ['#6366f1', '#a855f7', '#ec4899', '#38bdf8', '#34d399', '#f59e0b'];

    // Initialize particles
    const particles: Particle[] = [];
    const createParticle = (x?: number, y?: number): Particle => {
      const rect = canvas.getBoundingClientRect();
      const posX = x !== undefined ? x : Math.random() * rect.width;
      const posY = y !== undefined ? y : Math.random() * rect.height;
      return {
        x: posX,
        y: posY,
        vx: (Math.random() - 0.5) * 2.5,
        vy: (Math.random() - 0.5) * 2.5,
        radius: Math.random() * 3 + 1.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.7 + 0.3,
        life: 0,
        maxLife: Math.random() * 300 + 200,
      };
    };

    for (let i = 0; i < particleCount; i++) {
      particles.push(createParticle());
    }

    const render = (time: number) => {
      frameCounter++;
      if (time - lastTime >= 1000) {
        setFps(Math.min(60, Math.round((frameCounter * 1000) / (time - lastTime))));
        frameCounter = 0;
        lastTime = time;
      }

      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);

      const mouse = mouseRef.current;

      // Update & Draw particles
      particles.forEach((p, index) => {
        p.life++;
        if (p.life > p.maxLife) {
          particles[index] = createParticle();
          return;
        }

        // Apply physics mode
        if (physicsMode === 'gravity') {
          p.vy += 0.08;
          if (p.y + p.radius > rect.height) {
            p.y = rect.height - p.radius;
            p.vy *= -0.7;
          }
          if (p.x < 0 || p.x > rect.width) p.vx *= -1;
        } else if (physicsMode === 'vortex') {
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;
          const dx = centerX - p.x;
          const dy = centerY - p.y;
          const dist = Math.hypot(dx, dy);
          const angle = Math.atan2(dy, dx);
          p.vx += Math.cos(angle + Math.PI / 2) * 0.25 + (dx / dist) * 0.05;
          p.vy += Math.sin(angle + Math.PI / 2) * 0.25 + (dy / dist) * 0.05;
          p.vx *= 0.98;
          p.vy *= 0.98;
        } else {
          // Nebula Brownian drift
          p.vx += (Math.random() - 0.5) * 0.1;
          p.vy += (Math.random() - 0.5) * 0.1;
          p.vx *= 0.99;
          p.vy *= 0.99;
        }

        // Mouse interaction
        if (mouse.x > 0 && mouse.y > 0) {
          const mdx = mouse.x - p.x;
          const mdy = mouse.y - p.y;
          const mDist = Math.hypot(mdx, mdy);
          if (mDist < 120) {
            const force = (120 - mDist) / 120;
            if (mouse.isDown) {
              // Attraction
              p.vx += (mdx / mDist) * force * 1.5;
              p.vy += (mdy / mDist) * force * 1.5;
            } else {
              // Repulsion
              p.vx -= (mdx / mDist) * force * 1.2;
              p.vy -= (mdy / mDist) * force * 1.2;
            }
          }
        }

        p.x += p.vx;
        p.y += p.vy;

        // Draw connections
        for (let j = index + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const cdx = p.x - p2.x;
          const cdy = p.y - p2.y;
          const cDist = Math.hypot(cdx, cdy);
          if (cDist < 65) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${(1 - cDist / 65) * 0.25})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha * (1 - p.life / p.maxLife);
        ctx.fill();
        ctx.globalAlpha = 1.0;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', updateSize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [physicsMode, particleCount]);

  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    mouseRef.current.x = e.clientX - rect.left;
    mouseRef.current.y = e.clientY - rect.top;
  };

  const handleCanvasTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || !e.touches[0]) return;
    const rect = canvas.getBoundingClientRect();
    mouseRef.current.x = e.touches[0].clientX - rect.left;
    mouseRef.current.y = e.touches[0].clientY - rect.top;
  };

  const handleCanvasTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || !e.touches[0]) return;
    const rect = canvas.getBoundingClientRect();
    mouseRef.current.x = e.touches[0].clientX - rect.left;
    mouseRef.current.y = e.touches[0].clientY - rect.top;
    mouseRef.current.isDown = true;
    playBlipSound();
  };

  const handleCanvasTouchEnd = () => {
    mouseRef.current.isDown = false;
    mouseRef.current.x = -100;
    mouseRef.current.y = -100;
  };

  const handleCanvasMouseDown = () => {
    mouseRef.current.isDown = true;
    playBlipSound();
  };

  const handleCanvasMouseUp = () => {
    mouseRef.current.isDown = false;
  };

  const handleCanvasMouseLeave = () => {
    mouseRef.current.x = -100;
    mouseRef.current.y = -100;
  };

  return (
    <section id="playground" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      {/* Header */}
      <KineticHeading
        badgeCode="09"
        badgeLabel="CANVAS PHYSICS & PARTICLE ENGINE"
        title="Interactive Physics & Vector Simulator"
        subtitle="Live sub-frame canvas engine simulating 60fps gravity wells, magnetic vortexes, and Brownian motion vector fields."
        badgeColor="rose"
        isDarkMode={isDarkMode}
      />

      {/* Interactive Stage Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className={`p-4 sm:p-6 rounded-2xl border ${
          isDarkMode
            ? 'bg-zinc-950/85 border-zinc-800 text-zinc-100 shadow-2xl'
            : 'bg-white border-zinc-300 text-zinc-900 shadow-lg'
        }`}
      >
        {/* Controls Bar in Rigid Monospaced Design */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-4 border-b border-zinc-800 font-mono text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-zinc-400 mr-2">[MODE]:</span>
            <button
              onClick={() => {
                playClickSound();
                setPhysicsMode('nebula');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-colors cursor-pointer ${
                physicsMode === 'nebula'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-zinc-900 hover:bg-zinc-800 text-zinc-400 border border-zinc-800'
              }`}
            >
              <Waves className="w-3.5 h-3.5" />
              <span>NEBULA_DRIFT</span>
            </button>
            <button
              onClick={() => {
                playClickSound();
                setPhysicsMode('vortex');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-colors cursor-pointer ${
                physicsMode === 'vortex'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'bg-zinc-900 hover:bg-zinc-800 text-zinc-400 border border-zinc-800'
              }`}
            >
              <Magnet className="w-3.5 h-3.5" />
              <span>MAGNETIC_VORTEX</span>
            </button>
            <button
              onClick={() => {
                playClickSound();
                setPhysicsMode('gravity');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-colors cursor-pointer ${
                physicsMode === 'gravity'
                  ? 'bg-rose-600 text-white shadow-md'
                  : 'bg-zinc-900 hover:bg-zinc-800 text-zinc-400 border border-zinc-800'
              }`}
            >
              <Flame className="w-3.5 h-3.5" />
              <span>GRAVITY_WELL</span>
            </button>
          </div>

          {/* Telemetry readout */}
          <div className="flex items-center gap-2 text-[11px] text-zinc-400">
            <span className="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 flex items-center gap-1.5 text-emerald-400 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {fps} FPS
            </span>
            <span className="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800">
              {particleCount} NODES
            </span>
          </div>
        </div>

        {/* Canvas Element */}
        <div className="relative w-full h-80 sm:h-96 rounded-xl bg-[#060609] border border-zinc-800 overflow-hidden cursor-crosshair select-none font-mono">
          <canvas
            ref={canvasRef}
            onMouseMove={handleCanvasMouseMove}
            onMouseDown={handleCanvasMouseDown}
            onMouseUp={handleCanvasMouseUp}
            onMouseLeave={handleCanvasMouseLeave}
            onTouchStart={handleCanvasTouchStart}
            onTouchMove={handleCanvasTouchMove}
            onTouchEnd={handleCanvasTouchEnd}
            className="w-full h-full block"
          />

          <div className="absolute bottom-3 right-4 px-3 py-1 rounded-lg bg-black/80 border border-zinc-800 text-[10px] text-zinc-400 pointer-events-none">
            &gt; MOVE CURSOR TO REPEL // CLICK TO ATTRACT & WARP
          </div>
        </div>
      </motion.div>
    </section>
  );
}
