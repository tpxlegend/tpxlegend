import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { useTextScramble, SCRAMBLE_GLYPHS } from '../utils/useTextScramble';

interface ScrambleTextProps {
  text: string;
  className?: string;
  as?: 'span' | 'div' | 'h1' | 'h2' | 'h3' | 'p';
  triggerOnHover?: boolean;
  triggerInView?: boolean;
  speed?: number;
  duration?: number;
  delay?: number;
}

export function ScrambleText({
  text,
  className = '',
  as = 'span',
  triggerOnHover = true,
  triggerInView = true,
  speed = 28,
  duration = 1500, // 1.5 seconds default
  delay = 0,
}: ScrambleTextProps) {
  const { displayText, startScramble, containerRef } = useTextScramble(text, {
    duration,
    speed,
    triggerInView,
    triggerOnHover,
    delay,
  });

  const Tag = as;

  return (
    <Tag
      ref={containerRef as any}
      onMouseEnter={triggerOnHover ? startScramble : undefined}
      className={`inline-block font-mono cursor-default transition-colors ${className}`}
    >
      {displayText}
    </Tag>
  );
}

interface ScrambleHeadingProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'span' | 'div';
  duration?: number;
  delay?: number;
  triggerInView?: boolean;
  triggerOnHover?: boolean;
}

/**
 * Headline component that executes a 1.5s matrix text scramble
 * upon entering the viewport or mounting.
 */
export function ScrambleHeading({
  text,
  className = '',
  as = 'h2',
  duration = 1500, // 1.5 seconds entrance sequence
  delay = 0,
  triggerInView = true,
  triggerOnHover = true,
}: ScrambleHeadingProps) {
  const { displayText, isScrambling, startScramble, containerRef } = useTextScramble(text, {
    duration,
    delay,
    triggerInView,
    triggerOnHover,
  });

  const Tag = as;

  return (
    <Tag
      ref={containerRef as any}
      onClick={startScramble}
      className={`inline-block select-none transition-all duration-200 ${
        isScrambling ? 'tracking-wider font-mono opacity-95' : ''
      } ${className}`}
    >
      {displayText}
    </Tag>
  );
}

interface SplitCharRevealProps {
  text: string;
  className?: string;
  delay?: number;
  staggerDelay?: number;
}

export function SplitCharReveal({
  text,
  className = '',
  delay = 0,
  staggerDelay = 0.02,
}: SplitCharRevealProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <span ref={ref} className={`inline-flex flex-wrap overflow-hidden ${className}`}>
      {text.split('').map((char, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, y: '100%', rotateX: -60 }}
          animate={inView ? { opacity: 1, y: '0%', rotateX: 0 } : {}}
          transition={{
            duration: 0.5,
            delay: delay + index * staggerDelay,
            ease: [0.215, 0.61, 0.355, 1],
          }}
          className="inline-block transform-gpu"
          style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

interface SplitWordRevealProps {
  text: string;
  className?: string;
  delay?: number;
  staggerDelay?: number;
}

export function SplitWordReveal({
  text,
  className = '',
  delay = 0,
  staggerDelay = 0.06,
}: SplitWordRevealProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const words = text.split(' ');

  return (
    <span ref={ref} className={`inline-flex flex-wrap gap-x-2 gap-y-1 ${className}`}>
      {words.map((word, index) => (
        <span key={index} className="inline-block overflow-hidden pb-1">
          <motion.span
            initial={{ opacity: 0, y: 30, filter: 'blur(4px)' }}
            animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{
              duration: 0.6,
              delay: delay + index * staggerDelay,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

interface AnimatedCounterProps {
  value: string | number;
  duration?: number;
  className?: string;
}

export function AnimatedCounter({ value, duration = 1.6, className = '' }: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  // Extract numeric portion if value is string like "1,200+"
  const stringVal = String(value);
  const numericMatch = stringVal.replace(/[^0-9.]/g, '');
  const targetNum = parseFloat(numericMatch) || 0;
  const prefix = stringVal.match(/^[^0-9]*/)?.[0] || '';
  const suffix = stringVal.match(/[^0-9.]*$/)?.[0] || '';

  useEffect(() => {
    if (!inView || targetNum === 0) return;

    let startTimestamp: number | null = null;
    let animFrame: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      // Ease out quartic
      const easeOut = 1 - Math.pow(1 - progress, 4);
      const current = Math.floor(easeOut * targetNum);
      setCount(current);

      if (progress < 1) {
        animFrame = requestAnimationFrame(step);
      } else {
        setCount(targetNum);
      }
    };

    animFrame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animFrame);
  }, [inView, targetNum, duration]);

  if (targetNum === 0) {
    return <span className={className}>{value}</span>;
  }

  // Format with commas if > 999
  const formattedNumber = count.toLocaleString();

  return (
    <span ref={ref} className={`font-mono inline-block ${className}`}>
      {prefix}
      {formattedNumber}
      {suffix}
    </span>
  );
}

interface KineticHeadingProps {
  badgeCode: string;
  badgeLabel: string;
  title: string;
  subtitle?: string;
  badgeColor?: 'indigo' | 'cyan' | 'emerald' | 'amber' | 'purple' | 'rose';
  isDarkMode?: boolean;
  center?: boolean;
}

export function KineticHeading({
  badgeCode,
  badgeLabel,
  title,
  subtitle,
  badgeColor = 'indigo',
  isDarkMode = true,
  center = true,
}: KineticHeadingProps) {
  const colorMap = {
    indigo: 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400',
    cyan: 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400',
    emerald: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
    amber: 'bg-amber-500/10 border-amber-500/30 text-amber-400',
    purple: 'bg-purple-500/10 border-purple-500/30 text-purple-400',
    rose: 'bg-rose-500/10 border-rose-500/30 text-rose-400',
  };

  const { displayText: titleDisplay, isScrambling, startScramble, containerRef } = useTextScramble(title, {
    duration: 1500, // 1.5s reveal as requested
    triggerInView: true,
    triggerOnHover: true,
    delay: 100,
  });

  return (
    <div className={`flex flex-col ${center ? 'items-center text-center' : 'items-start text-left'} mb-8 sm:mb-10`}>
      {/* Badge with animated scan dot */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.4 }}
        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[10px] sm:text-[11px] font-mono font-bold border mb-2 shadow-xs ${colorMap[badgeColor]}`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
        <span>
          {badgeCode} // <ScrambleText text={badgeLabel} duration={1500} />
        </span>
      </motion.div>

      {/* Main Title with 1.5s Text Scramble Entrance Sequence */}
      <motion.h2
        ref={containerRef as any}
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        onClick={startScramble}
        className={`text-2xl sm:text-3xl lg:text-4xl font-black font-heading tracking-tight uppercase cursor-pointer select-none transition-colors ${
          isDarkMode ? 'text-white hover:text-indigo-200' : 'text-zinc-950 hover:text-indigo-900'
        } ${isScrambling ? 'font-mono' : ''}`}
      >
        {titleDisplay}
      </motion.h2>

      {/* Subtitle with word reveal */}
      {subtitle && (
        <p className="mt-2 text-xs sm:text-sm text-zinc-400 max-w-2xl font-sans leading-relaxed">
          <SplitWordReveal text={subtitle} delay={0.15} />
        </p>
      )}
    </div>
  );
}
