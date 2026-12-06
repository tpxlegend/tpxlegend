import React from 'react';
import { motion } from 'motion/react';

export type DoodleVariant = 'atom' | 'spark' | 'code' | 'crown';

interface HoverDoodleProps {
  variant?: DoodleVariant;
  className?: string;
}

/**
 * Mini React & hand-drawn cartoon doodle badge that pops up and animates
 * whenever the parent card or tab (`group`) is hovered, focused, or tapped.
 */
export function HoverDoodleBadge({
  variant = 'atom',
  className = 'top-2.5 right-2.5',
}: HoverDoodleProps) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute ${className} z-20 opacity-0 scale-50 -translate-y-1 rotate-[-12deg] group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0 group-hover:rotate-0 group-focus-visible:opacity-100 group-focus-visible:scale-100 group-active:opacity-100 group-active:scale-100 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]`}
    >
      {variant === 'atom' && (
        <svg viewBox="0 0 28 28" className="w-6 h-6 overflow-visible" fill="none">
          <g className="origin-center animate-[spin_5s_linear_infinite]">
            <ellipse cx="14" cy="14" rx="11" ry="4.3" stroke="#F26722" strokeWidth="1.7" />
            <ellipse
              cx="14"
              cy="14"
              rx="11"
              ry="4.3"
              transform="rotate(60 14 14)"
              stroke="currentColor"
              className="text-[#141414] dark:text-[#F4F4F5]"
              strokeWidth="1.5"
            />
            <ellipse
              cx="14"
              cy="14"
              rx="11"
              ry="4.3"
              transform="rotate(120 14 14)"
              stroke="currentColor"
              className="text-[#141414] dark:text-[#F4F4F5]"
              strokeWidth="1.5"
            />
          </g>
          <circle cx="14" cy="14" r="2.2" fill="#F26722" />
          {/* Tiny hand-drawn spark ticks */}
          <path
            d="M2 5L4.5 7M25 4L22.5 6.5"
            stroke="#F26722"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      )}

      {variant === 'spark' && (
        <svg viewBox="0 0 28 28" className="w-6 h-6 overflow-visible" fill="none">
          <path
            d="M14 3L16.2 10.2L23.5 12.5L16.2 14.8L14 22L11.8 14.8L4.5 12.5L11.8 10.2L14 3Z"
            fill="#F26722"
            stroke="currentColor"
            className="text-[#141414] dark:text-[#F4F4F5]"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M22 3.5L24.5 2M5.5 21.5L3 23.5M23 20.5L25.5 22"
            stroke="#F26722"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      )}

      {variant === 'code' && (
        <svg viewBox="0 0 34 24" className="w-7 h-5 overflow-visible" fill="none">
          <rect
            x="1.5"
            y="2"
            width="31"
            height="20"
            rx="6"
            className="fill-white dark:fill-[#1F1F24] stroke-[#141414] dark:stroke-[#F4F4F5]"
            strokeWidth="1.6"
          />
          <path
            d="M11 8.5L7.5 12L11 15.5M23 8.5L26.5 12L23 15.5M18.8 7.5L15.2 16.5"
            stroke="#F26722"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}

      {variant === 'crown' && (
        <svg viewBox="0 0 28 24" className="w-6 h-5 overflow-visible" fill="none">
          <path
            d="M4 17L6.5 7L12 12.5L14 5L16 12.5L21.5 7L24 17H4Z"
            fill="#F26722"
            stroke="currentColor"
            className="text-[#141414] dark:text-[#F4F4F5]"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M7 2.5L8.5 4.5M14 1V3M21 2.5L19.5 4.5"
            stroke="#F26722"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      )}
    </span>
  );
}

/**
 * Tiny doodle burst for navigation tabs & buttons on hover/tap.
 */
export function TabHoverDoodle() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -top-2 -right-2.5 opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 group-focus-visible:opacity-100 group-focus-visible:scale-100 transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]"
    >
      <svg viewBox="0 0 18 18" className="w-3.5 h-3.5 overflow-visible" fill="none">
        <g className="origin-center animate-[spin_4s_linear_infinite]">
          <ellipse cx="9" cy="9" rx="7" ry="2.7" stroke="#F26722" strokeWidth="1.5" />
          <ellipse
            cx="9"
            cy="9"
            rx="7"
            ry="2.7"
            transform="rotate(60 9 9)"
            stroke="currentColor"
            className="text-[#141414] dark:text-[#F4F4F5]"
            strokeWidth="1.3"
          />
          <ellipse
            cx="9"
            cy="9"
            rx="7"
            ry="2.7"
            transform="rotate(120 9 9)"
            stroke="currentColor"
            className="text-[#141414] dark:text-[#F4F4F5]"
            strokeWidth="1.3"
          />
        </g>
        <circle cx="9" cy="9" r="1.5" fill="#F26722" />
      </svg>
    </span>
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
  const words = text.split(' ');

  return (
    <Tag className={className}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden mr-[0.26em] last:mr-0 align-bottom">
          <motion.span
            initial={{ y: '100%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: false, amount: 0.35 }}
            transition={{
              duration: 0.55,
              delay: idx * 0.045,
              ease: EASE_OUT_EXPO,
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </span>
      ))}
      {highlight && (
        <span className="inline-block overflow-hidden ml-[0.26em] align-bottom">
          <motion.span
            initial={{ y: '100%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: false, amount: 0.35 }}
            transition={{
              duration: 0.55,
              delay: words.length * 0.045,
              ease: EASE_OUT_EXPO,
            }}
            className="inline-block text-[#F26722]"
          >
            {highlight}
          </motion.span>
        </span>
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
