import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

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
        d="M2 6.5C20 2.5 52 2.2 78 5.2"
        stroke="#F26722"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HeroIllustration() {
  const [isHovered, setIsHovered] = useState(false);
  const [isTapped, setIsTapped] = useState(false);
  const tapTimeoutRef = useRef<number | null>(null);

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
    <svg
      viewBox="0 0 540 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleTap}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleTap();
        }
      }}
      tabIndex={0}
      className="w-full h-auto max-w-[520px] mx-auto select-none animate-sailing cursor-pointer outline-none"
      role="img"
      aria-label="Interactive illustration of Tayan Patra coding on a laptop in an orange beanbag chair — hover or tap to play doodle animation"
    >
      {/* Hanging Pendant Lamp with smooth pendulum sway + active warm glow */}
      <g className="animate-pendulum">
        <line x1="176" y1="18" x2="176" y2="74" stroke="#141414" strokeWidth="2.2" strokeLinecap="round" />
        <path
          d="M150 98C150 84 161 74 176 74C191 74 202 84 202 98H150Z"
          fill="#FFFFFF"
          stroke="#141414"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <motion.path
          d="M167 98C167 104 171 108 176 108C181 108 185 104 185 98"
          fill="#F26722"
          stroke="#141414"
          strokeWidth="1.8"
          animate={isActive ? { scale: [1, 1.12, 1] } : { scale: 1 }}
          transition={{ duration: 0.7, repeat: isActive ? Infinity : 0 }}
          style={{ transformOrigin: '176px 98px' }}
        />
        {/* Warm light rays */}
        <motion.g
          animate={
            isActive
              ? { opacity: [1, 0.45, 1], y: [0, 3, 0] }
              : { opacity: 1, y: 0 }
          }
          transition={{ duration: 0.85, repeat: isActive ? Infinity : 0 }}
        >
          <line x1="162" y1="115" x2="157" y2="124" stroke="#F26722" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="176" y1="117" x2="176" y2="127" stroke="#F26722" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="190" y1="115" x2="195" y2="124" stroke="#F26722" strokeWidth="1.8" strokeLinecap="round" />
          {isActive && (
            <>
              <line x1="150" y1="112" x2="143" y2="120" stroke="#F26722" strokeWidth="1.6" strokeLinecap="round" />
              <line x1="202" y1="112" x2="209" y2="120" stroke="#F26722" strokeWidth="1.6" strokeLinecap="round" />
            </>
          )}
        </motion.g>
      </g>

      {/* Wall Shelf + Books + Plant */}
      <rect x="346" y="88" width="144" height="7" rx="2" fill="#FFFFFF" stroke="#141414" strokeWidth="2" />
      <line x1="364" y1="95" x2="364" y2="103" stroke="#141414" strokeWidth="2" strokeLinecap="round" />
      <line x1="472" y1="95" x2="472" y2="103" stroke="#141414" strokeWidth="2" strokeLinecap="round" />

      {/* Books on Shelf */}
      <rect x="364" y="40" width="13" height="48" rx="1.5" fill="#FFFFFF" stroke="#141414" strokeWidth="2" />
      <line x1="367" y1="50" x2="374" y2="50" stroke="#F26722" strokeWidth="2" />
      <rect x="377" y="46" width="12" height="42" rx="1.5" fill="#F26722" stroke="#141414" strokeWidth="2" />
      <motion.path
        d="M393 44L405 41L414 87L402 88L393 44Z"
        fill="#FFFFFF"
        stroke="#141414"
        strokeWidth="2"
        strokeLinejoin="round"
        animate={isActive ? { rotate: [0, 4, 0] } : { rotate: 0 }}
        transition={{ duration: 0.7, repeat: isActive ? Infinity : 0 }}
        style={{ transformOrigin: '405px 88px' }}
      />

      {/* Potted Plant on Shelf with leaf wiggle */}
      <path d="M432 58H466L461 88H437L432 58Z" fill="#F26722" stroke="#141414" strokeWidth="2" strokeLinejoin="round" />
      <motion.g
        animate={isActive ? { rotate: [0, -6, 6, 0] } : { rotate: 0 }}
        transition={{ duration: 1.1, repeat: isActive ? Infinity : 0 }}
        style={{ transformOrigin: '449px 58px' }}
      >
        <path d="M449 58C449 44 441 32 432 28C434 40 440 49 449 58Z" fill="#FFFFFF" stroke="#141414" strokeWidth="1.9" strokeLinejoin="round" />
        <path d="M449 58C449 40 451 26 456 18C460 30 457 44 449 58Z" fill="#FFFFFF" stroke="#141414" strokeWidth="1.9" strokeLinejoin="round" />
        <path d="M450 58C456 46 466 38 475 36C470 47 461 54 450 58Z" fill="#FFFFFF" stroke="#141414" strokeWidth="1.9" strokeLinejoin="round" />
      </motion.g>

      {/* Orange Beanbag Chair */}
      <path
        d="M172 342C146 332 135 294 148 260C160 229 194 218 228 216C260 214 275 170 308 156C345 140 398 156 418 202C440 250 434 326 392 356C348 386 218 360 172 342Z"
        fill="#F26722"
        stroke="#141414"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Beanbag fold lines */}
      <path d="M372 325C388 308 398 282 396 254" stroke="#141414" strokeWidth="1.8" strokeLinecap="round" opacity="0.55" />
      <path d="M210 342C246 355 314 358 355 344" stroke="#141414" strokeWidth="1.8" strokeLinecap="round" opacity="0.55" />

      {/* Developer Legs & Shoes */}
      {/* Back leg */}
      <path
        d="M196 270L138 265C126 264 118 273 114 286L95 344L122 350L142 296L205 299"
        fill="#141414"
        stroke="#141414"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Front leg */}
      <path
        d="M236 266L176 272C164 274 156 284 151 298L134 352L162 358L182 304L248 296"
        fill="#141414"
        stroke="#141414"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Left Sneaker (taps to the beat when active) */}
      <motion.g
        animate={isActive ? { rotate: [0, -7, 0] } : { rotate: 0 }}
        transition={{ duration: 0.42, repeat: isActive ? Infinity : 0 }}
        style={{ transformOrigin: '115px 358px' }}
      >
        <path
          d="M94 345L120 351L116 364H68C63 364 62 358 66 355L94 345Z"
          fill="#FFFFFF"
          stroke="#141414"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M84 348L98 351L93 364H69C65 364 65 359 68 356L84 348Z" fill="#F26722" stroke="#141414" strokeWidth="1.8" />
        <rect x="65" y="361" width="53" height="5" rx="2" fill="#FFFFFF" stroke="#141414" strokeWidth="2" />
      </motion.g>

      {/* Right Sneaker */}
      <path
        d="M135 352L162 358L168 370H114C108 370 107 363 113 360L135 352Z"
        fill="#FFFFFF"
        stroke="#141414"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M132 354L149 357L145 367H115C110 367 110 362 115 360L132 354Z" fill="#F26722" stroke="#141414" strokeWidth="1.8" />
      <rect x="110" y="366" width="59" height="5" rx="2" fill="#FFFFFF" stroke="#141414" strokeWidth="2" />

      {/* Developer Torso (White T-shirt) */}
      <path
        d="M236 186C250 176 286 176 308 188L332 238L304 246L294 268H222L236 186Z"
        fill="#FFFFFF"
        stroke="#141414"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Back sleeve / arm reaching to laptop (typing bounce when active) */}
      <motion.path
        d="M294 218L318 242C322 246 318 255 310 256L242 256L242 243L294 238"
        fill="#FFFFFF"
        stroke="#141414"
        strokeWidth="2.2"
        strokeLinejoin="round"
        animate={isActive ? { y: [0, -2.5, 0, -1.8, 0] } : { y: 0 }}
        transition={{ duration: 0.36, repeat: isActive ? Infinity : 0 }}
      />

      {/* Head & Neck (bobs while coding) */}
      <motion.g
        animate={isActive ? { rotate: [0, -2.8, 1.5, 0], y: [0, 1.5, 0] } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.9, repeat: isActive ? Infinity : 0 }}
        style={{ transformOrigin: '266px 172px' }}
      >
        <path d="M254 166V184C254 188 268 189 272 184V166" fill="#FFFFFF" stroke="#141414" strokeWidth="2" />
        {/* Face */}
        <path
          d="M242 132C240 152 248 169 266 169C283 169 292 154 291 136C290 120 278 112 263 112C249 112 243 121 242 132Z"
          fill="#FFFFFF"
          stroke="#141414"
          strokeWidth="2.2"
        />
        {/* Hair */}
        <path
          d="M239 131C234 118 244 102 262 100C278 98 294 106 297 121C302 124 303 134 295 140C291 134 290 126 283 123C275 119 261 124 251 123C245 123 242 127 239 131Z"
          fill="#141414"
          stroke="#141414"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Ear */}
        <path d="M291 138C296 137 298 143 294 147C291 149 289 147 289 144" fill="#FFFFFF" stroke="#141414" strokeWidth="2" />
        {/* Glasses & Smile */}
        <circle cx="254" cy="138" r="7" fill="none" stroke="#141414" strokeWidth="2" />
        <circle cx="272" cy="138" r="7" fill="none" stroke="#141414" strokeWidth="2" />
        <line x1="261" y1="138" x2="265" y2="138" stroke="#141414" strokeWidth="2" />
        <line x1="279" y1="138" x2="290" y2="136" stroke="#141414" strokeWidth="1.8" />
        <circle cx="253" cy="138" r="1.4" fill="#141414" />
        <circle cx="271" cy="138" r="1.4" fill="#141414" />
        <path
          d={isActive ? 'M255 153C259 158 266 158 270 153' : 'M256 154C260 157 265 157 268 154'}
          stroke="#141414"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </motion.g>

      {/* Laptop on Lap */}
      <path
        d="M116 202L198 202L216 261L132 261L116 202Z"
        fill="#FFFFFF"
        stroke="#141414"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <motion.circle
        cx="166"
        cy="231"
        r="6.5"
        fill="#F26722"
        animate={isActive ? { scale: [1, 1.25, 1] } : { scale: 1 }}
        transition={{ duration: 0.6, repeat: isActive ? Infinity : 0 }}
        style={{ transformOrigin: '166px 231px' }}
      />
      <path d="M214 261H272C276 261 278 266 274 267H204L214 261Z" fill="#FFFFFF" stroke="#141414" strokeWidth="2.2" strokeLinejoin="round" />

      {/* Interactive Mini React & Code Doodle Animation Overlay */}
      <AnimatePresence>
        {isActive && (
          <motion.g
            key="hero-doodles"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {/* Typing action ticks above keyboard */}
            <motion.path
              d="M225 234L221 226M234 232L235 223M243 234L247 226"
              stroke="#F26722"
              strokeWidth="2"
              strokeLinecap="round"
              animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
              transition={{ duration: 0.35, repeat: Infinity }}
            />

            {/* Floating Mini React Atom Doodle rising from laptop */}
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
              <g transform="translate(106, 152)">
                <motion.g
                  animate={{ rotate: 360 }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                  style={{ transformOrigin: '0px 0px' }}
                >
                  <ellipse cx="0" cy="0" rx="16" ry="6.2" stroke="#F26722" strokeWidth="1.9" />
                  <ellipse cx="0" cy="0" rx="16" ry="6.2" transform="rotate(60)" stroke="#141414" strokeWidth="1.8" />
                  <ellipse cx="0" cy="0" rx="16" ry="6.2" transform="rotate(120)" stroke="#141414" strokeWidth="1.8" />
                </motion.g>
                <circle cx="0" cy="0" r="3" fill="#F26722" />
              </g>
            </motion.g>

            {/* Hand-drawn </> Code Tag Bubble Doodle */}
            <motion.g
              initial={{ opacity: 0, y: 10, scale: 0.7 }}
              animate={{ opacity: 1, y: [0, -5, 0], scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{
                opacity: { duration: 0.25, delay: 0.06 },
                scale: { duration: 0.25, delay: 0.06 },
                y: { duration: 1.9, repeat: Infinity, ease: 'easeInOut' },
              }}
            >
              <rect
                x="170"
                y="148"
                width="46"
                height="24"
                rx="8"
                fill="#FFFFFF"
                stroke="#141414"
                strokeWidth="2"
              />
              <path
                d="M183 156L178 160L183 164M203 156L208 160L203 164M195 154L191 166"
                stroke="#F26722"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.g>

            {/* Idea Spark Rays above developer's head */}
            <motion.g
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: [0.6, 1, 0.6], scale: [0.92, 1.06, 0.92] }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.9, repeat: Infinity }}
              style={{ transformOrigin: '312px 96px' }}
            >
              <path
                d="M304 102L314 92M312 110L324 104M297 93L303 81"
                stroke="#F26722"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M326 84L328 90L334 92L328 94L326 100L324 94L318 92L324 90L326 84Z"
                fill="#F26722"
                stroke="#141414"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
            </motion.g>
          </motion.g>
        )}
      </AnimatePresence>

      {/* Ground Line */}
      <line x1="26" y1="371" x2="508" y2="371" stroke="#141414" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function AboutIllustration() {
  const [isHovered, setIsHovered] = useState(false);
  const [isTapped, setIsTapped] = useState(false);
  const tapTimeoutRef = useRef<number | null>(null);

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
    <svg
      viewBox="0 0 420 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleTap}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleTap();
        }
      }}
      tabIndex={0}
      className="w-full h-auto max-w-[380px] mx-auto select-none animate-sailing-slow cursor-pointer outline-none"
      role="img"
      aria-label="Interactive illustration of Tayan Patra enjoying coffee next to a window — hover or tap to play doodle animation"
    >
      {/* Arched Window on Left */}
      <path
        d="M44 176V92C44 58 72 34 106 34C140 34 168 58 168 92V176H44Z"
        fill="#FFFFFF"
        stroke="#141414"
        strokeWidth="2"
      />
      {/* Window Mullions */}
      <line x1="106" y1="34" x2="106" y2="176" stroke="#141414" strokeWidth="1.8" />
      <line x1="44" y1="112" x2="168" y2="112" stroke="#141414" strokeWidth="1.8" />
      {/* Subtle outdoor trees/clouds inside window (drift gently when active) */}
      <motion.g
        animate={isActive ? { x: [0, 3.5, 0] } : { x: 0 }}
        transition={{ duration: 2, repeat: isActive ? Infinity : 0, ease: 'easeInOut' }}
      >
        <path d="M54 96C62 84 78 86 84 96C90 90 100 94 102 104" stroke="#71717A" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M114 78C124 68 142 70 150 84" stroke="#71717A" strokeWidth="1.5" strokeLinecap="round" />
      </motion.g>
      <path d="M58 158C68 142 84 142 94 158" stroke="#71717A" strokeWidth="1.5" strokeLinecap="round" />

      {/* Sun doodle inside window when active */}
      <AnimatePresence>
        {isActive && (
          <motion.circle
            cx="134"
            cy="58"
            r="7"
            fill="#F26722"
            stroke="#141414"
            strokeWidth="1.5"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [1, 1.15, 1], opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 1.2, repeat: Infinity }}
          />
        )}
      </AnimatePresence>

      {/* Developer Character */}
      {/* Shoulders / Shirt */}
      <path
        d="M94 304C102 246 132 218 188 218C244 218 274 246 286 304H94Z"
        fill="#FFFFFF"
        stroke="#141414"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Shirt Sleeve Accent */}
      <path d="M126 248L142 290" stroke="#141414" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M244 244L236 276" stroke="#141414" strokeWidth="1.8" strokeLinecap="round" />

      {/* Neck & Face (friendly nod when active) */}
      <motion.g
        animate={isActive ? { rotate: [0, -3.5, 2, 0], y: [0, -2, 0] } : { rotate: 0, y: 0 }}
        transition={{ duration: 1.1, repeat: isActive ? Infinity : 0 }}
        style={{ transformOrigin: '192px 202px' }}
      >
        <path d="M174 196V220C174 226 198 226 198 220V196" fill="#FFFFFF" stroke="#141414" strokeWidth="2" />
        <path
          d="M162 152C162 180 176 202 198 202C220 202 232 182 232 154C232 130 216 116 196 116C174 116 162 132 162 152Z"
          fill="#FFFFFF"
          stroke="#141414"
          strokeWidth="2.2"
        />
        {/* Hair */}
        <path
          d="M160 156C148 146 146 122 162 110C172 96 198 94 214 106C228 106 238 118 234 134C224 128 216 124 202 128C194 131 186 142 184 152C176 148 168 150 160 156Z"
          fill="#141414"
          stroke="#141414"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Ear */}
        <path d="M162 156C155 155 154 164 160 168" fill="#FFFFFF" stroke="#141414" strokeWidth="2" />
        {/* Eyes & Smile */}
        <circle cx="204" cy="154" r="2.2" fill="#141414" />
        <circle cx="222" cy="154" r="2.2" fill="#141414" />
        <path d="M214 156L217 166L212 168" stroke="#141414" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path
          d={isActive ? 'M202 175C208 182 216 182 221 175' : 'M204 176C209 180 215 180 219 176'}
          stroke="#141414"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </motion.g>

      {/* Orange Coffee Mug & Hand (lifts for a coffee sip when active) */}
      <motion.g
        animate={
          isActive
            ? { y: [0, -10, 0], rotate: [0, -8, 0] }
            : { y: 0, rotate: 0 }
        }
        transition={{ duration: 1.25, repeat: isActive ? Infinity : 0, ease: 'easeInOut' }}
        style={{ transformOrigin: '216px 270px' }}
      >
        <path d="M170 278L204 268" stroke="#141414" strokeWidth="2" strokeLinecap="round" />
        <rect x="210" y="252" width="32" height="36" rx="4" fill="#F26722" stroke="#141414" strokeWidth="2.2" />
        <path d="M242 260H248C252 260 254 264 254 268C254 272 252 276 248 276H242" stroke="#141414" strokeWidth="2.2" />
        {/* Hand wrapping mug */}
        <path
          d="M190 270C196 266 212 264 216 270C220 276 216 286 204 286H190"
          fill="#FFFFFF"
          stroke="#141414"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Steam wisps */}
        <g className="animate-steam">
          <path d="M220 242C217 235 223 230 220 224" stroke="#F26722" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M231 244C228 237 234 232 231 226" stroke="#F26722" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      </motion.g>

      {/* Stack of Books on Right (top book hops slightly when active) */}
      <rect x="278" y="286" width="96" height="18" rx="3" fill="#FFFFFF" stroke="#141414" strokeWidth="2" />
      <line x1="292" y1="295" x2="316" y2="295" stroke="#F26722" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="284" y="268" width="84" height="18" rx="3" fill="#FFFFFF" stroke="#141414" strokeWidth="2" />
      <line x1="334" y1="277" x2="354" y2="277" stroke="#F26722" strokeWidth="2.4" strokeLinecap="round" />
      <motion.g
        animate={isActive ? { y: [0, -4, 0], rotate: [0, 1.5, 0] } : { y: 0, rotate: 0 }}
        transition={{ duration: 0.9, repeat: isActive ? Infinity : 0 }}
        style={{ transformOrigin: '322px 259px' }}
      >
        <rect x="276" y="250" width="92" height="18" rx="3" fill="#FFFFFF" stroke="#141414" strokeWidth="2" />
        <line x1="288" y1="259" x2="306" y2="259" stroke="#F26722" strokeWidth="2.4" strokeLinecap="round" />
      </motion.g>

      {/* Interactive Mini React & Creative Doodle Overlay */}
      <AnimatePresence>
        {isActive && (
          <motion.g
            key="about-doodles"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {/* Spinning Mini React Atom Doodle above books & mug */}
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
              <g transform="translate(312, 198)">
                <motion.g
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4.8, repeat: Infinity, ease: 'linear' }}
                  style={{ transformOrigin: '0px 0px' }}
                >
                  <ellipse cx="0" cy="0" rx="15" ry="5.8" stroke="#F26722" strokeWidth="1.9" />
                  <ellipse cx="0" cy="0" rx="15" ry="5.8" transform="rotate(60)" stroke="#141414" strokeWidth="1.8" />
                  <ellipse cx="0" cy="0" rx="15" ry="5.8" transform="rotate(120)" stroke="#141414" strokeWidth="1.8" />
                </motion.g>
                <circle cx="0" cy="0" r="2.8" fill="#F26722" />
              </g>
            </motion.g>

            {/* Idea Lightbulb / Spark Doodle near character head */}
            <motion.g
              initial={{ opacity: 0, scale: 0.5, y: 8 }}
              animate={{ opacity: 1, scale: [0.95, 1.08, 0.95], y: [0, -4, 0] }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ duration: 1.1, repeat: Infinity }}
              style={{ transformOrigin: '268px 116px' }}
            >
              {/* Bulb outline */}
              <path
                d="M260 118C260 111.5 265 107 271 107C277 107 282 111.5 282 118C282 122 279 125 276 127V131H266V127C263 125 260 122 260 118Z"
                fill="#FFFFFF"
                stroke="#141414"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path d="M268 135H274" stroke="#141414" strokeWidth="2" strokeLinecap="round" />
              <path d="M268 119L271 115L274 119" stroke="#F26722" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              {/* Doodle rays around bulb */}
              <path
                d="M271 98V102M285 105L282 108M290 118H286M257 105L260 108"
                stroke="#F26722"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </motion.g>

            {/* Extra Coffee Aroma Heart / Swirl Doodle */}
            <motion.path
              d="M225 212C220 207 215 202 220 196C224 192 228 197 226 202C230 198 235 202 231 207L225 212Z"
              fill="#F26722"
              stroke="#141414"
              strokeWidth="1.5"
              strokeLinejoin="round"
              initial={{ opacity: 0, y: 6, scale: 0.7 }}
              animate={{ opacity: [0.5, 1, 0.5], y: [2, -8, 2], scale: [0.9, 1.05, 0.9] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </motion.g>
        )}
      </AnimatePresence>

      {/* Desk Ground Line */}
      <line x1="20" y1="304" x2="398" y2="304" stroke="#141414" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function BigBrainsMockup() {
  return (
    <svg viewBox="0 0 320 190" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Monitor Stand */}
      <path d="M144 150H176L182 168H138L144 150Z" fill="#18181B" />
      <rect x="128" y="168" width="64" height="5" rx="2.5" fill="#18181B" />
      {/* Monitor Frame */}
      <rect x="52" y="24" width="216" height="128" rx="10" fill="#18181B" />
      <rect x="58" y="30" width="204" height="114" rx="6" fill="#FFFFFF" />
      {/* Browser top bar */}
      <rect x="58" y="30" width="204" height="16" rx="4" fill="#FAF6F3" />
      <circle cx="67" cy="38" r="2.2" fill="#F26722" />
      <circle cx="74" cy="38" r="2.2" fill="#D4D4D8" />
      <circle cx="81" cy="38" r="2.2" fill="#D4D4D8" />
      {/* Left studio canvas / photo editor */}
      <rect x="66" y="52" width="118" height="84" rx="5" fill="#FAF6F3" stroke="#E4E4E7" strokeWidth="1" />
      <rect x="74" y="60" width="102" height="54" rx="4" fill="#141414" />
      <circle cx="104" cy="82" r="10" fill="#F26722" />
      <path d="M74 104L98 86L118 100L138 78L176 114H74V104Z" fill="#27272A" />
      {/* Bottom filter sliders */}
      <rect x="74" y="121" width="38" height="4" rx="2" fill="#F26722" />
      <rect x="116" y="121" width="26" height="4" rx="2" fill="#D4D4D8" />
      <rect x="146" y="121" width="30" height="4" rx="2" fill="#141414" />
      {/* Right adjustment inspector panel */}
      <rect x="190" y="52" width="64" height="84" rx="5" fill="#141414" />
      <rect x="198" y="60" width="36" height="5" rx="1.5" fill="#FFFFFF" />
      <rect x="198" y="72" width="48" height="3" rx="1.5" fill="#3F3F46" />
      <rect x="198" y="72" width="32" height="3" rx="1.5" fill="#F26722" />
      <rect x="198" y="84" width="48" height="3" rx="1.5" fill="#3F3F46" />
      <rect x="198" y="84" width="22" height="3" rx="1.5" fill="#FFFFFF" />
      <rect x="198" y="96" width="48" height="3" rx="1.5" fill="#3F3F46" />
      <rect x="198" y="96" width="40" height="3" rx="1.5" fill="#F26722" />
      <rect x="198" y="114" width="48" height="14" rx="3" fill="#F26722" />
    </svg>
  );
}

