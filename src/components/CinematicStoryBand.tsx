import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { TranslationContent } from '../i18n/translations';
import { MorphingText } from './MorphingText';
import { ScrollRevealHeading } from './ScrollRevealHeading';

gsap.registerPlugin(ScrollTrigger);

interface CinematicStoryBandProps {
  t: TranslationContent['story'];
}

export function CinematicStoryBand({ t }: CinematicStoryBandProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeChapter, setActiveChapter] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 55%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.3,
  });

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof window === 'undefined') return;

    const ctx = gsap.context(() => {
      const cards = section.querySelectorAll<HTMLElement>('[data-story-chapter]');
      cards.forEach((card, index) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top 58%',
          end: 'bottom 42%',
          onEnter: () => setActiveChapter(index),
          onEnterBack: () => setActiveChapter(index),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [t.chapters]);

  const currentChapter = t.chapters[activeChapter] ?? t.chapters[0];
  const chapterTitles = t.chapters.map((c) => c.title);

  return (
    <section ref={sectionRef} className="max-w-7xl mx-auto px-4 md:px-12 py-10 sm:py-14 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Sticky Scroll-Driven Cinematic Stage */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col gap-5 min-w-0">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-mono-sm text-dark-primary">{t.kicker}</span>
            <ScrollRevealHeading
              as="h2"
              text={t.title}
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface text-balance"
            />
            <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
              {t.subtitle}
            </p>
          </div>

          {/* Morphing Typography Stage + Scrubbed Progress Bar */}
          <div className="rounded-lg bg-dark-surface-container-low/40 border border-dark-outline-variant/30 p-4 sm:p-6 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-mono-sm text-dark-primary">
                {currentChapter.label}
              </span>
              <span className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums">
                {currentChapter.number} / 0{t.chapters.length}
              </span>
            </div>

            <div className="min-h-[2.75rem] flex items-center">
              <MorphingText
                phrases={chapterTitles}
                activeIndex={activeChapter}
                className="font-headline text-headline-sm md:text-headline-md text-dark-on-surface"
              />
            </div>

            <div className="h-1 w-full rounded-full bg-dark-surface-container-high overflow-hidden">
              <motion.div
                style={{ scaleX: smoothProgress }}
                className="w-full h-full bg-dark-primary origin-left"
              />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentChapter.codeLine}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="rounded bg-dark-surface-container-lowest/65 border border-dark-outline-variant/30 px-3.5 py-2.5 font-mono text-mono-sm text-dark-primary overflow-x-auto whitespace-nowrap"
              >
                {currentChapter.codeLine}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Sequential Narrative Beats */}
        <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-5 lg:gap-8 min-w-0">
          {t.chapters.map((chapter, idx) => {
            const isActive = activeChapter === idx;
            return (
              <motion.article
                key={chapter.number}
                data-story-chapter
                onClick={() => setActiveChapter(idx)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -3, transition: { duration: 0.16 } }}
                className={`cursor-pointer rounded-lg p-5 sm:p-6 md:p-8 border transition-all duration-300 ${
                  isActive
                    ? 'bg-dark-surface-container-low/70 border-dark-primary/45'
                    : 'bg-dark-surface-container-low/25 border-dark-outline-variant/25 opacity-75 hover:opacity-100 hover:bg-dark-surface-container-low/45 hover:border-dark-outline-variant/50'
                }`}
              >
                <div className="flex items-center justify-between gap-4 mb-3">
                  <span className="font-mono text-mono-sm text-dark-primary">{chapter.label}</span>
                  <span className="font-mono text-mono-md text-dark-on-surface-variant tabular-nums">
                    {chapter.number}
                  </span>
                </div>
                <h3 className="font-headline text-headline-sm md:text-headline-md text-dark-on-surface mb-2">
                  {chapter.title}
                </h3>
                <p className="font-body text-body-md text-dark-on-surface-variant text-pretty mb-4">
                  {chapter.description}
                </p>
                <span className="font-mono text-mono-sm text-dark-on-surface">
                  {chapter.detail}
                </span>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
