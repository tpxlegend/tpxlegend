import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { PBR_IDS } from './PbrTextureDefs';

export type DoodleVariant = 'atom' | 'spark' | 'code' | 'crown';

interface HoverDoodleProps {
  variant?: DoodleVariant;
  className?: string;
}

/**
 * Shared SVG renderer for a single PBR-textured enamel/chrome/ceramic doodle.
 * Features directional albedo gradients, micro-speckle roughness overlay,
 * inner bevel highlights, specular glint dots, and ambient occlusion shadows.
 */
export function PbrDoodleGlyph({
  variant = 'atom',
  className = 'w-7 h-7',
  useHeavyFilter = false,
}: {
  variant?: DoodleVariant;
  className?: string;
  useHeavyFilter?: boolean;
}) {
  const aoStyle = { filter: `url(#${PBR_IDS.badgeShadow})` };

  if (variant === 'atom') {
    return (
      <svg viewBox="0 0 36 36" className={`${className} overflow-visible`} fill="none" style={aoStyle}>
        {/* Back orbital ring (anodized gunmetal with rim highlight) */}
        <g className="origin-center animate-[spin_6.5s_linear_infinite]">
          <ellipse
            cx="18"
            cy="18"
            rx="13.5"
            ry="5.4"
            transform="rotate(60 18 18)"
            stroke={`url(#${PBR_IDS.metalChrome})`}
            strokeWidth="2.9"
          />
          <ellipse
            cx="18"
            cy="18"
            rx="13.5"
            ry="5.4"
            transform="rotate(60 18 18)"
            stroke="#141417"
            strokeOpacity="0.45"
            strokeWidth="0.9"
          />
          <ellipse
            cx="18"
            cy="18"
            rx="13.5"
            ry="5.4"
            transform="rotate(120 18 18)"
            stroke={`url(#${PBR_IDS.metalDark})`}
            strokeWidth="2.8"
          />
          <ellipse
            cx="18"
            cy="18"
            rx="13.5"
            ry="5.4"
            transform="rotate(120 18 18)"
            stroke="#FFFFFF"
            strokeOpacity="0.35"
            strokeWidth="0.7"
          />
          {/* Primary orange anodized ring */}
          <ellipse
            cx="18"
            cy="18"
            rx="13.5"
            ry="5.4"
            stroke={`url(#${PBR_IDS.orangeEnamel})`}
            strokeWidth="3.1"
          />
          <ellipse
            cx="18"
            cy="18"
            rx="13.5"
            ry="5.4"
            stroke={`url(#${PBR_IDS.orangeRim})`}
            strokeWidth="0.8"
          />
          {/* Orbiting metallic electron bead */}
          <circle cx="31.5" cy="18" r="2.1" fill={`url(#${PBR_IDS.metalChrome})`} stroke="#27272A" strokeWidth="0.6" />
          <circle cx="30.9" cy="17.3" r="0.7" fill="#FFFFFF" />
        </g>

        {/* Sculpted glossy enamel nucleus sphere */}
        <circle
          cx="18"
          cy="18"
          r="4.2"
          fill={`url(#${PBR_IDS.orangeSphere})`}
          stroke="#7C2604"
          strokeWidth="0.7"
          filter={useHeavyFilter ? `url(#${PBR_IDS.enamelFilter})` : undefined}
        />
        {/* Micro-roughness grain over nucleus */}
        <circle cx="18" cy="18" r="4.1" fill={`url(#${PBR_IDS.microSpeckle})`} />
        {/* Crisp key-light specular glint */}
        <ellipse cx="16.7" cy="16.5" rx="1.35" ry="0.85" transform="rotate(-30 16.7 16.5)" fill="#FFFFFF" fillOpacity="0.9" />
        {/* Secondary bounce light rim */}
        <path d="M16.2 21.1A3.4 3.4 0 0 0 20.9 19.6" stroke="#FFD6BC" strokeOpacity="0.6" strokeWidth="0.7" strokeLinecap="round" />

        {/* Tiny anodized spark ticks */}
        <path
          d="M3.5 6.5L6.5 9M32.5 5.5L29.5 8"
          stroke={`url(#${PBR_IDS.orangeEnamel})`}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (variant === 'spark') {
    return (
      <svg viewBox="0 0 36 36" className={`${className} overflow-visible`} fill="none" style={aoStyle}>
        {/* Outer bevelled star shadow base */}
        <path
          d="M18 3.2L21.2 12.6L30.8 16L21.2 19.4L18 29.2L14.8 19.4L5.2 16L14.8 12.6L18 3.2Z"
          fill="#6E2204"
          transform="translate(0.5 1.4)"
          opacity="0.45"
        />
        {/* Sculpted PBR enamel star body */}
        <path
          d="M18 3L21.3 12.5L31 16L21.3 19.5L18 29L14.7 19.5L5 16L14.7 12.5L18 3Z"
          fill={`url(#${PBR_IDS.metalGold})`}
          stroke="#5C1D04"
          strokeWidth="1.2"
          strokeLinejoin="round"
          filter={useHeavyFilter ? `url(#${PBR_IDS.enamelFilter})` : undefined}
        />
        {/* Faceted upper-left key-light plane */}
        <path
          d="M18 3L18 16L5 16L14.7 12.5L18 3Z"
          fill="#FFFFFF"
          fillOpacity="0.32"
        />
        {/* Faceted lower-right shadow plane */}
        <path
          d="M18 29L18 16L31 16L21.3 19.5L18 29Z"
          fill="#7C2604"
          fillOpacity="0.28"
        />
        {/* Micro-speckle texture overlay */}
        <path
          d="M18 3L21.3 12.5L31 16L21.3 19.5L18 29L14.7 19.5L5 16L14.7 12.5L18 3Z"
          fill={`url(#${PBR_IDS.microSpeckle})`}
        />
        {/* Crisp inner specular rim */}
        <path
          d="M18 5.2L20.4 13.1L28.2 16"
          stroke="#FFF7DF"
          strokeOpacity="0.88"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Metallic satellite sparkle beads */}
        <circle cx="28.5" cy="5.5" r="2" fill={`url(#${PBR_IDS.metalChrome})`} stroke="#27272A" strokeWidth="0.6" />
        <circle cx="28" cy="4.9" r="0.65" fill="#FFFFFF" />
        <path
          d="M6.5 27.5L4 29.8M29.5 26.8L32.2 28.8"
          stroke={`url(#${PBR_IDS.orangeEnamel})`}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (variant === 'code') {
    return (
      <svg viewBox="0 0 42 30" className={`${className} overflow-visible`} fill="none" style={aoStyle}>
        {/* Embossed ceramic base thickness (3D extrusion bottom lip) */}
        <rect
          x="2"
          y="4.5"
          width="38"
          height="23"
          rx="7.5"
          fill={`url(#${PBR_IDS.metalDark})`}
        />
        {/* Sculpted top enamel/ceramic plate */}
        <rect
          x="2"
          y="2.5"
          width="38"
          height="22.5"
          rx="7.2"
          fill={`url(#${PBR_IDS.glassPill})`}
          stroke="#27272A"
          strokeWidth="1.2"
          filter={useHeavyFilter ? `url(#${PBR_IDS.ceramicFilter})` : undefined}
        />
        {/* Subtle tactile speckle over plate */}
        <rect
          x="3"
          y="3.5"
          width="36"
          height="20.5"
          rx="6.2"
          fill={`url(#${PBR_IDS.microSpeckle})`}
        />
        {/* Diagonal glass specular reflection */}
        <path
          d="M9 3.5H20L12 24H5.5C3.8 24 3 22.8 3 21V9.5C3 6 5.5 3.5 9 3.5Z"
          fill={`url(#${PBR_IDS.glassSheen})`}
        />
        {/* Crisp upper inner bevel highlight */}
        <line x1="8" y1="4.2" x2="34" y2="4.2" stroke="#FFFFFF" strokeOpacity="0.92" strokeWidth="1" strokeLinecap="round" />
        {/* Engraved PBR orange </> glyph */}
        <path
          d="M14.2 9.4L9.4 13.7L14.2 18M27.8 9.4L32.6 13.7L27.8 18M23.1 8.4L18.9 19"
          stroke="#5C1D04"
          strokeOpacity="0.28"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="translate(0 0.9)"
        />
        <path
          d="M14.2 9.4L9.4 13.7L14.2 18M27.8 9.4L32.6 13.7L27.8 18M23.1 8.4L18.9 19"
          stroke={`url(#${PBR_IDS.orangeEnamel})`}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // 'crown'
  return (
    <svg viewBox="0 0 36 30" className={`${className} overflow-visible`} fill="none" style={aoStyle}>
      {/* Extruded metallic base depth */}
      <path
        d="M5 23L8.2 10.5L15 16.5L18 7.5L21 16.5L27.8 10.5L31 23H5Z"
        fill="#5C1D04"
        transform="translate(0 1.6)"
        opacity="0.45"
      />
      {/* Main sculpted anodized crown */}
      <path
        d="M5 22L8.2 9.5L15 15.8L18 6.8L21 15.8L27.8 9.5L31 22H5Z"
        fill={`url(#${PBR_IDS.orangeEnamel})`}
        stroke="#4A1603"
        strokeWidth="1.2"
        strokeLinejoin="round"
        filter={useHeavyFilter ? `url(#${PBR_IDS.enamelFilter})` : undefined}
      />
      {/* Faceted specular highlights on crown peaks */}
      <path d="M18 6.8L18 22H5L8.2 9.5L15 15.8L18 6.8Z" fill="#FFFFFF" fillOpacity="0.18" />
      <path d="M5 22L8.2 9.5L15 15.8L18 6.8L21 15.8L27.8 9.5L31 22H5Z" fill={`url(#${PBR_IDS.microSpeckle})`} />
      {/* Machined gold/chrome base band */}
      <rect
        x="5"
        y="19.5"
        width="26"
        height="4.4"
        rx="2"
        fill={`url(#${PBR_IDS.metalGold})`}
        stroke="#4A1603"
        strokeWidth="0.9"
      />
      <line x1="7" y1="20.7" x2="29" y2="20.7" stroke="#FFF8DC" strokeOpacity="0.82" strokeWidth="0.8" strokeLinecap="round" />
      {/* Glossy crown pearl tips */}
      {[
        { cx: 8.2, cy: 9.2 },
        { cx: 18, cy: 6.2 },
        { cx: 27.8, cy: 9.2 },
      ].map((orb) => (
        <g key={`${orb.cx}-${orb.cy}`}>
          <circle cx={orb.cx} cy={orb.cy} r="2.2" fill={`url(#${PBR_IDS.metalChrome})`} stroke="#27272A" strokeWidth="0.6" />
          <circle cx={orb.cx - 0.65} cy={orb.cy - 0.65} r="0.7" fill="#FFFFFF" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Tactile PBR-textured enamel/chrome doodle pin that pops up and animates
 * whenever the parent card or tab (`group`) is hovered, focused, or tapped.
 */
export function HoverDoodleBadge({
  variant = 'atom',
  className = 'top-2.5 right-2.5',
}: HoverDoodleProps) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute ${className} z-20 opacity-0 scale-50 -translate-y-1.5 rotate-[-14deg] group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0 group-hover:rotate-0 group-focus-visible:opacity-100 group-focus-visible:scale-100 group-active:opacity-100 group-active:scale-100 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]`}
    >
      <PbrDoodleGlyph
        variant={variant}
        className={variant === 'code' ? 'w-9 h-6' : 'w-7 h-7'}
      />
    </span>
  );
}

/**
 * Compact PBR spinning atom pin for navigation tabs & buttons on hover/tap.
 */
export function TabHoverDoodle() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -top-2.5 -right-3 opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 group-focus-visible:opacity-100 group-focus-visible:scale-100 transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]"
    >
      <svg
        viewBox="0 0 22 22"
        className="w-4.5 h-4.5 overflow-visible"
        fill="none"
        style={{ filter: `url(#${PBR_IDS.badgeShadow})` }}
      >
        <g className="origin-center animate-[spin_4.5s_linear_infinite]">
          <ellipse cx="11" cy="11" rx="8.2" ry="3.2" stroke={`url(#${PBR_IDS.orangeEnamel})`} strokeWidth="2.1" />
          <ellipse
            cx="11"
            cy="11"
            rx="8.2"
            ry="3.2"
            transform="rotate(60 11 11)"
            stroke={`url(#${PBR_IDS.metalChrome})`}
            strokeWidth="1.7"
          />
          <ellipse
            cx="11"
            cy="11"
            rx="8.2"
            ry="3.2"
            transform="rotate(120 11 11)"
            stroke={`url(#${PBR_IDS.metalDark})`}
            strokeWidth="1.6"
          />
        </g>
        <circle cx="11" cy="11" r="2.6" fill={`url(#${PBR_IDS.orangeSphere})`} stroke="#7C2604" strokeWidth="0.5" />
        <circle cx="10.2" cy="10.2" r="0.85" fill="#FFFFFF" fillOpacity="0.9" />
      </svg>
    </span>
  );
}

/**
 * Interactive floating PBR enamel pin charm used sparingly in the hero stage
 * so detailed PBR doodle craft is visibly tactile even before hovering cards.
 */
export function PbrHeroDoodleCharm({
  variant,
  className = '',
  delayed = false,
  label,
}: {
  variant: DoodleVariant;
  className?: string;
  delayed?: boolean;
  label: string;
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.18, rotate: variant === 'code' ? -4 : 10 }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: 'spring', stiffness: 420, damping: 20 }}
      className={`select-none cursor-grab active:cursor-grabbing ${delayed ? 'animate-pbr-bob-delayed' : 'animate-pbr-bob'} ${className}`}
      title={label}
      aria-label={label}
      role="img"
    >
      <PbrDoodleGlyph
        variant={variant}
        useHeavyFilter
        className={variant === 'code' ? 'w-14 h-10 sm:w-16 sm:h-11' : 'w-11 h-11 sm:w-13 sm:h-13'}
      />
    </motion.div>
  );
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface ScrollAnimatedHeadingProps {
  text: string;
  highlight?: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
}

/**
 * Word-by-word staggered scroll reveal animation for section headings and key text.
 */
export function ScrollAnimatedHeading({
  text,
  highlight,
  className = '',
  as: Tag = 'h2',
}: ScrollAnimatedHeadingProps) {
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const isInView = useInView(headingRef, { once: false, amount: 0.15 });
  const words = text.split(' ');

  return (
    <Tag ref={headingRef} className={className}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ y: 14, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 14, opacity: 0 }}
          transition={{
            duration: 0.5,
            delay: idx * 0.045,
            ease: EASE_OUT_EXPO,
          }}
          className="inline-block mr-[0.26em] last:mr-0"
        >
          {word}
        </motion.span>
      ))}
      {highlight && (
        <motion.span
          initial={{ y: 14, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 14, opacity: 0 }}
          transition={{
            duration: 0.5,
            delay: words.length * 0.045,
            ease: EASE_OUT_EXPO,
          }}
          className="inline-block ml-[0.26em] text-[#F26722]"
        >
          {highlight}
        </motion.span>
      )}
    </Tag>
  );
}

interface ScrollAnimatedTextProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Smooth scroll-triggered paragraph/text reveal that animates into view as you scroll.
 */
export function ScrollAnimatedText({
  children,
  className = '',
  delay = 0,
}: ScrollAnimatedTextProps) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.25 }}
      transition={{ duration: 0.6, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.p>
  );
}