export function BoardInsightMockup() {
  return (
    <svg viewBox="0 0 320 190" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Tablet / streaming directory frame */}
      <rect x="46" y="28" width="228" height="134" rx="12" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.5" />
      <rect x="54" y="36" width="212" height="118" rx="6" fill="#FAF6F3" />
      {/* Header strip */}
      <rect x="64" y="44" width="54" height="7" rx="2" fill="#141414" />
      <rect x="214" y="44" width="42" height="10" rx="5" fill="#F26722" />
      {/* Featured Banner */}
      <rect x="64" y="60" width="192" height="38" rx="6" fill="#141414" />
      <circle cx="84" cy="79" r="10" fill="#F26722" />
      <path d="M81 74L89 79L81 84V74Z" fill="#FFFFFF" />
      <rect x="102" y="72" width="76" height="6" rx="2" fill="#FFFFFF" />
      <rect x="102" y="82" width="52" height="4" rx="1.5" fill="#A1A1AA" />
      {/* 3 Directory Cards */}
      <rect x="64" y="106" width="58" height="40" rx="5" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1" />
      <rect x="69" y="111" width="48" height="20" rx="3" fill="#F4D7C5" />
      <rect x="69" y="136" width="34" height="4" rx="1.5" fill="#141414" />

      <rect x="131" y="106" width="58" height="40" rx="5" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1" />
      <rect x="136" y="111" width="48" height="20" rx="3" fill="#141414" />
      <rect x="136" y="136" width="38" height="4" rx="1.5" fill="#141414" />

      <rect x="198" y="106" width="58" height="40" rx="5" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1" />
      <rect x="203" y="111" width="48" height="20" rx="3" fill="#F26722" />
      <rect x="203" y="136" width="30" height="4" rx="1.5" fill="#141414" />
    </svg>
  );
}

