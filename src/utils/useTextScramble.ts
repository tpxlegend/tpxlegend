import { useState, useEffect, useRef, useCallback } from 'react';

// Character glyphs pool for cybernetic / digital matrix scramble effect
export const SCRAMBLE_GLYPHS = '01#$_<>/[]{}*&^~+=!?:;%@TPX0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export interface UseTextScrambleOptions {
  /** Total animation duration in milliseconds. Defaults to 1500ms (1.5 seconds) */
  duration?: number;
  /** Speed of glyph mutation in milliseconds. Defaults to 30ms */
  speed?: number;
  /** Character glyphs pool to pick random characters from */
  characterSet?: string;
  /** Whether to automatically start upon mounting. Defaults to false if triggerInView is true */
  autoStart?: boolean;
  /** Whether to start scrambling when element enters the viewport. Defaults to true */
  triggerInView?: boolean;
  /** Whether hovering over the element re-triggers scramble. Defaults to false */
  triggerOnHover?: boolean;
  /** Delay before scramble animation begins in milliseconds. Defaults to 0 */
  delay?: number;
  /** Viewport margin for IntersectionObserver. Defaults to '-40px' */
  viewportMargin?: string;
  /** Optional callback fired when scramble finishes */
  onComplete?: () => void;
}

/**
 * Custom text scrambling hook that takes a string and progressively reveals
 * the actual characters over 1.5 seconds (or custom duration) using a
 * matrix-style cybernetic glyph scramble sequence.
 */
export function useTextScramble(
  targetText: string,
  options: UseTextScrambleOptions = {}
) {
  const {
    duration = 1500, // 1.5 seconds as specified
    speed = 30,
    characterSet = SCRAMBLE_GLYPHS,
    autoStart = false,
    triggerInView = true,
    triggerOnHover = false,
    delay = 0,
    viewportMargin = '-40px',
    onComplete,
  } = options;

  const [displayText, setDisplayText] = useState<string>(targetText);
  const [isScrambling, setIsScrambling] = useState<boolean>(false);
  const [isComplete, setIsComplete] = useState<boolean>(false);

  const containerRef = useRef<HTMLElement | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const hasTriggeredRef = useRef<boolean>(false);

  const startScramble = useCallback(() => {
    if (!targetText) {
      setDisplayText('');
      setIsComplete(true);
      return;
    }

    // Cancel any existing animation frame or timeout
    if (animFrameRef.current !== null) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    const runAnimation = () => {
      setIsScrambling(true);
      setIsComplete(false);

      const length = targetText.length;
      let startTime: number | null = null;
      let lastGlyphUpdate = 0;

      // Scrambled array initialized
      let currentOutput = targetText.split('').map((char) => {
        if (char === ' ') return ' ';
        return characterSet[Math.floor(Math.random() * characterSet.length)];
      });
      setDisplayText(currentOutput.join(''));

      const frame = (currentTime: number) => {
        if (startTime === null) startTime = currentTime;
        const elapsed = currentTime - startTime;
        const rawProgress = Math.min(elapsed / duration, 1);

        // Ease-out cubic curve for natural reveal rhythm
        const progress = 1 - Math.pow(1 - rawProgress, 3);
        const resolvedLength = Math.floor(progress * length);

        // Update random glyphs periodically based on speed
        if (currentTime - lastGlyphUpdate >= speed || rawProgress >= 1) {
          lastGlyphUpdate = currentTime;

          const nextChars: string[] = [];
          for (let i = 0; i < length; i++) {
            const originalChar = targetText[i];
            if (originalChar === ' ') {
              nextChars.push(' ');
            } else if (i < resolvedLength) {
              // Resolved true character
              nextChars.push(originalChar);
            } else if (i === resolvedLength && rawProgress < 1) {
              // Leading character highlight / glyph
              nextChars.push(characterSet[Math.floor(Math.random() * characterSet.length)]);
            } else {
              // Trailing scrambled glyph
              nextChars.push(characterSet[Math.floor(Math.random() * characterSet.length)]);
            }
          }

          setDisplayText(nextChars.join(''));
        }

        if (rawProgress < 1) {
          animFrameRef.current = requestAnimationFrame(frame);
        } else {
          // Finished: ensure exact text is restored
          setDisplayText(targetText);
          setIsScrambling(false);
          setIsComplete(true);
          animFrameRef.current = null;
          if (onComplete) {
            onComplete();
          }
        }
      };

      animFrameRef.current = requestAnimationFrame(frame);
    };

    if (delay > 0) {
      timeoutRef.current = setTimeout(runAnimation, delay);
    } else {
      runAnimation();
    }
  }, [targetText, duration, speed, characterSet, delay, onComplete]);

  // Viewport IntersectionObserver trigger
  useEffect(() => {
    if (!triggerInView) {
      if (autoStart) {
        startScramble();
      }
      return;
    }

    const node = containerRef.current;
    if (!node) {
      // Fallback to autoStart if no ref is attached
      if (autoStart) startScramble();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasTriggeredRef.current) {
          hasTriggeredRef.current = true;
          startScramble();
          observer.disconnect();
        }
      },
      {
        rootMargin: viewportMargin,
        threshold: 0.1,
      }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [triggerInView, autoStart, viewportMargin, startScramble]);

  // Handle hover trigger if enabled
  useEffect(() => {
    if (!triggerOnHover) return;
    const node = containerRef.current;
    if (!node) return;

    const handleMouseEnter = () => {
      startScramble();
    };

    node.addEventListener('mouseenter', handleMouseEnter);
    return () => {
      node.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [triggerOnHover, startScramble]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (animFrameRef.current !== null) {
        cancelAnimationFrame(animFrameRef.current);
      }
      if (timeoutRef.current !== null) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return {
    displayText,
    isScrambling,
    isComplete,
    startScramble,
    containerRef,
  };
}

export default useTextScramble;
