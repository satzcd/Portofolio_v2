import { MouseEvent, MouseEvent as ReactMouseEvent, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { ArrowRight, Download, Star } from 'lucide-react';
import { RatingSummaryData } from '../firebase';
import { TranslationContent } from '../i18n/translations';
import { MorphingText } from './MorphingText';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onOpenCv: () => void;
  onScrollTo: (target: string) => void;
  t: TranslationContent['hero'];
  ratingStrings: TranslationContent['rating'];
  ratingSummary: RatingSummaryData;
  ratingLoading: boolean;
  introVisible: boolean;
}

function MagneticHeroWord({ word, canHover }: { word: string; canHover: boolean }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  const handleMouseMove = (event: ReactMouseEvent<HTMLSpanElement>) => {
    if (!canHover || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = Math.max(-18, Math.min(18, (event.clientX - cx) * 0.28));
    const dy = Math.max(-14, Math.min(14, (event.clientY - cy) * 0.28));
    x.set(dx);
    y.set(dy);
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
      className="inline-block will-change-transform cursor-default heading-gradient transition-all duration-state-change hover:brightness-125 hover:drop-shadow-[0_0_16px_rgba(172,199,255,0.45)]"
    >
      {word}
    </motion.span>
  );
}

export function Hero({
  onOpenCv,
  onScrollTo,
  t,
  ratingStrings,
  ratingSummary,
  ratingLoading,
  introVisible,
}: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateHover = () => setCanHover(hoverQuery.matches && !motionQuery.matches);
    updateHover();
    hoverQuery.addEventListener('change', updateHover);
    motionQuery.addEventListener('change', updateHover);
    return () => {
      hoverQuery.removeEventListener('change', updateHover);
      motionQuery.removeEventListener('change', updateHover);
    };
  }, []);

  // Video playback & ScrollTrigger parallax for background video banner
  useEffect(() => {
    const videoEl = videoRef.current;
    const sectionEl = sectionRef.current;
    if (!videoEl || !sectionEl || typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPlayback = () => {
      if (motionQuery.matches) {
        videoEl.pause();
      } else {
        void videoEl.play().catch(() => {
          // Autoplay may be blocked; poster frame remains visible.
        });
      }
    };

    syncPlayback();
    motionQuery.addEventListener('change', syncPlayback);

    const ctx = gsap.context(() => {
      if (motionQuery.matches) return;
      gsap.fromTo(
        videoEl,
        { yPercent: 0 },
        {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        },
      );
    }, sectionRef);

    return () => {
      motionQuery.removeEventListener('change', syncPlayback);
      ctx.revert();
    };
  }, []);

  // Text masking animation (clip-path wipe + slide-up) on Hero headline
  useEffect(() => {
    const el = headlineRef.current;
    if (!el || typeof window === 'undefined' || introVisible) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const wrapperEls = el.querySelectorAll<HTMLElement>('[data-hero-mask-wrap]');
    const wordEls = el.querySelectorAll<HTMLElement>('[data-hero-mask]');
    if (motionQuery.matches || wordEls.length === 0) {
      gsap.set(wrapperEls, { overflow: 'visible' });
      gsap.set(wordEls, { opacity: 1, yPercent: 0, clipPath: 'inset(0% 0% 0% 0%)' });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(wrapperEls, { overflow: 'hidden' });
      gsap.fromTo(
        wordEls,
        { opacity: 0, yPercent: 105, clipPath: 'inset(0% 0% 100% 0%)' },
        {
          opacity: 1,
          yPercent: 0,
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.65,
          stagger: 0.05,
          ease: 'power3.out',
          clearProps: 'transform,clipPath',
          onComplete: () => {
            gsap.set(wrapperEls, { overflow: 'visible' });
          },
        },
      );
    }, headlineRef);

    return () => ctx.revert();
  }, [t.headline, introVisible]);

  const handleViewProjects = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    onScrollTo('#work');
  };

  const handleViewRating = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    onScrollTo('#rating');
  };

  const headlineWords = t.headline.split(' ');
  const averageScore =
    ratingSummary.totalVotes > 0
      ? ratingSummary.totalStars / ratingSummary.totalVotes
      : 0;
  const starUnit =
    ratingSummary.totalStars === 1
      ? ratingStrings.totalStarsSingular
      : ratingStrings.totalStarsPlural;
  const voteUnit =
    ratingSummary.totalVotes === 1
      ? ratingStrings.totalVotesSingular
      : ratingStrings.totalVotesPlural;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 hero-video-mask pointer-events-none"
      >
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/videos/banner-video-poster.jpg"
          className="absolute inset-0 w-full h-[115%] -top-[5%] object-cover opacity-55 pointer-events-none will-change-transform"
        >
          <source src="/videos/banner-video.mp4" type="video/mp4" />
        </video>
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-dark-surface/75 via-dark-surface/45 to-transparent pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-dark-surface/15 via-dark-surface/35 via-65% to-transparent pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-12 pt-24 pb-12 sm:pt-28 sm:pb-16 md:pt-36 md:pb-24">
        <div className="max-w-4xl flex flex-col gap-5 sm:gap-6">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <span
              role="status"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-2xl sm:rounded-full bg-dark-secondary-container text-dark-on-secondary-container max-w-full"
            >
              <span className="font-mono text-mono-sm text-mask-sweep text-pretty">
                {t.roleBadge}
              </span>
            </span>
            <span className="font-mono text-mono-sm text-dark-primary">
              <MorphingText phrases={t.morphingRoles} intervalMs={2800} />
            </span>
          </div>

          <h1
            ref={headlineRef}
            aria-label={t.headline}
            className="font-headline text-display-xl-mobile md:text-display-xl text-dark-on-surface text-balance"
          >
            {headlineWords.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                data-hero-mask-wrap
                className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0 py-[0.08em] -my-[0.08em] px-[0.04em] -mx-[0.04em]"
                aria-hidden="true"
              >
                <span data-hero-mask className="inline-block will-change-transform">
                  <MagneticHeroWord word={word} canHover={canHover} />
                </span>
              </span>
            ))}
          </h1>

          <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
            {t.bio}
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
            <a
              href="#work"
              data-magnetic
              data-gravity
              onClick={handleViewProjects}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded bg-dark-primary text-dark-on-primary font-body text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-dark-primary-container hover:text-dark-on-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary active:scale-95"
            >
              <span>{t.viewProjects}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              data-magnetic
              data-gravity
              onClick={onOpenCv}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded bg-dark-surface-container/80 text-dark-on-surface border border-dark-outline-variant font-body text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-dark-surface-container-high hover:border-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary active:scale-95"
            >
              <Download className="w-4 h-4 text-dark-primary" aria-hidden="true" />
              <span>{t.downloadCv}</span>
            </button>
          </div>

          <div className="pt-1">
            <a
              href="#rating"
              data-magnetic
              data-gravity
              onClick={handleViewRating}
              className="inline-flex flex-wrap items-center gap-2.5 px-4 py-2 rounded-2xl sm:rounded-full bg-dark-surface-container-low/55 border border-dark-outline-variant/45 backdrop-blur-md transition-colors duration-state-change hover:border-dark-tertiary/60 hover:bg-dark-surface-container/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
            >
              <Star
                className="w-4 h-4 text-dark-tertiary fill-dark-tertiary shrink-0"
                aria-hidden="true"
              />
              {ratingLoading ? (
                <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                  {ratingStrings.loadingStats}
                </span>
              ) : (
                <span className="font-mono text-mono-sm text-dark-on-surface tabular-nums flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <strong className="font-medium text-dark-tertiary">
                    {ratingSummary.totalStars} {starUnit}
                  </strong>
                  <span className="text-dark-outline-variant" aria-hidden="true">
                    ·
                  </span>
                  <span>
                    {averageScore.toFixed(1)}/5 ({ratingSummary.totalVotes} {voteUnit})
                  </span>
                  <span className="text-dark-primary underline underline-offset-4">
                    {ratingStrings.heroRateAction}
                  </span>
                </span>
              )}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