export function PgsAppMockup() {
  return (
    <svg viewBox="0 0 320 190" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <g transform="rotate(10 160 95)">
        {/* Phone Body */}
        <rect x="110" y="14" width="100" height="164" rx="18" fill="#18181B" />
        <rect x="115" y="19" width="90" height="154" rx="14" fill="#FFFFFF" />
        {/* Dynamic notch */}
        <rect x="144" y="24" width="32" height="5" rx="2.5" fill="#18181B" />
        {/* Score Header */}
        <rect x="124" y="38" width="72" height="26" rx="6" fill="#FAF6F3" />
        <rect x="131" y="45" width="34" height="5" rx="2" fill="#141414" />
        <rect x="171" y="44" width="18" height="12" rx="4" fill="#F26722" />
        {/* Penfight Arena Canvas */}
        <rect x="124" y="70" width="72" height="62" rx="8" fill="#FAF6F3" stroke="#E4E4E7" strokeWidth="1.2" />
        {/* Pen 1 (Orange) */}
        <rect x="134" y="84" width="42" height="7" rx="3.5" transform="rotate(18 134 84)" fill="#F26722" stroke="#141414" strokeWidth="1.2" />
        {/* Pen 2 (Dark) */}
        <rect x="140" y="112" width="44" height="7" rx="3.5" transform="rotate(-14 140 112)" fill="#141414" />
        {/* Action button */}
        <rect x="124" y="140" width="72" height="20" rx="6" fill="#F26722" />
        <rect x="144" y="148" width="32" height="4" rx="2" fill="#FFFFFF" />
      </g>
    </svg>
  );
}

