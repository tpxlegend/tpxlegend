import React, { useEffect, useRef, useState } from 'react';

interface LiveBackgroundProps {
  isDarkMode: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  baseSize: number;
  color: string;
  alpha: number;
  pulseSpeed: number;
  pulseVal: number;
  isCube: boolean;
  angle: number;
  rotSpeed: number;
}

interface GlowingOrb {
  x: number;
  y: number;
  radius: number;
  color: string;
  vx: number;
  vy: number;
  targetX: number;
  targetY: number;
  phase: number;
}

export const LiveBackground: React.FC<LiveBackgroundProps> = ({ isDarkMode }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -1000,
    y: -1000,
    active: false,
  });
  const [bgMode, setBgMode] = useState<'cyber-mesh' | 'aurora' | 'deep-space'>('cyber-mesh');
  const [isControlsVisible, setIsControlsVisible] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // High DPI Canvas Scaling
    const handleResize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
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
      '#00F0FF', // Electric Cyan
      '#FF2E93', // Neon Magenta
      '#818CF8', // Indigo
      '#00D2FF', // Deep Sky Cyan
      '#C084FC', // Purple
      '#38BDF8', // Light Blue
    ];

    const lightPalette = [
      '#0284C7', // Sky Blue
      '#6366F1', // Indigo
      '#EC4899', // Pink
      '#0D9488', // Teal
      '#8B5CF6', // Purple
    ];

    const palette = isDarkMode ? darkPalette : lightPalette;

    let particles: Particle[] = [];
    const particleCount = Math.floor(Math.min(Math.max((width * height) / 18000, 35), 85));

    // Aurora Orbs
    const orbs: GlowingOrb[] = [
      {
        x: width * 0.25,
        y: height * 0.3,
        radius: Math.min(width, height) * 0.35,
        color: isDarkMode ? 'rgba(99, 102, 241, 0.12)' : 'rgba(99, 102, 241, 0.06)',
        vx: 0.3,
        vy: 0.2,
        targetX: width * 0.3,
        targetY: height * 0.4,
        phase: 0,
      },
      {
        x: width * 0.75,
        y: height * 0.6,
        radius: Math.min(width, height) * 0.4,
        color: isDarkMode ? 'rgba(0, 240, 255, 0.08)' : 'rgba(6, 182, 212, 0.05)',
        vx: -0.25,
        vy: 0.15,
        targetX: width * 0.7,
        targetY: height * 0.5,
        phase: Math.PI / 2,
      },
      {
        x: width * 0.5,
        y: height * 0.8,
        radius: Math.min(width, height) * 0.38,
        color: isDarkMode ? 'rgba(255, 46, 147, 0.07)' : 'rgba(236, 72, 153, 0.04)',
        vx: 0.15,
        vy: -0.3,
        targetX: width * 0.55,
        targetY: height * 0.7,
        phase: Math.PI,
      },
    ];

    const initParticles = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        const baseSize = Math.random() * 2.5 + 1.2;
        const isCube = Math.random() > 0.65;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.65,
          vy: (Math.random() - 0.5) * 0.65,
          size: baseSize,
          baseSize,
          color: palette[Math.floor(Math.random() * palette.length)],
          alpha: Math.random() * 0.5 + 0.2,
          pulseSpeed: Math.random() * 0.03 + 0.01,
          pulseVal: Math.random() * Math.PI * 2,
          isCube,
          angle: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.02,
        });
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Mouse Tracking with smooth fade out
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    // Scanline & Laser Sweep coordinate
    let scanlineY = 0;
    const scanlineSpeed = 1.2;

    // Render Loop
    let time = 0;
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

    const render = () => {
      if (!isRunning) return;
      time += 0.015;

      ctx.clearRect(0, 0, width, height);

      // 1. Draw Aurora Fluid Glowing Orbs
      orbs.forEach((orb) => {
        orb.phase += 0.008;
        const currentX = orb.x + Math.sin(orb.phase) * 60;
        const currentY = orb.y + Math.cos(orb.phase * 0.8) * 45;

        const gradient = ctx.createRadialGradient(
          currentX,
          currentY,
          0,
          currentX,
          currentY,
          orb.radius
        );
        gradient.addColorStop(0, orb.color);
        gradient.addColorStop(1, 'rgba(0,0,0,0)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(currentX, currentY, orb.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // 2. Draw Subtle Cyber Scan Laser
      scanlineY = (scanlineY + scanlineSpeed) % (height + 200);
      if (scanlineY < height) {
        const scanGrad = ctx.createLinearGradient(0, scanlineY - 60, 0, scanlineY + 60);
        const scanColor = isDarkMode ? 'rgba(0, 240, 255, ' : 'rgba(2, 132, 199, ';
        scanGrad.addColorStop(0, `${scanColor}0)`);
        scanGrad.addColorStop(0.5, `${scanColor}0.025)`);
        scanGrad.addColorStop(1, `${scanColor}0)`);

        ctx.fillStyle = scanGrad;
        ctx.fillRect(0, scanlineY - 60, width, 120);

        // Thin central beam
        ctx.strokeStyle = `${scanColor}0.07)`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, scanlineY);
        ctx.lineTo(width, scanlineY);
        ctx.stroke();
      }

      // 3. Connect Particles with Proximity Energy Lines
      const connectionDist = Math.min(width, height) > 768 ? 140 : 95;
      const connectionDistSq = connectionDist * connectionDist;

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distSq = dx * dx + dy * dy;

          if (distSq < connectionDistSq) {
            const dist = Math.sqrt(distSq);
            const lineAlpha = (1 - dist / connectionDist) * (isDarkMode ? 0.16 : 0.1);

            ctx.strokeStyle = isDarkMode
              ? `rgba(0, 210, 255, ${lineAlpha})`
              : `rgba(99, 102, 241, ${lineAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // 4. Update & Draw Particles (Dots & Voxel Mini-Cubes)
      const mouse = mouseRef.current;
      const mouseInfluenceRadius = 160;

      particles.forEach((p) => {
        p.pulseVal += p.pulseSpeed;
        const dynamicAlpha = p.alpha + Math.sin(p.pulseVal) * 0.15;
        p.angle += p.rotSpeed;

        // Mouse Repulsion & Magnetic Swirl
        if (mouse.active) {
          const mdx = p.x - mouse.x;
          const mdy = p.y - mouse.y;
          const mDist = Math.sqrt(mdx * mdx + mdy * mdy);

          if (mDist < mouseInfluenceRadius && mDist > 0) {
            const force = (1 - mDist / mouseInfluenceRadius) * 2.2;
            p.x += (mdx / mDist) * force;
            p.y += (mdy / mDist) * force;

            // Draw reactive mouse line to nearby particles
            const mouseLineAlpha = (1 - mDist / mouseInfluenceRadius) * (isDarkMode ? 0.28 : 0.18);
            ctx.strokeStyle = `rgba(255, 46, 147, ${mouseLineAlpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
          }
        }

        // Standard Movement
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around boundaries smoothly
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;

        ctx.save();
        ctx.globalAlpha = Math.max(0.05, Math.min(1, dynamicAlpha));

        if (p.isCube) {
          // Voxel Pixel Cube (TP x STUDIO Identity)
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.fillStyle = p.color;
          const cubeSize = p.size * 2.2;
          ctx.fillRect(-cubeSize / 2, -cubeSize / 2, cubeSize, cubeSize);

          // Subtle glowing border
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 0.5;
          ctx.strokeRect(-cubeSize / 2, -cubeSize / 2, cubeSize, cubeSize);
        } else {
          // Circular Energy Node
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();

          // Particle outer atmospheric halo
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = dynamicAlpha * 0.25;
          ctx.fill();
        }

        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [isDarkMode, bgMode]);

  return (
    <div
      id="live-canvas-background-root"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* HTML5 Dynamic Particle & Cyber Aurora Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block"
      />

      {/* Cyberpunk Grid Crosshair Overlay */}
      <div
        className={`absolute inset-0 opacity-[0.035] pointer-events-none ${
          isDarkMode
            ? 'bg-[radial-gradient(#00F0FF_1px,transparent_1px)]'
            : 'bg-[radial-gradient(#0284C7_1px,transparent_1px)]'
        } [background-size:40px_40px]`}
      />

      {/* Subtle Vignette Edge Shading */}
      <div
        className={`absolute inset-0 pointer-events-none ${
          isDarkMode
            ? 'bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(9,9,11,0.65)_100%)]'
            : 'bg-[radial-gradient(ellipse_at_center,transparent_60%,rgba(244,244,245,0.5)_100%)]'
        }`}
      />
    </div>
  );
};
