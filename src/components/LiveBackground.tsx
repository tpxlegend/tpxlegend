import React, { useEffect, useRef } from 'react';

interface LiveBackgroundProps {
  isDarkMode: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseSize: number;
  size: number;
  color: string;
  alpha: number;
  baseAlpha: number;
  isDiamond: boolean;
  angle: number;
  rotSpeed: number;
  pulsePhase: number;
}

interface InteractiveRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
}

export const LiveBackground: React.FC<LiveBackgroundProps> = ({ isDarkMode }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; targetX: number; targetY: number; active: boolean }>({
    x: -1000,
    y: -1000,
    targetX: -1000,
    targetY: -1000,
    active: false,
  });

  const ripplesRef = useRef<InteractiveRipple[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);
      initParticles();
    };

    // Color palettes
    const darkPalette = [
      '#6366F1', // Indigo
      '#00F0FF', // Cyan
      '#A855F7', // Purple
      '#EC4899', // Pink
      '#38BDF8', // Sky
    ];
    const lightPalette = [
      '#4F46E5', // Deep Indigo
      '#0284C7', // Sky Blue
      '#7C3AED', // Violet
      '#059669', // Emerald
      '#D946EF', // Fuchsia
    ];
    const palette = isDarkMode ? darkPalette : lightPalette;

    let particles: Particle[] = [];
    const count = Math.floor(Math.min(Math.max((width * height) / 32000, 24), 48));

    const initParticles = () => {
      particles = [];
      for (let i = 0; i < count; i++) {
        const baseSize = Math.random() * 2 + 1;
        const isDiamond = Math.random() > 0.65;
        const baseAlpha = Math.random() * 0.4 + 0.2;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          baseSize,
          size: baseSize,
          color: palette[Math.floor(Math.random() * palette.length)],
          alpha: baseAlpha,
          baseAlpha,
          isDiamond,
          angle: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.02,
          pulsePhase: Math.random() * Math.PI * 2,
        });
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });

    let lastMove = 0;
    const handleMouseMove = (e: MouseEvent) => {
      const now = performance.now();
      if (now - lastMove < 14) return;
      lastMove = now;
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
      mouseRef.current.targetX = -1000;
      mouseRef.current.targetY = -1000;
    };

    const handleClick = (e: MouseEvent) => {
      // Add dynamic cosmic ripple on click
      ripplesRef.current.push({
        x: e.clientX,
        y: e.clientY,
        radius: 4,
        maxRadius: 180,
        alpha: 0.6,
        color: isDarkMode ? '#00F0FF' : '#6366F1',
      });
      if (ripplesRef.current.length > 5) {
        ripplesRef.current.shift();
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave, { passive: true });
    window.addEventListener('click', handleClick, { passive: true });

    let isRunning = true;
    const onVisibilityChange = () => {
      if (document.hidden) {
        isRunning = false;
      } else {
        isRunning = true;
        animationFrameId = requestAnimationFrame(render);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const connectionDist = 125;
    const connectionDistSq = connectionDist * connectionDist;
    let time = 0;

    const render = () => {
      if (!isRunning) return;
      time += 0.016;

      ctx.clearRect(0, 0, width, height);

      // Smooth mouse position lerp
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.1;
      mouse.y += (mouse.targetY - mouse.y) * 0.1;

      // 1. Draw Expanding Click Ripples
      for (let r = ripplesRef.current.length - 1; r >= 0; r--) {
        const ripple = ripplesRef.current[r];
        ripple.radius += 2.5;
        ripple.alpha = (1 - ripple.radius / ripple.maxRadius) * 0.45;

        if (ripple.radius >= ripple.maxRadius || ripple.alpha <= 0) {
          ripplesRef.current.splice(r, 1);
          continue;
        }

        ctx.save();
        ctx.strokeStyle = ripple.color;
        ctx.globalAlpha = Math.max(0, ripple.alpha);
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 2. Draw Constellation Filament Strands
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distSq = dx * dx + dy * dy;

          if (distSq < connectionDistSq) {
            const factor = 1 - distSq / connectionDistSq;
            const lineAlpha = factor * (isDarkMode ? 0.14 : 0.08);
            
            // Gradient filament
            const grad = ctx.createLinearGradient(
              particles[i].x,
              particles[i].y,
              particles[j].x,
              particles[j].y
            );
            grad.addColorStop(0, isDarkMode ? `rgba(99, 102, 241, ${lineAlpha})` : `rgba(79, 70, 229, ${lineAlpha})`);
            grad.addColorStop(1, isDarkMode ? `rgba(6, 182, 212, ${lineAlpha})` : `rgba(2, 132, 199, ${lineAlpha})`);

            ctx.strokeStyle = grad;
            ctx.lineWidth = 0.8 * factor + 0.2;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // 3. Mouse Interactive Filaments (attach strands to cursor when active)
      if (mouse.active) {
        const mouseRadius = 140;
        const mouseRadiusSq = mouseRadius * mouseRadius;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const mdx = p.x - mouse.x;
          const mdy = p.y - mouse.y;
          const mDistSq = mdx * mdx + mdy * mdy;

          if (mDistSq < mouseRadiusSq && mDistSq > 0) {
            const mDist = Math.sqrt(mDistSq);
            const mFactor = 1 - mDist / mouseRadius;
            
            // Draw interactive filament to cursor
            ctx.save();
            ctx.strokeStyle = isDarkMode
              ? `rgba(0, 240, 255, ${mFactor * 0.22})`
              : `rgba(99, 102, 241, ${mFactor * 0.16})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
            ctx.restore();

            // Gentle orbital/repulsion physics
            const force = mFactor * 1.8;
            p.x += (mdx / mDist) * force;
            p.y += (mdy / mDist) * force;
          }
        }
      }

      // 4. Update & Draw Particles / Diamonds
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.angle += p.rotSpeed;
        p.pulsePhase += 0.03;
        
        // Gentle breathing size
        const sizePulse = Math.sin(p.pulsePhase) * 0.4;
        p.size = Math.max(0.5, p.baseSize + sizePulse);
        p.alpha = Math.max(0.1, p.baseAlpha + Math.sin(p.pulsePhase * 0.8) * 0.1);

        p.x += p.vx;
        p.y += p.vy;

        // Screen wrap
        if (p.x < -15) p.x = width + 15;
        if (p.x > width + 15) p.x = -15;
        if (p.y < -15) p.y = height + 15;
        if (p.y > height + 15) p.y = -15;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;

        if (p.isDiamond) {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          const dSize = p.size * 1.8;
          ctx.beginPath();
          ctx.moveTo(0, -dSize);
          ctx.lineTo(dSize, 0);
          ctx.lineTo(0, dSize);
          ctx.lineTo(-dSize, 0);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('click', handleClick);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [isDarkMode]);

  return (
    <div
      id="live-canvas-background-root"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Dynamic Animated Ambient Aurora Orbs */}
      <div
        className={`absolute -top-32 -left-32 w-[550px] h-[550px] rounded-full blur-[140px] pointer-events-none animate-pulse-slow transition-opacity duration-1000 ${
          isDarkMode ? 'bg-indigo-600/25' : 'bg-indigo-300/30'
        }`}
      />
      <div
        className={`absolute top-1/3 -right-32 w-[500px] h-[500px] rounded-full blur-[160px] pointer-events-none animate-pulse-slow transition-opacity duration-1000 delay-1000 ${
          isDarkMode ? 'bg-cyan-500/20' : 'bg-cyan-300/25'
        }`}
      />
      <div
        className={`absolute -bottom-32 left-1/4 w-[600px] h-[600px] rounded-full blur-[150px] pointer-events-none animate-pulse-slow transition-opacity duration-1000 delay-700 ${
          isDarkMode ? 'bg-purple-600/20' : 'bg-purple-300/25'
        }`}
      />

      {/* Interactive Constellation & Quantum Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />

      {/* Subtle Digital Blueprint Horizon Grid Overlay */}
      <div
        className={`absolute inset-0 opacity-[0.03] pointer-events-none ${
          isDarkMode
            ? 'bg-[radial-gradient(#00F0FF_1px,transparent_1px)]'
            : 'bg-[radial-gradient(#4F46E5_1px,transparent_1px)]'
        } [background-size:40px_40px]`}
      />
    </div>
  );
};
