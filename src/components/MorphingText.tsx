import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

interface MorphingTextProps {
  phrases: string[];
  intervalMs?: number;
  activeIndex?: number;
  className?: string;
}

export function MorphingText({
  phrases,
  intervalMs = 3000,
  activeIndex,
  className = '',
}: MorphingTextProps) {
  const [internalIndex, setInternalIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(motionQuery.matches);
    sync();
    motionQuery.addEventListener('change', sync);
    return () => motionQuery.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (typeof activeIndex === 'number' || phrases.length <= 1 || reducedMotion) return;
    const timer = window.setInterval(() => {
      setInternalIndex((prev) => (prev + 1) % phrases.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [activeIndex, phrases.length, intervalMs, reducedMotion]);

  const currentIndex =
    typeof activeIndex === 'number'
      ? Math.max(0, Math.min(phrases.length - 1, activeIndex))
      : internalIndex % phrases.length;

  const currentPhrase = phrases[currentIndex] ?? '';

  if (reducedMotion) {
    return <span className={className}>{currentPhrase}</span>;
  }

  return (
    <span className={`relative inline-grid items-center ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={`${currentIndex}-${currentPhrase}`}
          initial={{
            opacity: 0,
            filter: 'blur(8px)',
            scale: 0.96,
            y: 10,
            letterSpacing: '0.06em',
          }}
          animate={{
            opacity: 1,
            filter: 'blur(0px)',
            scale: 1,
            y: 0,
            letterSpacing: '0em',
          }}
          exit={{
            opacity: 0,
            filter: 'blur(8px)',
            scale: 1.04,
            y: -10,
            letterSpacing: '0.06em',
          }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="col-start-1 row-start-1 inline-block will-change-transform"
        >
          {currentPhrase}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
