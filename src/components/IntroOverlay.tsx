import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { TranslationContent } from '../i18n/translations';

interface IntroOverlayProps {
  visible: boolean;
  onFinish: () => void;
  t: TranslationContent['intro'];
}

const LETTERS = ['S', 'A', 'T', 'Z'];

export function IntroOverlay({ visible, onFinish, t }: IntroOverlayProps) {
  useEffect(() => {
    if (!visible || typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) {
      onFinish();
      return;
    }

    const timer = window.setTimeout(() => {
      onFinish();
    }, 1850);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
        onFinish();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [visible, onFinish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="SATZ portfolio intro animation"
          initial={{ opacity: 1, y: 0 }}
          exit={{
            opacity: 0,
            y: -20,
            transition: { duration: 0.45, ease: [0.2, 0, 0, 1] },
          }}
          className="fixed inset-0 z-[100] bg-dark-surface-container-lowest flex flex-col items-center justify-center px-6 select-none overflow-hidden"
        >
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="absolute w-80 h-80 sm:w-[28rem] sm:h-[28rem] rounded-full bg-dark-primary-container/15 blur-3xl pointer-events-none"
          />

          <button
            type="button"
            onClick={onFinish}
            className="absolute top-6 right-6 px-3.5 py-2 rounded bg-dark-surface-container border border-dark-outline-variant font-mono text-mono-sm text-dark-on-surface-variant transition-colors duration-state-change hover:border-dark-primary hover:text-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
          >
            {t.skip}
          </button>

          <div className="relative z-10 flex flex-col items-center gap-5">
            <div className="flex items-center justify-center pl-[0.22em] overflow-hidden" aria-label="SATZ">
              {LETTERS.map((letter, idx) => (
                <motion.span
                  key={letter}
                  initial={{
                    opacity: 0,
                    y: '100%',
                    clipPath: 'inset(0% 0% 100% 0%)',
                  }}
                  animate={{
                    opacity: 1,
                    y: '0%',
                    clipPath: 'inset(0% 0% 0% 0%)',
                  }}
                  transition={{
                    duration: 0.6,
                    delay: 0.1 + idx * 0.11,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`inline-block font-headline text-6xl sm:text-7xl md:text-8xl tracking-[0.22em] ${
                    idx === LETTERS.length - 1 ? 'text-mask-sweep' : 'heading-gradient'
                  }`}
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            <div className="w-44 sm:w-52 h-0.5 bg-dark-outline-variant/40 rounded-full overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.35, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full bg-dark-primary origin-left"
              />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="font-mono text-mono-sm text-dark-on-surface-variant tracking-widest"
            >
              {t.subtitle}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
