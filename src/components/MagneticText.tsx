import { MouseEvent as ReactMouseEvent, useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

interface MagneticWordProps {
  word: string;
  canHover: boolean;
  strength?: number;
}

function MagneticWord({ word, canHover, strength = 0.28 }: MagneticWordProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  const handleMouseMove = (event: ReactMouseEvent<HTMLSpanElement>) => {
    if (!canHover || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = Math.max(-18, Math.min(18, (event.clientX - centerX) * strength));
    const deltaY = Math.max(-14, Math.min(14, (event.clientY - centerY) * strength));
    x.set(deltaX);
    y.set(deltaY);
  };

  const handleReset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      ref={ref}
      style={canHover ? { x: springX, y: springY } : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleReset}
      whileTap={{ scale: 0.96 }}
      className="inline-block will-change-transform cursor-default transition-colors duration-state-change hover:text-dark-primary"
    >
      {word}
    </motion.span>
  );
}

interface MagneticTextProps {
  text: string;
  className?: string;
  strength?: number;
}

export function MagneticText({ text, className = '', strength = 0.28 }: MagneticTextProps) {
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      setCanHover(hoverQuery.matches && !motionQuery.matches);
    };

    update();
    hoverQuery.addEventListener('change', update);
    motionQuery.addEventListener('change', update);
    return () => {
      hoverQuery.removeEventListener('change', update);
      motionQuery.removeEventListener('change', update);
    };
  }, []);

  const words = text.split(' ');

  return (
    <span className={`inline ${className}`}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block mr-[0.26em] last:mr-0">
          <MagneticWord word={word} canHover={canHover} strength={strength} />
        </span>
      ))}
    </span>
  );
}
