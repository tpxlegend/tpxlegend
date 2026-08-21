import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';

// Character pool for matrix / cyber decryption effect
const GLYPHS = '01#$_<>/[]{}*&^~+=!?:;%@TPX';

interface ScrambleTextProps {
  text: string;
  className?: string;
  as?: 'span' | 'div' | 'h1' | 'h2' | 'h3' | 'p';
  triggerOnHover?: boolean;
  triggerInView?: boolean;
  speed?: number;
  duration?: number;
}

export function ScrambleText({
  text,
  className = '',
  as = 'span',
  triggerOnHover = true,
  triggerInView = true,
  speed = 25,
  duration = 800,
}: ScrambleTextProps) {
  const [displayText, setDisplayText] = useState(text);
  const [isScrambling, setIsScrambling] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const intervalRef = useRef<any>(null);

  const startScramble = () => {
    if (isScrambling) return;
    setIsScrambling(true);

    const length = text.length;
    let iteration = 0;
    const maxIterations = Math.max(12, Math.floor(duration / speed));

    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setDisplayText(
        text
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (index < (iteration / maxIterations) * length) {
              return text[index];
            }
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join('')
      );

      iteration += 1;
      if (iteration > maxIterations) {
        clearInterval(intervalRef.current);
        setDisplayText(text);
        setIsScrambling(false);
      }
    }, speed);
  };

  useEffect(() => {
    if (triggerInView && inView) {
      startScramble();
    }
    return () => clearInterval(intervalRef.current);
  }, [inView, text]);

  const Tag = as;

  return (
    <Tag
      ref={ref as any}
      onMouseEnter={triggerOnHover ? startScramble : undefined}
      className={`inline-block font-mono cursor-default transition-colors ${className}`}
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

  return (
    <div className={`flex flex-col ${center ? 'items-center text-center' : 'items-start text-left'} mb-14`}>
      {/* Badge with animated scan dot */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5 }}
        className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg text-xs font-mono font-bold border mb-3.5 shadow-sm ${colorMap[badgeColor]}`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-current animate-ping" />
        <span>
          {badgeCode} // <ScrambleText text={badgeLabel} />
        </span>
      </motion.div>

      {/* Main Title with kinetic reveal & gradient highlight */}
      <motion.h2
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className={`text-3xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight uppercase ${
          isDarkMode ? 'text-white' : 'text-zinc-950'
        }`}
      >
        <SplitCharReveal text={title} delay={0.1} />
      </motion.h2>

      {/* Subtitle with word reveal */}
      {subtitle && (
        <p className="mt-3.5 text-sm sm:text-base text-zinc-400 max-w-2xl font-sans leading-relaxed">
          <SplitWordReveal text={subtitle} delay={0.2} />
        </p>
      )}
    </div>
  );
}