export function WaveBitsMockup() {
  return (
    <svg viewBox="0 0 320 190" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Sleek Mobile Music Player */}
      <rect x="108" y="14" width="104" height="164" rx="18" fill="#18181B" />
      <rect x="113" y="19" width="94" height="154" rx="14" fill="#141414" />
      {/* Album Art Card */}
      <rect x="123" y="30" width="74" height="62" rx="9" fill="#27272A" />
      <circle cx="160" cy="61" r="18" fill="#F26722" />
      <circle cx="160" cy="61" r="6" fill="#141414" />
      {/* Track Title + Equalizer */}
      <rect x="123" y="100" width="48" height="5" rx="2.5" fill="#FFFFFF" />
      <rect x="123" y="109" width="32" height="3.5" rx="1.75" fill="#A1A1AA" />
      {/* Audio Waveform Bars */}
      <rect x="123" y="124" width="4" height="12" rx="2" fill="#F26722" />
      <rect x="131" y="120" width="4" height="16" rx="2" fill="#F26722" />
      <rect x="139" y="125" width="4" height="11" rx="2" fill="#F26722" />
      <rect x="147" y="118" width="4" height="18" rx="2" fill="#FFFFFF" />
      <rect x="155" y="122" width="4" height="14" rx="2" fill="#FFFFFF" />
      <rect x="163" y="126" width="4" height="10" rx="2" fill="#52525B" />
      <rect x="171" y="121" width="4" height="15" rx="2" fill="#52525B" />
      <rect x="179" y="124" width="4" height="12" rx="2" fill="#52525B" />
      <rect x="187" y="127" width="4" height="9" rx="2" fill="#52525B" />
      {/* Player Controls */}
      <circle cx="160" cy="154" r="10" fill="#F26722" />
      <path d="M157 149L165 154L157 159V149Z" fill="#FFFFFF" />
      <rect x="132" y="151" width="8" height="6" rx="2" fill="#A1A1AA" />
      <rect x="180" y="151" width="8" height="6" rx="2" fill="#A1A1AA" />
    </svg>
  );
}

