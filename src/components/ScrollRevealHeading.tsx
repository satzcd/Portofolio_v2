import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealHeadingProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  id?: string;
  className?: string;
  immediate?: boolean;
}

export function ScrollRevealHeading({
  text,
  as: Tag = 'h2',
  id,
  className = '',
  immediate = false,
}: ScrollRevealHeadingProps) {
  const containerRef = useRef<HTMLHeadingElement | null>(null);
  const words = text.split(' ');

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const wrapperEls = el.querySelectorAll<HTMLElement>('[data-word-mask-wrap]');
    const wordEls = el.querySelectorAll<HTMLElement>('[data-word-mask]');

    if (motionQuery.matches || wordEls.length === 0) {
      gsap.set(wrapperEls, { overflow: 'visible' });
      gsap.set(wordEls, { opacity: 1, yPercent: 0, clipPath: 'inset(0% 0% 0% 0%)' });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(wrapperEls, { overflow: 'hidden' });
      gsap.fromTo(
        wordEls,
        {
          opacity: 0,
          yPercent: 105,
          clipPath: 'inset(0% 0% 100% 0%)',
        },
        {
          opacity: 1,
          yPercent: 0,
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.65,
          stagger: 0.055,
          ease: 'power3.out',
          clearProps: 'transform,clipPath',
          onComplete: () => {
            gsap.set(wrapperEls, { overflow: 'visible' });
          },
          ...(immediate
            ? {}
            : {
                scrollTrigger: {
                  trigger: el,
                  start: 'top 90%',
                  once: true,
                },
              }),
        },
      );
    }, containerRef);

    return () => ctx.revert();
  }, [text, immediate]);

  return (
    <Tag id={id} ref={containerRef} className={className} aria-label={text}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          data-word-mask-wrap
          className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0 py-[0.08em] -my-[0.08em] px-[0.03em] -mx-[0.03em]"
          aria-hidden="true"
        >
          <span data-word-mask className="inline-block will-change-transform heading-gradient">
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}
