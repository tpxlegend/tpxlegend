import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PBR_IDS } from './PbrTextureDefs';

export function OrangeUnderline({ className = 'w-12 h-2.5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M2 7.2C20 3.2 52 2.9 78 5.9"
        stroke="#7C2604"
        strokeOpacity="0.22"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M2 6.4C20 2.4 52 2.1 78 5.1"
        stroke={`url(#${PBR_IDS.orangeRibbon})`}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M6 5.4C22 2.4 48 2.1 72 4.3"
        stroke="#FFD8BF"
        strokeOpacity="0.65"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Shared pointer-tilt helper for SVG hero/about scenes.
 * Moves only via compositor transform CSS vars (zero re-renders on mousemove).
 */
function useIllustrationTilt(maxTilt = 4.5) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rx = (0.5 - py) * (maxTilt * 2);
    const ry = (px - 0.5) * (maxTilt * 2);
    el.style.setProperty('--tilt-rx', `${rx.toFixed(2)}deg`);
    el.style.setProperty('--tilt-ry', `${ry.toFixed(2)}deg`);
    el.style.setProperty('--tilt-scale', '1.015');
    el.style.setProperty('--spot-x', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--spot-y', `${(py * 100).toFixed(1)}%`);
    el.style.setProperty('--spot-opacity', '1');
  };

  const handleLeave = () => {
    const el = containerRef.current;
    if (!el) return;
    el.style.setProperty('--tilt-rx', '0deg');
    el.style.setProperty('--tilt-ry', '0deg');
    el.style.setProperty('--tilt-scale', '1');
    el.style.setProperty('--spot-opacity', '0');
  };

  return { containerRef, handleMove, handleLeave };
}

export function HeroIllustration() {
  const [isHovered, setIsHovered] = useState(false);
  const [isTapped, setIsTapped] = useState(false);
  const tapTimeoutRef = useRef<number | null>(null);
  const { containerRef, handleMove, handleLeave } = useIllustrationTilt(4.2);

  const isActive = isHovered || isTapped;

  useEffect(() => {
    return () => {
      if (tapTimeoutRef.current) window.clearTimeout(tapTimeoutRef.current);
    };
  }, []);

  const handleTap = () => {
    if (tapTimeoutRef.current) window.clearTimeout(tapTimeoutRef.current);
    setIsTapped(true);
    tapTimeoutRef.current = window.setTimeout(() => {
      setIsTapped(false);
    }, 2800);
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        setIsHovered(false);
        handleLeave();
      }}
      className="relative w-full max-w-[530px] mx-auto tilt-spotlight-surface rounded-3xl p-2 sm:p-3 cursor-pointer outline-none"
      onClick={handleTap}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleTap();
        }
      }}
      tabIndex={0}
      role="img"
      aria-label="Interactive PBR-textured illustration of Tayan Patra coding on a laptop in an orange woven beanbag chair — hover or tap to trigger doodle animations"
    >
      {/* Subtle dark/light adaptive studio ambient backdrop so dark hair/legs pop cleanly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-[28px] bg-[#FAF6F3]/60 dark:bg-[#191920]/90 border border-zinc-200/50 dark:border-zinc-800/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors duration-300"
      />
      {/* Dynamic cursor-reactive studio rim light */}
      <div
        aria-hidden="true"
        className="tilt-spotlight-overlay pointer-events-none absolute inset-4 rounded-[28px] z-0"
      />

      <svg
        viewBox="0 0 540 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-full h-auto select-none animate-sailing overflow-visible"
      >
        {/* Warm studio ambient halo */}
        <ellipse cx="272" cy="242" rx="188" ry="132" fill={`url(#${PBR_IDS.haloWarm})`} />

        {/* Ground contact AO shadow under beanbag & shoes */}
        <ellipse cx="268" cy="372" rx="190" ry="11" fill="#141414" fillOpacity="0.16" />
        <ellipse cx="290" cy="370" rx="122" ry="7" fill="#141414" fillOpacity="0.22" />

        {/* Volumetric Tungsten Light Cone beneath pendant lamp */}
        <motion.path
          d="M153 98L82 326H282L199 98Z"
          fill={`url(#${PBR_IDS.lampCone})`}
          animate={{ opacity: isActive ? 0.95 : 0.48 }}
          transition={{ duration: 0.35 }}
        />

        {/* Hanging Pendant Lamp with brushed metallic shade & glowing bulb */}
        <g className="animate-pendulum">
          <line x1="176" y1="18" x2="176" y2="74" stroke={`url(#${PBR_IDS.metalDark})`} strokeWidth="2.4" strokeLinecap="round" />
          <line x1="175" y1="18" x2="175" y2="74" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="0.7" />
          {/* Shade */}
          <path
            d="M150 98C150 84 161 74 176 74C191 74 202 84 202 98H150Z"
            fill={`url(#${PBR_IDS.ceramicWhite})`}
            stroke="#141414"
            strokeWidth="2.1"
            strokeLinejoin="round"
            filter={`url(#${PBR_IDS.ceramicFilter})`}
          />
          {/* Specular left rim highlight on lamp shade */}
          <path
            d="M156 95C157.5 85 165 78 175 77.5"
            stroke="#FFFFFF"
            strokeOpacity="0.92"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Metallic shade cap collar */}
          <rect x="171" y="69" width="10" height="6" rx="2" fill={`url(#${PBR_IDS.metalChrome})`} stroke="#141414" strokeWidth="1.2" />
          {/* Glowing filament bulb */}
          <motion.path
            d="M167 98C167 104 171 108 176 108C181 108 185 104 185 98"
            fill={`url(#${PBR_IDS.orangeSphere})`}
            stroke="#5C1D04"
            strokeWidth="1.5"
            filter={`url(#${PBR_IDS.lampGlow})`}
            animate={isActive ? { scale: [1, 1.14, 1] } : { scale: 1 }}
            transition={{ duration: 0.7, repeat: isActive ? Infinity : 0 }}
            style={{ transformOrigin: '176px 98px' }}
          />
          {/* Warm light rays */}
          <motion.g
            animate={isActive ? { opacity: [1, 0.45, 1], y: [0, 3, 0] } : { opacity: 0.85, y: 0 }}
            transition={{ duration: 0.85, repeat: isActive ? Infinity : 0 }}
          >
            <line x1="162" y1="115" x2="157" y2="124" stroke={`url(#${PBR_IDS.orangeEnamel})`} strokeWidth="2" strokeLinecap="round" />
            <line x1="176" y1="117" x2="176" y2="127" stroke={`url(#${PBR_IDS.orangeEnamel})`} strokeWidth="2" strokeLinecap="round" />
            <line x1="190" y1="115" x2="195" y2="124" stroke={`url(#${PBR_IDS.orangeEnamel})`} strokeWidth="2" strokeLinecap="round" />
            {isActive && (
              <>
                <line x1="150" y1="112" x2="143" y2="120" stroke={`url(#${PBR_IDS.orangeEnamel})`} strokeWidth="1.8" strokeLinecap="round" />
                <line x1="202" y1="112" x2="209" y2="120" stroke={`url(#${PBR_IDS.orangeEnamel})`} strokeWidth="1.8" strokeLinecap="round" />
              </>
            )}
          </motion.g>
        </g>

        {/* Floating Wall Shelf with wood-grain PBR texture */}
        <rect x="348" y="94" width="144" height="5" rx="2" fill="#141414" fillOpacity="0.16" />
        <rect
          x="346"
          y="87"
          width="144"
          height="8"
          rx="2.5"
          fill={`url(#${PBR_IDS.woodShelf})`}
          stroke="#141414"
          strokeWidth="2"
          filter={`url(#${PBR_IDS.woodFilter})`}
        />
        <line x1="349" y1="89" x2="487" y2="89" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1" />
        <line x1="364" y1="95" x2="364" y2="104" stroke={`url(#${PBR_IDS.metalDark})`} strokeWidth="2.4" strokeLinecap="round" />
        <line x1="472" y1="95" x2="472" y2="104" stroke={`url(#${PBR_IDS.metalDark})`} strokeWidth="2.4" strokeLinecap="round" />

        {/* Hardcover Books on Shelf with cloth spine embossing */}
        <rect x="364" y="40" width="13" height="47" rx="1.8" fill={`url(#${PBR_IDS.paperCover})`} stroke="#141414" strokeWidth="1.9" />
        <line x1="367" y1="50" x2="374" y2="50" stroke={`url(#${PBR_IDS.orangeEnamel})`} strokeWidth="2.4" />
        <line x1="367" y1="78" x2="374" y2="78" stroke="#A1A1AA" strokeWidth="1.4" />

        <rect x="377" y="46" width="12" height="41" rx="1.8" fill={`url(#${PBR_IDS.orangeEnamel})`} stroke="#141414" strokeWidth="1.9" />
        <rect x="377" y="46" width="12" height="41" rx="1.8" fill={`url(#${PBR_IDS.microSpeckle})`} />
        <line x1="379.5" y1="49" x2="379.5" y2="84" stroke="#FFD6BE" strokeOpacity="0.65" strokeWidth="0.9" />

        <motion.g
          animate={isActive ? { rotate: [0, 4, 0] } : { rotate: 0 }}
          transition={{ duration: 0.7, repeat: isActive ? Infinity : 0 }}
          style={{ transformOrigin: '405px 87px' }}
        >
          <path
            d="M393 44L405 41L414 86L402 87L393 44Z"
            fill={`url(#${PBR_IDS.paperCover})`}
            stroke="#141414"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <line x1="398" y1="56" x2="404" y2="54.5" stroke={`url(#${PBR_IDS.orangeEnamel})`} strokeWidth="2" />
        </motion.g>

        {/* Terracotta Clay Pot + Matte Ceramic Leaves */}
        <path
          d="M432 58H466L461 87H437L432 58Z"
          fill={`url(#${PBR_IDS.clayPot})`}
          stroke="#141414"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path d="M432 58H466L461 87H437L432 58Z" fill={`url(#${PBR_IDS.microSpeckle})`} />
        {/* Pot rim lip */}
        <rect x="429.5" y="55" width="39" height="6" rx="2.2" fill={`url(#${PBR_IDS.orangeEnamel})`} stroke="#141414" strokeWidth="1.7" />
        <line x1="432" y1="57" x2="454" y2="57" stroke="#FFD8BF" strokeOpacity="0.72" strokeWidth="1" strokeLinecap="round" />

        <motion.g
          animate={isActive ? { rotate: [0, -6, 6, 0] } : { rotate: 0 }}
          transition={{ duration: 1.1, repeat: isActive ? Infinity : 0 }}
          style={{ transformOrigin: '449px 55px' }}
        >
          <path d="M449 55C449 41 441 30 432 26C434 38 440 46 449 55Z" fill={`url(#${PBR_IDS.leafShading})`} stroke="#141414" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M449 55C449 38 451 24 456 16C460 28 457 42 449 55Z" fill={`url(#${PBR_IDS.leafShading})`} stroke="#141414" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M450 55C456 44 466 36 475 34C470 45 461 52 450 55Z" fill={`url(#${PBR_IDS.leafShading})`} stroke="#141414" strokeWidth="1.8" strokeLinejoin="round" />
        </motion.g>

        {/* Sculpted Woven Orange Beanbag Chair (PBR fabric bump + weave + AO folds) */}
        <g>
          <path
            d="M172 342C146 332 135 294 148 260C160 229 194 218 228 216C260 214 275 170 308 156C345 140 398 156 418 202C440 250 434 326 392 356C348 386 218 360 172 342Z"
            fill={`url(#${PBR_IDS.orangeBeanbag})`}
            filter={`url(#${PBR_IDS.fabricFilter})`}
          />
          {/* Subtle woven textile pattern layer */}
          <path
            d="M172 342C146 332 135 294 148 260C160 229 194 218 228 216C260 214 275 170 308 156C345 140 398 156 418 202C440 250 434 326 392 356C348 386 218 360 172 342Z"
            fill={`url(#${PBR_IDS.diagonalWeave})`}
          />
          {/* Deep bottom AO crevice shading */}
          <path
            d="M172 342C146 332 135 294 148 260C160 229 194 218 228 216C260 214 275 170 308 156C345 140 398 156 418 202C440 250 434 326 392 356C348 386 218 360 172 342Z"
            fill={`url(#${PBR_IDS.beanbagShadow})`}
          />
          {/* Outer ink outline */}
          <path
            d="M172 342C146 332 135 294 148 260C160 229 194 218 228 216C260 214 275 170 308 156C345 140 398 156 418 202C440 250 434 326 392 356C348 386 218 360 172 342Z"
            stroke="#141414"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          {/* Soft upper-left key-light sheen along beanbag crest */}
          <path
            d="M162 252C176 232 204 224 232 222M312 162C340 150 376 158 398 184"
            stroke="#FFD6BC"
            strokeOpacity="0.62"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          {/* Beanbag stitched seam & fold AO lines */}
          <path d="M372 325C388 308 398 282 396 254" stroke="#521600" strokeWidth="1.9" strokeLinecap="round" opacity="0.52" />
          <path d="M210 342C246 355 314 358 355 344" stroke="#521600" strokeWidth="1.9" strokeLinecap="round" opacity="0.48" />
          <path d="M370 322C385 306 394 282 392 256" stroke="#FFAC7A" strokeWidth="1" strokeLinecap="round" opacity="0.35" />
        </g>

        {/* Developer Legs (Matte technical fabric gradient) */}
        <path
          d="M196 270L138 265C126 264 118 273 114 286L95 344L122 350L142 296L205 299"
          fill={`url(#${PBR_IDS.metalDark})`}
          stroke="#09090B"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path
          d="M236 266L176 272C164 274 156 284 151 298L134 352L162 358L182 304L248 296"
          fill={`url(#${PBR_IDS.metalDark})`}
          stroke="#09090B"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Subtle knee/thigh rim highlights */}
        <path d="M127 278L114 316" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M167 284L153 324" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="2.2" strokeLinecap="round" />

        {/* Left Sneaker (glossy rubber & enamel panels, taps on hover) */}
        <motion.g
          animate={isActive ? { rotate: [0, -7, 0] } : { rotate: 0 }}
          transition={{ duration: 0.42, repeat: isActive ? Infinity : 0 }}
          style={{ transformOrigin: '115px 358px' }}
        >
          <path
            d="M94 345L120 351L116 364H68C63 364 62 358 66 355L94 345Z"
            fill={`url(#${PBR_IDS.ceramicWhite})`}
            stroke="#141414"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M84 348L98 351L93 364H69C65 364 65 359 68 356L84 348Z"
            fill={`url(#${PBR_IDS.orangeEnamel})`}
            stroke="#141414"
            strokeWidth="1.7"
          />
          <path d="M72 355L86 350" stroke="#FFD6BC" strokeOpacity="0.7" strokeWidth="1.2" strokeLinecap="round" />
          <rect x="65" y="361" width="53" height="5.5" rx="2.2" fill={`url(#${PBR_IDS.ceramicShade})`} stroke="#141414" strokeWidth="1.9" />
        </motion.g>

        {/* Right Sneaker */}
        <path
          d="M135 352L162 358L168 370H114C108 370 107 363 113 360L135 352Z"
          fill={`url(#${PBR_IDS.ceramicWhite})`}
          stroke="#141414"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path
          d="M132 354L149 357L145 367H115C110 367 110 362 115 360L132 354Z"
          fill={`url(#${PBR_IDS.orangeEnamel})`}
          stroke="#141414"
          strokeWidth="1.7"
        />
        <path d="M118 360L134 356" stroke="#FFD6BC" strokeOpacity="0.7" strokeWidth="1.2" strokeLinecap="round" />
        <rect x="110" y="366" width="59" height="5.5" rx="2.2" fill={`url(#${PBR_IDS.ceramicShade})`} stroke="#141414" strokeWidth="1.9" />

        {/* Developer Torso (Sculpted Matte Cotton/Ceramic T-shirt) */}
        <path
          d="M236 186C250 176 286 176 308 188L332 238L304 246L294 268H222L236 186Z"
          fill={`url(#${PBR_IDS.ceramicWhite})`}
          stroke="#141414"
          strokeWidth="2.1"
          strokeLinejoin="round"
          filter={`url(#${PBR_IDS.ceramicFilter})`}
        />
        {/* Soft collar & shoulder lighting */}
        <path d="M242 189C254 182 276 182 292 188" stroke="#FFFFFF" strokeOpacity="0.9" strokeWidth="2" strokeLinecap="round" />
        <path d="M294 244L290 264" stroke="#B6A89D" strokeWidth="1.5" strokeLinecap="round" opacity="0.55" />

        {/* Typing sleeve / arm */}
        <motion.path
          d="M294 218L318 242C322 246 318 255 310 256L242 256L242 243L294 238"
          fill={`url(#${PBR_IDS.ceramicWhite})`}
          stroke="#141414"
          strokeWidth="2.1"
          strokeLinejoin="round"
          animate={isActive ? { y: [0, -2.5, 0, -1.8, 0] } : { y: 0 }}
          transition={{ duration: 0.36, repeat: isActive ? Infinity : 0 }}
        />

        {/* Head & Neck (sculpted porcelain-like matte character + anisotropic hair sheen) */}
        <motion.g
          animate={isActive ? { rotate: [0, -2.8, 1.5, 0], y: [0, 1.5, 0] } : { rotate: 0, y: 0 }}
          transition={{ duration: 0.9, repeat: isActive ? Infinity : 0 }}
          style={{ transformOrigin: '266px 172px' }}
        >
          <path d="M254 166V184C254 188 268 189 272 184V166" fill={`url(#${PBR_IDS.ceramicShade})`} stroke="#141414" strokeWidth="2" />
          <path
            d="M242 132C240 152 248 169 266 169C283 169 292 154 291 136C290 120 278 112 263 112C249 112 243 121 242 132Z"
            fill={`url(#${PBR_IDS.ceramicSkin})`}
            stroke="#141414"
            strokeWidth="2.1"
          />
          {/* Subtle hair with specular anisotropic highlight arc */}
          <path
            d="M239 131C234 118 244 102 262 100C278 98 294 106 297 121C302 124 303 134 295 140C291 134 290 126 283 123C275 119 261 124 251 123C245 123 242 127 239 131Z"
            fill={`url(#${PBR_IDS.hairAniso})`}
            stroke="#09090B"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M248 114C255 106 271 103 283 109"
            stroke="#FFFFFF"
            strokeOpacity="0.28"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Ear */}
          <path d="M291 138C296 137 298 143 294 147C291 149 289 147 289 144" fill={`url(#${PBR_IDS.ceramicSkin})`} stroke="#141414" strokeWidth="1.9" />
          {/* Metallic rimmed glasses + faint glass glint */}
          <circle cx="254" cy="138" r="7" fill="#FFFFFF" fillOpacity="0.2" stroke={`url(#${PBR_IDS.metalDark})`} strokeWidth="2.1" />
          <circle cx="272" cy="138" r="7" fill="#FFFFFF" fillOpacity="0.2" stroke={`url(#${PBR_IDS.metalDark})`} strokeWidth="2.1" />
          <path d="M250.5 134.5L254 133.2M268.5 134.5L272 133.2" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="261" y1="138" x2="265" y2="138" stroke="#141414" strokeWidth="2" />
          <line x1="279" y1="138" x2="290" y2="136" stroke="#141414" strokeWidth="1.8" />
          <circle cx="253" cy="138" r="1.45" fill="#141414" />
          <circle cx="271" cy="138" r="1.45" fill="#141414" />
          <path
            d={isActive ? 'M255 153C259 158 266 158 270 153' : 'M256 154C260 157 265 157 268 154'}
            stroke="#141414"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Anodized Aluminum Laptop with beveled edge & glowing orange emblem */}
        <g filter={`url(#${PBR_IDS.screenShadow})`}>
          <path
            d="M116 202L198 202L216 261L132 261L116 202Z"
            fill={`url(#${PBR_IDS.deviceBezelLight})`}
            stroke="#141414"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          {/* Anodized sheen across lid */}
          <path d="M120 205H158L142 258H134L120 205Z" fill={`url(#${PBR_IDS.glassSheen})`} />
          <motion.circle
            cx="166"
            cy="231"
            r="7.5"
            fill={`url(#${PBR_IDS.orangeSphere})`}
            stroke="#7C2604"
            strokeWidth="0.9"
            filter={`url(#${PBR_IDS.softGlow})`}
            animate={isActive ? { scale: [1, 1.24, 1] } : { scale: 1 }}
            transition={{ duration: 0.6, repeat: isActive ? Infinity : 0 }}
            style={{ transformOrigin: '166px 231px' }}
          />
          <circle cx="163.8" cy="228.8" r="1.8" fill="#FFFFFF" fillOpacity="0.8" />
          <path
            d="M214 261H272C276 261 278 266 274 267H204L214 261Z"
            fill={`url(#${PBR_IDS.metalChrome})`}
            stroke="#141414"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </g>

        {/* Interactive PBR Mini Doodle Burst on Hover / Tap */}
        <AnimatePresence>
          {isActive && (
            <motion.g
              key="hero-doodles"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {/* Typing action ticks */}
              <motion.path
                d="M225 234L221 226M234 232L235 223M243 234L247 226"
                stroke={`url(#${PBR_IDS.orangeEnamel})`}
                strokeWidth="2.3"
                strokeLinecap="round"
                animate={{ opacity: [0.35, 1, 0.35], y: [0, -2.5, 0] }}
                transition={{ duration: 0.35, repeat: Infinity }}
              />

              {/* Floating PBR Atom Doodle rising from laptop */}
              <motion.g
                initial={{ opacity: 0, y: 14, scale: 0.6 }}
                animate={{ opacity: 1, y: [6, -6, 6], scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.6 }}
                transition={{
                  opacity: { duration: 0.25 },
                  scale: { duration: 0.25 },
                  y: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
                }}
              >
                <g transform="translate(106, 152)" filter={`url(#${PBR_IDS.badgeShadow})`}>
                  <motion.g
                    animate={{ rotate: 360 }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                    style={{ transformOrigin: '0px 0px' }}
                  >
                    <ellipse cx="0" cy="0" rx="17" ry="6.5" stroke={`url(#${PBR_IDS.orangeEnamel})`} strokeWidth="2.7" />
                    <ellipse cx="0" cy="0" rx="17" ry="6.5" transform="rotate(60)" stroke={`url(#${PBR_IDS.metalChrome})`} strokeWidth="2.2" />
                    <ellipse cx="0" cy="0" rx="17" ry="6.5" transform="rotate(120)" stroke={`url(#${PBR_IDS.metalDark})`} strokeWidth="2.2" />
                  </motion.g>
                  <circle cx="0" cy="0" r="4.2" fill={`url(#${PBR_IDS.orangeSphere})`} stroke="#7C2604" strokeWidth="0.7" />
                  <circle cx="-1.3" cy="-1.3" r="1.2" fill="#FFFFFF" fillOpacity="0.9" />
                </g>
              </motion.g>

              {/* Sculpted Glass-Bevel </> Code Tag Pill */}
              <motion.g
                initial={{ opacity: 0, y: 10, scale: 0.7 }}
                animate={{ opacity: 1, y: [0, -5, 0], scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{
                  opacity: { duration: 0.25, delay: 0.06 },
                  scale: { duration: 0.25, delay: 0.06 },
                  y: { duration: 1.9, repeat: Infinity, ease: 'easeInOut' },
                }}
                filter={`url(#${PBR_IDS.badgeShadow})`}
              >
                <rect x="170" y="150" width="48" height="25" rx="8.5" fill={`url(#${PBR_IDS.metalDark})`} />
                <rect x="170" y="147.5" width="48" height="24.5" rx="8" fill={`url(#${PBR_IDS.glassPill})`} stroke="#141414" strokeWidth="1.6" />
                <rect x="171" y="148.5" width="46" height="22.5" rx="7" fill={`url(#${PBR_IDS.microSpeckle})`} />
                <line x1="178" y1="149.8" x2="210" y2="149.8" stroke="#FFFFFF" strokeOpacity="0.9" strokeWidth="1" strokeLinecap="round" />
                <path
                  d="M184 156L179 160L184 164M204 156L209 160L204 164M196 154L192 166"
                  stroke={`url(#${PBR_IDS.orangeEnamel})`}
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </motion.g>

              {/* Faceted Gold/Enamel Idea Spark */}
              <motion.g
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: [0.7, 1, 0.7], scale: [0.92, 1.08, 0.92] }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.9, repeat: Infinity }}
                style={{ transformOrigin: '318px 94px' }}
                filter={`url(#${PBR_IDS.badgeShadow})`}
              >
                <path
                  d="M304 102L314 92M312 110L324 104M297 93L303 81"
                  stroke={`url(#${PBR_IDS.orangeEnamel})`}
                  strokeWidth="2.3"
                  strokeLinecap="round"
                />
                <path
                  d="M326 81L328.8 89L337 92L328.8 95L326 103L323.2 95L315 92L323.2 89L326 81Z"
                  fill={`url(#${PBR_IDS.metalGold})`}
                  stroke="#5C1D04"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
                <path d="M326 81V92H315L323.2 89L326 81Z" fill="#FFFFFF" fillOpacity="0.35" />
              </motion.g>
            </motion.g>
          )}
        </AnimatePresence>

        {/* Ground Horizon Line */}
        <line x1="26" y1="371" x2="508" y2="371" stroke={`url(#${PBR_IDS.metalDark})`} strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function AboutIllustration() {
  const [isHovered, setIsHovered] = useState(false);
  const [isTapped, setIsTapped] = useState(false);
  const tapTimeoutRef = useRef<number | null>(null);
  const { containerRef, handleMove, handleLeave } = useIllustrationTilt(4.2);

  const isActive = isHovered || isTapped;

  useEffect(() => {
    return () => {
      if (tapTimeoutRef.current) window.clearTimeout(tapTimeoutRef.current);
    };
  }, []);

  const handleTap = () => {
    if (tapTimeoutRef.current) window.clearTimeout(tapTimeoutRef.current);
    setIsTapped(true);
    tapTimeoutRef.current = window.setTimeout(() => {
      setIsTapped(false);
    }, 2800);
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        setIsHovered(false);
        handleLeave();
      }}
      onClick={handleTap}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleTap();
        }
      }}
      tabIndex={0}
      role="img"
      aria-label="Interactive PBR-textured illustration of Tayan Patra enjoying coffee next to a sunlit window — hover or tap to trigger doodle animations"
      className="relative w-full max-w-[390px] mx-auto tilt-spotlight-surface rounded-3xl p-2 cursor-pointer outline-none"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-[26px] bg-white/75 dark:bg-[#1A1A22]/90 border border-zinc-200/50 dark:border-zinc-800/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition-colors duration-300"
      />
      <div
        aria-hidden="true"
        className="tilt-spotlight-overlay pointer-events-none absolute inset-3 rounded-[26px] z-0"
      />

      <svg
        viewBox="0 0 420 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-full h-auto select-none animate-sailing-slow overflow-visible"
      >
        {/* Desk contact shadow */}
        <ellipse cx="212" cy="306" rx="170" ry="9" fill="#141414" fillOpacity="0.16" />

        {/* Arched Window on Left with sky depth */}
        <path
          d="M44 176V92C44 58 72 34 106 34C140 34 168 58 168 92V176H44Z"
          fill={`url(#${PBR_IDS.windowSky})`}
          stroke="#141414"
          strokeWidth="2.1"
        />
        {/* Soft diagonal window daylight beam */}
        <path d="M52 112L152 112L236 270L132 270Z" fill={`url(#${PBR_IDS.windowRay})`} />
        {/* Window Mullions */}
        <line x1="106" y1="34" x2="106" y2="176" stroke={`url(#${PBR_IDS.metalDark})`} strokeWidth="2" />
        <line x1="44" y1="112" x2="168" y2="112" stroke={`url(#${PBR_IDS.metalDark})`} strokeWidth="2" />
        {/* Drifting clouds & trees */}
        <motion.g
          animate={isActive ? { x: [0, 3.5, 0] } : { x: 0 }}
          transition={{ duration: 2, repeat: isActive ? Infinity : 0, ease: 'easeInOut' }}
        >
          <path d="M54 96C62 84 78 86 84 96C90 90 100 94 102 104" stroke="#71717A" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M114 78C124 68 142 70 150 84" stroke="#71717A" strokeWidth="1.6" strokeLinecap="round" />
        </motion.g>
        <path d="M58 158C68 142 84 142 94 158" stroke="#71717A" strokeWidth="1.6" strokeLinecap="round" />

        {/* Glowing Sun sphere in window on hover */}
        <AnimatePresence>
          {isActive && (
            <motion.circle
              cx="134"
              cy="58"
              r="8.5"
              fill={`url(#${PBR_IDS.orangeSphere})`}
              stroke="#7C2604"
              strokeWidth="1"
              filter={`url(#${PBR_IDS.lampGlow})`}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [1, 1.15, 1], opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 1.2, repeat: Infinity }}
            />
          )}
        </AnimatePresence>

        {/* Developer Shoulders / Sculpted Ceramic Shirt */}
        <path
          d="M94 304C102 246 132 218 188 218C244 218 274 246 286 304H94Z"
          fill={`url(#${PBR_IDS.ceramicWhite})`}
          stroke="#141414"
          strokeWidth="2.1"
          strokeLinejoin="round"
          filter={`url(#${PBR_IDS.ceramicFilter})`}
        />
        <path d="M126 248L142 290" stroke="#7A6D63" strokeOpacity="0.6" strokeWidth="1.9" strokeLinecap="round" />
        <path d="M244 244L236 276" stroke="#7A6D63" strokeOpacity="0.6" strokeWidth="1.9" strokeLinecap="round" />
        <path d="M114 234C138 220 176 218 212 222" stroke="#FFFFFF" strokeOpacity="0.88" strokeWidth="2.2" strokeLinecap="round" />

        {/* Neck & Head */}
        <motion.g
          animate={isActive ? { rotate: [0, -3.5, 2, 0], y: [0, -2, 0] } : { rotate: 0, y: 0 }}
          transition={{ duration: 1.1, repeat: isActive ? Infinity : 0 }}
          style={{ transformOrigin: '192px 202px' }}
        >
          <path d="M174 196V220C174 226 198 226 198 220V196" fill={`url(#${PBR_IDS.ceramicShade})`} stroke="#141414" strokeWidth="2" />
          <path
            d="M162 152C162 180 176 202 198 202C220 202 232 182 232 154C232 130 216 116 196 116C174 116 162 132 162 152Z"
            fill={`url(#${PBR_IDS.ceramicSkin})`}
            stroke="#141414"
            strokeWidth="2.1"
          />
          {/* Hair with anisotropic specular highlight */}
          <path
            d="M160 156C148 146 146 122 162 110C172 96 198 94 214 106C228 106 238 118 234 134C224 128 216 124 202 128C194 131 186 142 184 152C176 148 168 150 160 156Z"
            fill={`url(#${PBR_IDS.hairAniso})`}
            stroke="#09090B"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path d="M168 115C180 102 204 102 218 111" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M162 156C155 155 154 164 160 168" fill={`url(#${PBR_IDS.ceramicSkin})`} stroke="#141414" strokeWidth="1.9" />
          <circle cx="204" cy="154" r="2.3" fill="#141414" />
          <circle cx="222" cy="154" r="2.3" fill="#141414" />
          <path d="M214 156L217 166L212 168" stroke="#141414" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path
            d={isActive ? 'M202 175C208 182 216 182 221 175' : 'M204 176C209 180 215 180 219 176'}
            stroke="#141414"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Glazed Ceramic Orange Coffee Mug + Hand */}
        <motion.g
          animate={isActive ? { y: [0, -10, 0], rotate: [0, -8, 0] } : { y: 0, rotate: 0 }}
          transition={{ duration: 1.25, repeat: isActive ? Infinity : 0, ease: 'easeInOut' }}
          style={{ transformOrigin: '216px 270px' }}
        >
          <path d="M170 278L204 268" stroke="#141414" strokeWidth="2" strokeLinecap="round" />
          <rect
            x="210"
            y="252"
            width="32"
            height="36"
            rx="4.5"
            fill={`url(#${PBR_IDS.mugGlaze})`}
            stroke="#141414"
            strokeWidth="2"
          />
          {/* Subtle micro-glaze grain + glossy vertical specular bar */}
          <rect x="210" y="252" width="32" height="36" rx="4.5" fill={`url(#${PBR_IDS.microSpeckle})`} />
          <rect x="215" y="257" width="4" height="25" rx="2" fill="#FFFFFF" fillOpacity="0.45" />
          {/* Rim */}
          <rect x="211" y="252" width="30" height="3.2" rx="1.5" fill="#FFD8BF" fillOpacity="0.65" />
          <path d="M242 260H248C252 260 254 264 254 268C254 272 252 276 248 276H242" stroke={`url(#${PBR_IDS.orangeEnamel})`} strokeWidth="4.2" strokeLinecap="round" />
          <path d="M242 260H248C252 260 254 264 254 268C254 272 252 276 248 276H242" stroke="#141414" strokeWidth="1.5" strokeLinecap="round" />
          {/* Hand */}
          <path
            d="M190 270C196 266 212 264 216 270C220 276 216 286 204 286H190"
            fill={`url(#${PBR_IDS.ceramicSkin})`}
            stroke="#141414"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Rising steam wisps */}
          <g className="animate-steam">
            <path d="M220 242C217 235 223 230 220 224" stroke={`url(#${PBR_IDS.orangeEnamel})`} strokeWidth="2.1" strokeLinecap="round" />
            <path d="M231 244C228 237 234 232 231 226" stroke={`url(#${PBR_IDS.orangeEnamel})`} strokeWidth="2.1" strokeLinecap="round" />
          </g>
        </motion.g>

        {/* Embossed Hardcover Book Stack */}
        <g>
          <rect x="278" y="286" width="96" height="18" rx="3.5" fill={`url(#${PBR_IDS.paperCover})`} stroke="#141414" strokeWidth="1.9" />
          <line x1="292" y1="295" x2="316" y2="295" stroke={`url(#${PBR_IDS.orangeRibbon})`} strokeWidth="2.8" strokeLinecap="round" />
          <rect x="284" y="268" width="84" height="18" rx="3.5" fill={`url(#${PBR_IDS.paperCover})`} stroke="#141414" strokeWidth="1.9" />
          <line x1="334" y1="277" x2="354" y2="277" stroke={`url(#${PBR_IDS.orangeRibbon})`} strokeWidth="2.8" strokeLinecap="round" />
          <motion.g
            animate={isActive ? { y: [0, -4, 0], rotate: [0, 1.5, 0] } : { y: 0, rotate: 0 }}
            transition={{ duration: 0.9, repeat: isActive ? Infinity : 0 }}
            style={{ transformOrigin: '322px 259px' }}
          >
            <rect x="276" y="250" width="92" height="18" rx="3.5" fill={`url(#${PBR_IDS.paperCover})`} stroke="#141414" strokeWidth="1.9" />
            <line x1="288" y1="259" x2="306" y2="259" stroke={`url(#${PBR_IDS.orangeRibbon})`} strokeWidth="2.8" strokeLinecap="round" />
            <line x1="280" y1="252.5" x2="364" y2="252.5" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="0.9" strokeLinecap="round" />
          </motion.g>
        </g>

        {/* Interactive PBR Doodle Burst */}
        <AnimatePresence>
          {isActive && (
            <motion.g
              key="about-doodles"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {/* Spinning PBR Atom */}
              <motion.g
                initial={{ opacity: 0, y: 12, scale: 0.6 }}
                animate={{ opacity: 1, y: [4, -6, 4], scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                transition={{
                  opacity: { duration: 0.25 },
                  scale: { duration: 0.25 },
                  y: { duration: 2.1, repeat: Infinity, ease: 'easeInOut' },
                }}
              >
                <g transform="translate(312, 198)" filter={`url(#${PBR_IDS.badgeShadow})`}>
                  <motion.g
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4.8, repeat: Infinity, ease: 'linear' }}
                    style={{ transformOrigin: '0px 0px' }}
                  >
                    <ellipse cx="0" cy="0" rx="16" ry="6.2" stroke={`url(#${PBR_IDS.orangeEnamel})`} strokeWidth="2.6" />
                    <ellipse cx="0" cy="0" rx="16" ry="6.2" transform="rotate(60)" stroke={`url(#${PBR_IDS.metalChrome})`} strokeWidth="2.1" />
                    <ellipse cx="0" cy="0" rx="16" ry="6.2" transform="rotate(120)" stroke={`url(#${PBR_IDS.metalDark})`} strokeWidth="2.1" />
                  </motion.g>
                  <circle cx="0" cy="0" r="3.9" fill={`url(#${PBR_IDS.orangeSphere})`} stroke="#7C2604" strokeWidth="0.6" />
                  <circle cx="-1.2" cy="-1.2" r="1.1" fill="#FFFFFF" fillOpacity="0.9" />
                </g>
              </motion.g>

              {/* Glowing Glass Lightbulb */}
              <motion.g
                initial={{ opacity: 0, scale: 0.5, y: 8 }}
                animate={{ opacity: 1, scale: [0.95, 1.08, 0.95], y: [0, -4, 0] }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ duration: 1.1, repeat: Infinity }}
                style={{ transformOrigin: '268px 116px' }}
                filter={`url(#${PBR_IDS.badgeShadow})`}
              >
                <path
                  d="M260 118C260 111.5 265 107 271 107C277 107 282 111.5 282 118C282 122 279 125 276 127V131H266V127C263 125 260 122 260 118Z"
                  fill={`url(#${PBR_IDS.glassPill})`}
                  stroke="#141414"
                  strokeWidth="1.9"
                  strokeLinejoin="round"
                />
                <path d="M268 135H274" stroke={`url(#${PBR_IDS.metalChrome})`} strokeWidth="2.6" strokeLinecap="round" />
                <path
                  d="M268 119L271 115L274 119"
                  stroke={`url(#${PBR_IDS.orangeEnamel})`}
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  filter={`url(#${PBR_IDS.softGlow})`}
                />
                <path
                  d="M271 98V102M285 105L282 108M290 118H286M257 105L260 108"
                  stroke={`url(#${PBR_IDS.orangeEnamel})`}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </motion.g>

              {/* Glossy Enamel Coffee Aroma Heart */}
              <motion.path
                d="M225 212C220 207 215 202 220 196C224 192 228 197 226 202C230 198 235 202 231 207L225 212Z"
                fill={`url(#${PBR_IDS.orangeSphere})`}
                stroke="#5C1D04"
                strokeWidth="1.1"
                strokeLinejoin="round"
                filter={`url(#${PBR_IDS.badgeShadow})`}
                initial={{ opacity: 0, y: 6, scale: 0.7 }}
                animate={{ opacity: [0.6, 1, 0.6], y: [2, -8, 2], scale: [0.92, 1.08, 0.92] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </motion.g>
          )}
        </AnimatePresence>

        {/* Ground Desk Line */}
        <line x1="20" y1="304" x2="398" y2="304" stroke={`url(#${PBR_IDS.metalDark})`} strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function BigBrainsMockup() {
  return (
    <svg viewBox="0 0 320 190" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" filter={`url(#${PBR_IDS.screenShadow})`}>
      {/* Anodized Monitor Stand */}
      <path d="M144 150H176L182 168H138L144 150Z" fill={`url(#${PBR_IDS.metalDark})`} />
      <rect x="128" y="168" width="64" height="5" rx="2.5" fill={`url(#${PBR_IDS.metalChrome})`} />
      {/* Monitor Frame */}
      <rect x="52" y="24" width="216" height="128" rx="10" fill={`url(#${PBR_IDS.deviceBezel})`} stroke="#3F3F46" strokeWidth="0.9" />
      <rect x="58" y="30" width="204" height="114" rx="6" fill="#FFFFFF" />
      {/* Browser top bar */}
      <rect x="58" y="30" width="204" height="16" rx="4" fill="#FAF6F3" />
      <circle cx="67" cy="38" r="2.2" fill={`url(#${PBR_IDS.orangeSphere})`} />
      <circle cx="74" cy="38" r="2.2" fill="#D4D4D8" />
      <circle cx="81" cy="38" r="2.2" fill="#D4D4D8" />
      {/* Left studio canvas / photo editor */}
      <rect x="66" y="52" width="118" height="84" rx="5" fill="#FAF6F3" stroke="#E4E4E7" strokeWidth="1" />
      <rect x="74" y="60" width="102" height="54" rx="4" fill="#141414" />
      <circle cx="104" cy="82" r="10.5" fill={`url(#${PBR_IDS.orangeSphere})`} />
      <path d="M74 104L98 86L118 100L138 78L176 114H74V104Z" fill="#27272A" />
      {/* Bottom filter sliders */}
      <rect x="74" y="121" width="38" height="4" rx="2" fill={`url(#${PBR_IDS.orangeRibbon})`} />
      <rect x="116" y="121" width="26" height="4" rx="2" fill="#D4D4D8" />
      <rect x="146" y="121" width="30" height="4" rx="2" fill="#141414" />
      {/* Right adjustment inspector panel */}
      <rect x="190" y="52" width="64" height="84" rx="5" fill="#141414" />
      <rect x="198" y="60" width="36" height="5" rx="1.5" fill="#FFFFFF" />
      <rect x="198" y="72" width="48" height="3" rx="1.5" fill="#3F3F46" />
      <rect x="198" y="72" width="32" height="3" rx="1.5" fill={`url(#${PBR_IDS.orangeRibbon})`} />
      <rect x="198" y="84" width="48" height="3" rx="1.5" fill="#3F3F46" />
      <rect x="198" y="84" width="22" height="3" rx="1.5" fill="#FFFFFF" />
      <rect x="198" y="96" width="48" height="3" rx="1.5" fill="#3F3F46" />
      <rect x="198" y="96" width="40" height="3" rx="1.5" fill={`url(#${PBR_IDS.orangeRibbon})`} />
      <rect x="198" y="114" width="48" height="14" rx="3" fill={`url(#${PBR_IDS.orangeEnamel})`} />
      {/* Screen diagonal glass sheen */}
      <path d="M58 30H148L98 144H58V30Z" fill={`url(#${PBR_IDS.glassSheen})`} />
    </svg>
  );
}

export function BoardInsightMockup() {
  return (
    <svg viewBox="0 0 320 190" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" filter={`url(#${PBR_IDS.screenShadow})`}>
      <rect x="46" y="28" width="228" height="134" rx="12" fill={`url(#${PBR_IDS.deviceBezelLight})`} stroke="#18181B" strokeWidth="2.5" />
      <rect x="54" y="36" width="212" height="118" rx="6" fill="#FAF6F3" />
      <rect x="64" y="44" width="54" height="7" rx="2" fill="#141414" />
      <rect x="214" y="44" width="42" height="10" rx="5" fill={`url(#${PBR_IDS.orangeEnamel})`} />
      <rect x="64" y="60" width="192" height="38" rx="6" fill="#141414" />
      <circle cx="84" cy="79" r="10.5" fill={`url(#${PBR_IDS.orangeSphere})`} />
      <path d="M81 74L89 79L81 84V74Z" fill="#FFFFFF" />
      <rect x="102" y="72" width="76" height="6" rx="2" fill="#FFFFFF" />
      <rect x="102" y="82" width="52" height="4" rx="1.5" fill="#A1A1AA" />
      <rect x="64" y="106" width="58" height="40" rx="5" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1" />
      <rect x="69" y="111" width="48" height="20" rx="3" fill="#F4D7C5" />
      <rect x="69" y="136" width="34" height="4" rx="1.5" fill="#141414" />
      <rect x="131" y="106" width="58" height="40" rx="5" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1" />
      <rect x="136" y="111" width="48" height="20" rx="3" fill="#141414" />
      <rect x="136" y="136" width="38" height="4" rx="1.5" fill="#141414" />
      <rect x="198" y="106" width="58" height="40" rx="5" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1" />
      <rect x="203" y="111" width="48" height="20" rx="3" fill={`url(#${PBR_IDS.orangeEnamel})`} />
      <rect x="203" y="136" width="30" height="4" rx="1.5" fill="#141414" />
      <path d="M54 36H148L98 154H54V36Z" fill={`url(#${PBR_IDS.glassSheen})`} />
    </svg>
  );
}

export function PgsAppMockup() {
  return (
    <svg viewBox="0 0 320 190" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" filter={`url(#${PBR_IDS.screenShadow})`}>
      <g transform="rotate(10 160 95)">
        <rect x="110" y="14" width="100" height="164" rx="18" fill={`url(#${PBR_IDS.deviceBezel})`} stroke="#3F3F46" strokeWidth="0.9" />
        <rect x="115" y="19" width="90" height="154" rx="14" fill="#FFFFFF" />
        <rect x="144" y="24" width="32" height="5" rx="2.5" fill="#18181B" />
        <rect x="124" y="38" width="72" height="26" rx="6" fill="#FAF6F3" />
        <rect x="131" y="45" width="34" height="5" rx="2" fill="#141414" />
        <rect x="171" y="44" width="18" height="12" rx="4" fill={`url(#${PBR_IDS.orangeEnamel})`} />
        <rect x="124" y="70" width="72" height="62" rx="8" fill="#FAF6F3" stroke="#E4E4E7" strokeWidth="1.2" />
        <rect x="134" y="84" width="42" height="7" rx="3.5" transform="rotate(18 134 84)" fill={`url(#${PBR_IDS.orangeEnamel})`} stroke="#141414" strokeWidth="1.2" />
        <rect x="140" y="112" width="44" height="7" rx="3.5" transform="rotate(-14 140 112)" fill={`url(#${PBR_IDS.metalDark})`} />
        <rect x="124" y="140" width="72" height="20" rx="6" fill={`url(#${PBR_IDS.orangeEnamel})`} />
        <rect x="144" y="148" width="32" height="4" rx="2" fill="#FFFFFF" />
        <path d="M115 33C115 25 121 19 129 19H162L126 173H129C121 173 115 167 115 159V33Z" fill={`url(#${PBR_IDS.glassSheen})`} />
      </g>
    </svg>
  );
}

export function WaveBitsMockup() {
  return (
    <svg viewBox="0 0 320 190" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" filter={`url(#${PBR_IDS.screenShadow})`}>
      <rect x="108" y="14" width="104" height="164" rx="18" fill={`url(#${PBR_IDS.deviceBezel})`} stroke="#3F3F46" strokeWidth="0.9" />
      <rect x="113" y="19" width="94" height="154" rx="14" fill="#141414" />
      <rect x="123" y="30" width="74" height="62" rx="9" fill="#27272A" />
      <circle cx="160" cy="61" r="19" fill={`url(#${PBR_IDS.orangeSphere})`} />
      <circle cx="160" cy="61" r="6" fill="#141414" />
      <circle cx="154" cy="54" r="2.2" fill="#FFFFFF" fillOpacity="0.65" />
      <rect x="123" y="100" width="48" height="5" rx="2.5" fill="#FFFFFF" />
      <rect x="123" y="109" width="32" height="3.5" rx="1.75" fill="#A1A1AA" />
      <rect x="123" y="124" width="4" height="12" rx="2" fill={`url(#${PBR_IDS.orangeRibbon})`} />
      <rect x="131" y="120" width="4" height="16" rx="2" fill={`url(#${PBR_IDS.orangeRibbon})`} />
      <rect x="139" y="125" width="4" height="11" rx="2" fill={`url(#${PBR_IDS.orangeRibbon})`} />
      <rect x="147" y="118" width="4" height="18" rx="2" fill="#FFFFFF" />
      <rect x="155" y="122" width="4" height="14" rx="2" fill="#FFFFFF" />
      <rect x="163" y="126" width="4" height="10" rx="2" fill="#52525B" />
      <rect x="171" y="121" width="4" height="15" rx="2" fill="#52525B" />
      <rect x="179" y="124" width="4" height="12" rx="2" fill="#52525B" />
      <rect x="187" y="127" width="4" height="9" rx="2" fill="#52525B" />
      <circle cx="160" cy="154" r="10.5" fill={`url(#${PBR_IDS.orangeSphere})`} />
      <path d="M157 149L165 154L157 159V149Z" fill="#FFFFFF" />
      <rect x="132" y="151" width="8" height="6" rx="2" fill="#A1A1AA" />
      <rect x="180" y="151" width="8" height="6" rx="2" fill="#A1A1AA" />
      <path d="M113 33C113 25 119 19 127 19H162L126 173H127C119 173 113 167 113 159V33Z" fill={`url(#${PBR_IDS.glassSheen})`} />
    </svg>
  );
}

export function MomeMoviesMockup() {
  return (
    <svg viewBox="0 0 320 190" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" filter={`url(#${PBR_IDS.screenShadow})`}>
      <rect x="44" y="24" width="232" height="142" rx="13" fill={`url(#${PBR_IDS.deviceBezel})`} stroke="#3F3F46" strokeWidth="0.9" />
      <rect x="51" y="31" width="218" height="128" rx="8" fill="#141414" />
      <rect x="61" y="40" width="44" height="6" rx="2" fill={`url(#${PBR_IDS.orangeRibbon})`} />
      <rect x="220" y="39" width="38" height="8" rx="4" fill="#27272A" />
      <rect x="61" y="54" width="198" height="50" rx="7" fill="#27272A" />
      <circle cx="84" cy="79" r="12.5" fill={`url(#${PBR_IDS.orangeSphere})`} />
      <path d="M81 74L90 79L81 84V74Z" fill="#FFFFFF" />
      <rect x="104" y="70" width="84" height="6" rx="2" fill="#FFFFFF" />
      <rect x="104" y="81" width="56" height="4" rx="2" fill="#A1A1AA" />
      <rect x="218" y="71" width="30" height="14" rx="4" fill={`url(#${PBR_IDS.orangeEnamel})`} />
      <rect x="61" y="112" width="44" height="38" rx="5" fill={`url(#${PBR_IDS.orangeEnamel})`} />
      <rect x="112" y="112" width="44" height="38" rx="5" fill="#3F3F46" />
      <rect x="163" y="112" width="44" height="38" rx="5" fill="#FAF6F3" />
      <rect x="214" y="112" width="45" height="38" rx="5" fill="#27272A" />
      <path d="M51 39C51 34 55 31 59 31H154L104 159H59C55 159 51 155 51 151V39Z" fill={`url(#${PBR_IDS.glassSheen})`} />
    </svg>
  );
}

export function GetiyMockup() {
  return (
    <svg viewBox="0 0 320 190" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" filter={`url(#${PBR_IDS.screenShadow})`}>
      <rect x="60" y="24" width="200" height="142" rx="14" fill={`url(#${PBR_IDS.deviceBezelLight})`} stroke="#18181B" strokeWidth="2.5" />
      <rect x="68" y="32" width="184" height="126" rx="9" fill="#FAF6F3" />
      <rect x="80" y="44" width="52" height="7" rx="2.5" fill="#141414" />
      <rect x="206" y="43" width="34" height="9" rx="4.5" fill={`url(#${PBR_IDS.orangeEnamel})`} />
      <rect x="80" y="60" width="160" height="22" rx="6" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1.2" />
      <rect x="88" y="69" width="96" height="4" rx="2" fill="#A1A1AA" />
      <rect x="80" y="90" width="48" height="18" rx="5" fill={`url(#${PBR_IDS.metalDark})`} />
      <rect x="134" y="90" width="48" height="18" rx="5" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1" />
      <rect x="188" y="90" width="52" height="18" rx="5" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1" />
      <rect x="80" y="118" width="160" height="28" rx="7" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1" />
      <circle cx="96" cy="132" r="7.5" fill={`url(#${PBR_IDS.orangeSphere})`} />
      <path d="M96 128V135M96 135L93 132M96 135L99 132" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="110" y="127" width="76" height="4" rx="2" fill="#141414" />
      <rect x="110" y="135" width="116" height="4" rx="2" fill="#E4E4E7" />
      <rect x="110" y="135" width="82" height="4" rx="2" fill={`url(#${PBR_IDS.orangeRibbon})`} />
      <path d="M68 32H152L108 158H68V32Z" fill={`url(#${PBR_IDS.glassSheen})`} />
    </svg>
  );
}

export function SiaBrawlMockup() {
  return (
    <svg viewBox="0 0 320 190" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" filter={`url(#${PBR_IDS.screenShadow})`}>
      <rect x="46" y="24" width="228" height="142" rx="12" fill={`url(#${PBR_IDS.deviceBezel})`} stroke="#3F3F46" strokeWidth="0.9" />
      <rect x="52" y="30" width="216" height="130" rx="8" fill="#141414" />
      <rect x="64" y="42" width="76" height="9" rx="4.5" fill="#27272A" />
      <rect x="64" y="42" width="58" height="9" rx="4.5" fill={`url(#${PBR_IDS.orangeRibbon})`} />
      <circle cx="160" cy="46.5" r="9" fill={`url(#${PBR_IDS.metalChrome})`} />
      <rect x="180" y="42" width="76" height="9" rx="4.5" fill="#27272A" />
      <rect x="200" y="42" width="56" height="9" rx="4.5" fill="#FFFFFF" />
      <rect x="64" y="62" width="192" height="82" rx="8" fill="#1F1F23" stroke="#3F3F46" strokeWidth="1.2" />
      <circle cx="114" cy="100" r="18.5" fill={`url(#${PBR_IDS.orangeSphere})`} />
      <path d="M126 94L146 86L134 106Z" fill="#FFFFFF" />
      <path d="M156 88L162 96L172 92L165 102L173 110L161 107L155 116L154 105L145 101L154 96Z" fill={`url(#${PBR_IDS.metalGold})`} filter={`url(#${PBR_IDS.softGlow})`} />
      <circle cx="206" cy="102" r="18.5" fill={`url(#${PBR_IDS.ceramicWhite})`} />
      <rect x="196" y="96" width="10" height="5" rx="2.5" fill="#141414" />
      <line x1="78" y1="130" x2="242" y2="130" stroke="#3F3F46" strokeWidth="2" strokeLinecap="round" />
      <path d="M52 38C52 33 56 30 60 30H152L102 160H60C56 160 52 156 52 152V38Z" fill={`url(#${PBR_IDS.glassSheen})`} />
    </svg>
  );
}

export function SkillIcon({ id }: { id: string }) {
  const cls = 'w-7 h-7 text-[#141414] dark:text-[#F4F4F5]';
  switch (id) {
    case 'javascript':
      return (
        <svg viewBox="0 0 32 32" className={cls} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 10L4 16L10 22" />
          <path d="M22 10L28 16L22 22" />
          <path d="M18 8L14 24" />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 32 32" className={cls} fill="none">
          <rect x="4" y="4" width="24" height="24" rx="3" stroke="currentColor" strokeWidth="1.9" />
          <text x="16" y="21" textAnchor="middle" fill="currentColor" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            TS
          </text>
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 32 32" className={cls} fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="16" cy="16" r="2.2" fill="currentColor" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(60 16 16)" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(120 16 16)" />
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 32 32" className={cls} fill="none">
          <circle cx="16" cy="16" r="11.5" stroke="currentColor" strokeWidth="1.9" />
          <path d="M11.5 21V11L22 24" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="20.5" y1="11" x2="20.5" y2="17.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 32 32" className={cls} fill="none">
          <path d="M16 3.5L26.8 9.75V22.25L16 28.5L5.2 22.25V9.75L16 3.5Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
          <text x="16" y="20" textAnchor="middle" fill="currentColor" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            JS
          </text>
        </svg>
      );
    case 'php':
      return (
        <svg viewBox="0 0 32 32" className={cls} fill="none">
          <ellipse cx="16" cy="16" rx="13" ry="8.5" stroke="currentColor" strokeWidth="1.9" />
          <text x="16" y="19.5" textAnchor="middle" fill="currentColor" fontSize="9.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            PHP
          </text>
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 32 32" className={cls} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="16" cy="8.5" rx="9" ry="3.5" />
          <path d="M7 8.5V23.5C7 25.4 11 27 16 27C21 27 25 25.4 25 23.5V8.5" />
          <path d="M7 16C7 17.9 11 19.5 16 19.5C21 19.5 25 17.9 25 16" />
        </svg>
      );
    case 'htmlcss':
      return (
        <svg viewBox="0 0 32 32" className={cls} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 5H26L24.2 24.5L16 27L7.8 24.5L6 5Z" />
          <path d="M11 11H21L20.5 16H11.5L12 20.5L16 21.8L20 20.5" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 32 32" className={cls} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12.5 25.5V22.2C12.5 21.2 12.8 20.4 13.3 19.8C10.2 19.4 7 18.2 7 13.2C7 11.8 7.5 10.6 8.4 9.7C8.2 9.2 7.8 7.6 8.5 5.8C8.5 5.8 9.7 5.4 12.4 7.2C13.5 6.9 14.8 6.7 16 6.7C17.2 6.7 18.5 6.9 19.6 7.2C22.3 5.4 23.5 5.8 23.5 5.8C24.2 7.6 23.8 9.2 23.6 9.7C24.5 10.6 25 11.8 25 13.2C25 18.2 21.8 19.4 18.7 19.8C19.2 20.4 19.5 21.3 19.5 22.4V25.5" />
          <path d="M12.5 23.2C9.5 24.2 8.5 21.5 7 21.2" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 32 32" className={cls} fill="currentColor">
          <circle cx="8" cy="16" r="2.2" />
          <circle cx="16" cy="16" r="2.2" />
          <circle cx="24" cy="16" r="2.2" />
        </svg>
      );
  }
}