export function MomeMoviesMockup() {
  return (
    <svg viewBox="0 0 320 190" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Cinema Tablet Frame */}
      <rect x="44" y="24" width="232" height="142" rx="13" fill="#18181B" />
      <rect x="51" y="31" width="218" height="128" rx="8" fill="#141414" />
      {/* Top Bar */}
      <rect x="61" y="40" width="44" height="6" rx="2" fill="#F26722" />
      <rect x="220" y="39" width="38" height="8" rx="4" fill="#27272A" />
      {/* Hero Movie Spotlight */}
      <rect x="61" y="54" width="198" height="50" rx="7" fill="#27272A" />
      <circle cx="84" cy="79" r="12" fill="#F26722" />
      <path d="M81 74L90 79L81 84V74Z" fill="#FFFFFF" />
      <rect x="104" y="70" width="84" height="6" rx="2" fill="#FFFFFF" />
      <rect x="104" y="81" width="56" height="4" rx="2" fill="#A1A1AA" />
      <rect x="218" y="71" width="30" height="14" rx="4" fill="#F26722" />
      {/* Poster Row */}
      <rect x="61" y="112" width="44" height="38" rx="5" fill="#F26722" opacity="0.9" />
      <rect x="112" y="112" width="44" height="38" rx="5" fill="#3F3F46" />
      <rect x="163" y="112" width="44" height="38" rx="5" fill="#FAF6F3" />
      <rect x="214" y="112" width="45" height="38" rx="5" fill="#27272A" />
    </svg>
  );
}

