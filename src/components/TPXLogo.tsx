import React, { useState } from 'react';

interface TPXLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'hero';
  showText?: boolean;
  className?: string;
  glow?: boolean;
  animated?: boolean;
  customSrc?: string;
}

export const TPXLogo: React.FC<TPXLogoProps> = ({
  size = 'md',
  showText = true,
  className = '',
  glow = true,
  animated = true,
  customSrc = '/logo.png',
}) => {
  const [imgError, setImgError] = useState(false);

  // Dimensions mapping
  const sizeMap = {
    xs: { icon: 24, height: 24, textSize: 'text-sm' },
    sm: { icon: 32, height: 32, textSize: 'text-base' },
    md: { icon: 44, height: 44, textSize: 'text-xl' },
    lg: { icon: 60, height: 60, textSize: 'text-2xl' },
    xl: { icon: 84, height: 84, textSize: 'text-3xl' },
    '2xl': { icon: 120, height: 120, textSize: 'text-5xl' },
    hero: { icon: 160, height: 160, textSize: 'text-6xl' },
  };

  const currentSize = sizeMap[size] || sizeMap.md;

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Logo Container */}
      <div
        className="relative shrink-0 flex items-center justify-center"
        style={{ width: currentSize.icon, height: currentSize.icon }}
      >
        {/* Ambient Glow behind the logo */}
        {glow && (
          <div
            className="absolute inset-0 rounded-full blur-xl opacity-60 pointer-events-none transition-opacity"
            style={{
              background:
                'radial-gradient(circle, rgba(236,72,153,0.45) 0%, rgba(0,210,255,0.35) 60%, transparent 100%)',
            }}
          />
        )}

        {/* Primary Image: Render logo.png if available */}
        {!imgError ? (
          <img
            src={customSrc}
            alt="TP x STUDIO Logo"
            className={`w-full h-full object-contain relative z-10 drop-shadow-[0_0_12px_rgba(0,210,255,0.4)] ${
              animated ? 'hover:scale-105 transition-transform duration-300' : ''
            }`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
          />
        ) : (
          /* High-Fidelity Vector Fallback Emblem if logo.png is not yet present */
          <svg
            viewBox="0 0 500 500"
            className={`w-full h-full relative z-10 overflow-visible ${
              animated ? 'hover:scale-105 transition-transform duration-300' : ''
            }`}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="tpxPink" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FF2E93" />
                <stop offset="50%" stopColor="#E6007A" />
                <stop offset="100%" stopColor="#9C0868" />
              </linearGradient>

              <linearGradient id="tpxBlue" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00D2FF" />
                <stop offset="50%" stopColor="#0066FF" />
                <stop offset="100%" stopColor="#1E1066" />
              </linearGradient>

              <linearGradient id="tpxViolet" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#B300E6" />
                <stop offset="60%" stopColor="#660099" />
                <stop offset="100%" stopColor="#2A004D" />
              </linearGradient>

              <linearGradient id="tpxApex" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFA6D5" />
                <stop offset="50%" stopColor="#FF1493" />
                <stop offset="100%" stopColor="#CC0066" />
              </linearGradient>

              <linearGradient id="tpxRing" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00F0FF" />
                <stop offset="40%" stopColor="#00A8FF" />
                <stop offset="80%" stopColor="#0062FF" />
                <stop offset="100%" stopColor="#00E5FF" />
              </linearGradient>

              <filter id="ringGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="7" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Back facet */}
            <path d="M 250 80 L 390 380 L 250 335 Z" fill="url(#tpxViolet)" />
            {/* Front left facet */}
            <path d="M 250 80 L 110 380 L 250 335 Z" fill="url(#tpxBlue)" />
            {/* Top facet */}
            <path d="M 250 80 L 320 230 L 195 255 Z" fill="url(#tpxPink)" />
            {/* Prism highlight */}
            <path d="M 250 80 L 225 290 L 250 335 Z" fill="url(#tpxApex)" opacity="0.85" />

            {/* Voxel shards */}
            <rect x="180" y="145" width="22" height="22" rx="3" fill="#FF2E93" />
            <rect x="145" y="165" width="20" height="20" rx="3" fill="#FF1493" />
            <rect x="115" y="195" width="20" height="20" rx="3" fill="#D900A0" />
            <rect x="165" y="200" width="24" height="24" rx="3" fill="#FF33A8" />
            <rect x="130" y="225" width="22" height="22" rx="3" fill="#A833FF" />
            <rect x="98" y="235" width="18" height="18" rx="2" fill="#3B82F6" />
            <rect x="70" y="265" width="20" height="20" rx="3" fill="#0099FF" />
            <rect x="140" y="265" width="22" height="22" rx="3" fill="#0077FF" />
            <rect x="105" y="278" width="20" height="20" rx="3" fill="#00B4D8" />
            <rect x="78" y="300" width="18" height="18" rx="2" fill="#00F0FF" />
            <rect x="118" y="318" width="22" height="22" rx="3" fill="#0080FF" />

            {/* Orbital ring */}
            <path
              d="M 60 345 C 50 260, 135 170, 275 170 C 385 170, 460 215, 455 270 C 450 325, 350 385, 230 385 C 120 385, 65 335, 60 345 Z"
              fill="none"
              stroke="url(#tpxRing)"
              strokeWidth="28"
              strokeLinecap="round"
              filter="url(#ringGlow)"
            />
            <path
              d="M 60 345 C 50 260, 135 170, 275 170 C 385 170, 460 215, 455 270 C 450 325, 350 385, 230 385 C 120 385, 65 335, 60 345 Z"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="6"
              strokeLinecap="round"
              opacity="0.75"
            />
          </svg>
        )}
      </div>

      {/* Futuristic TPX STUDIO Wordmark */}
      {showText && (
        <div className="flex flex-col tracking-tight">
          <div className="flex items-baseline gap-1">
            <span
              className={`font-black italic tracking-tighter uppercase bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-cyan-200 leading-none ${currentSize.textSize}`}
              style={{
                fontFamily: "'Syne', 'Space Grotesk', system-ui, sans-serif",
                letterSpacing: '-0.04em',
                textShadow: '0 0 20px rgba(0, 210, 255, 0.3)',
              }}
            >
              TPX
            </span>
            <span
              className={`font-black italic tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400 leading-none ${currentSize.textSize}`}
              style={{
                fontFamily: "'Syne', 'Space Grotesk', system-ui, sans-serif",
                letterSpacing: '-0.02em',
              }}
            >
              STUDIO
            </span>
          </div>

          {/* Subtitle hairline tracking */}
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="h-[1px] w-2 bg-cyan-400/50" />
            <span className="text-[9px] sm:text-[10px] font-mono font-bold tracking-[0.22em] text-cyan-400/90 uppercase">
              DIGITAL LAB
            </span>
            <span className="h-[1px] w-2 bg-indigo-400/50" />
          </div>
        </div>
      )}
    </div>
  );
};