export function GetiyMockup() {
  return (
    <svg viewBox="0 0 320 190" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Downloader App Card */}
      <rect x="60" y="24" width="200" height="142" rx="14" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.5" />
      <rect x="68" y="32" width="184" height="126" rx="9" fill="#FAF6F3" />
      {/* Header + URL Input */}
      <rect x="80" y="44" width="52" height="7" rx="2.5" fill="#141414" />
      <rect x="206" y="43" width="34" height="9" rx="4.5" fill="#F26722" />
      <rect x="80" y="60" width="160" height="22" rx="6" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1.2" />
      <rect x="88" y="69" width="96" height="4" rx="2" fill="#A1A1AA" />
      {/* Format Selection Chips */}
      <rect x="80" y="90" width="48" height="18" rx="5" fill="#141414" />
      <rect x="134" y="90" width="48" height="18" rx="5" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1" />
      <rect x="188" y="90" width="52" height="18" rx="5" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1" />
      {/* Download Progress Row */}
      <rect x="80" y="118" width="160" height="28" rx="7" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1" />
      <circle cx="96" cy="132" r="7" fill="#F26722" />
      <path d="M96 128V135M96 135L93 132M96 135L99 132" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="110" y="127" width="76" height="4" rx="2" fill="#141414" />
      <rect x="110" y="135" width="116" height="4" rx="2" fill="#E4E4E7" />
      <rect x="110" y="135" width="82" height="4" rx="2" fill="#F26722" />
    </svg>
  );
}

export function SiaBrawlMockup() {
  return (
    <svg viewBox="0 0 320 190" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Arcade Browser Frame */}
      <rect x="46" y="24" width="228" height="142" rx="12" fill="#18181B" />
      <rect x="52" y="30" width="216" height="130" rx="8" fill="#141414" />
      {/* Top Health Bars */}
      <rect x="64" y="42" width="76" height="9" rx="4.5" fill="#27272A" />
      <rect x="64" y="42" width="58" height="9" rx="4.5" fill="#F26722" />
      <circle cx="160" cy="46.5" r="9" fill="#FFFFFF" />
      <rect x="180" y="42" width="76" height="9" rx="4.5" fill="#27272A" />
      <rect x="200" y="42" width="56" height="9" rx="4.5" fill="#FFFFFF" />
      {/* Arena Stage */}
      <rect x="64" y="62" width="192" height="82" rx="8" fill="#1F1F23" stroke="#3F3F46" strokeWidth="1.2" />
      {/* Left Fighter */}
      <circle cx="114" cy="100" r="18" fill="#F26722" />
      <path d="M126 94L146 86L134 106Z" fill="#FFFFFF" />
      {/* Impact Spark */}
      <path d="M156 88L162 96L172 92L165 102L173 110L161 107L155 116L154 105L145 101L154 96Z" fill="#F26722" />
      {/* Right Fighter */}
      <circle cx="206" cy="102" r="18" fill="#FFFFFF" />
      <rect x="196" y="96" width="10" height="5" rx="2.5" fill="#141414" />
      {/* Floor Shadow */}
      <line x1="78" y1="130" x2="242" y2="130" stroke="#3F3F46" strokeWidth="2" strokeLinecap="round" />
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
