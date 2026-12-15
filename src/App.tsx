/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { CaseStudies } from './components/CaseStudies';
import { CinematicStoryBand } from './components/CinematicStoryBand';
import { ContactSection } from './components/ContactSection';
import { CredentialsSection } from './components/CredentialsSection';
import { CvModal } from './components/CvModal';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { HighlightsStrip } from './components/HighlightsStrip';
import { IntroOverlay } from './components/IntroOverlay';
import { LiquidFilterSvg, useLiquidPageTransition } from './components/LiquidTransition';
import { MagneticCursor } from './components/MagneticCursor';
import { Navbar } from './components/Navbar';
import { ParticleUniverse } from './components/ParticleUniverse';
import { SkillsAndCapabilities } from './components/SkillsAndCapabilities';
import { StarRatingSection } from './components/StarRatingSection';
import { Language, TRANSLATIONS } from './i18n/translations';
import { EMPTY_RATING_SUMMARY, RatingSummaryData, fetchRatingSummary } from './firebase';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [ratingSummary, setRatingSummary] = useState<RatingSummaryData>(EMPTY_RATING_SUMMARY);
  const [ratingLoading, setRatingLoading] = useState(true);
  const [ratingQuotaExceeded, setRatingQuotaExceeded] = useState(false);
  const [ratingFatalError, setRatingFatalError] = useState<Error | null>(null);

  if (ratingFatalError) {
    throw ratingFatalError;
  }
  const [lang, setLang] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'en';
    const saved = window.localStorage.getItem('portfolio-lang');
    return saved === 'id' ? 'id' : 'en';
  });

  const lenisRef = useRef<Lenis | null>(null);
  const { containerRef, displacementRef, turbulenceRef, veilRef, triggerLiquidTransition } =
    useLiquidPageTransition();

  const handleFinishIntro = useCallback(() => {
    setShowIntro(false);
    triggerLiquidTransition();
  }, [triggerLiquidTransition]);

  const handleChangeLang = useCallback(
    (nextLang: Language) => {
      if (nextLang === lang) return;
      triggerLiquidTransition();
      setLang(nextLang);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('portfolio-lang', nextLang);
        document.documentElement.lang = nextLang;
      }
    },
    [lang, triggerLiquidTransition],
  );

  // Initialize Lenis smooth scroll synced with GSAP + ScrollTrigger
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    if (document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Refresh ScrollTrigger measurements when language changes
  useEffect(() => {
    document.documentElement.lang = lang;
    ScrollTrigger.refresh();
  }, [lang]);

  // Load shared aggregate star rating summary once on mount
  useEffect(() => {
    let active = true;
    fetchRatingSummary()
      .then((data) => {
        if (!active) return;
        setRatingSummary(data);
        setRatingLoading(false);
      })
      .catch((error: unknown) => {
        if (!active) return;
        setRatingLoading(false);
        const msg = error instanceof Error ? error.message : String(error);
        if (msg.includes('Quota exceeded')) {
          setRatingQuotaExceeded(true);
          return;
        }
        setRatingFatalError(error instanceof Error ? error : new Error(msg));
      });

    return () => {
      active = false;
    };
  }, []);

  // Pause Lenis scroll while modal or intro overlay is active
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (cvModalOpen || showIntro) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [cvModalOpen, showIntro]);

  const handleScrollTo = useCallback(
    (target: string) => {
      triggerLiquidTransition();
      if (target === '#top') {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(0);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }
      const el = document.querySelector<HTMLElement>(target);
      if (!el) return;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(el, { offset: -76 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [triggerLiquidTransition],
  );

  const t = TRANSLATIONS[lang];

  return (
    <div className="relative min-h-screen flex flex-col bg-dark-surface text-dark-on-surface font-body overflow-x-clip">
      <ParticleUniverse />
      <MagneticCursor />
      <LiquidFilterSvg
        displacementRef={displacementRef}
        turbulenceRef={turbulenceRef}
        veilRef={veilRef}
      />
      <IntroOverlay visible={showIntro} onFinish={handleFinishIntro} t={t.intro} />
      <Navbar
        t={t.nav}
        lang={lang}
        languageLabel={t.hero.languageLabel}
        onChangeLang={handleChangeLang}
        onScrollTo={handleScrollTo}
      />

      <div ref={containerRef} className="relative z-10 flex-1 flex flex-col">
        <main id="top" className="flex-1">
          <Hero
            onOpenCv={() => setCvModalOpen(true)}
            onScrollTo={handleScrollTo}
            t={t.hero}
            ratingStrings={t.rating}
            ratingSummary={ratingSummary}
            ratingLoading={ratingLoading}
            introVisible={showIntro}
          />
          <HighlightsStrip items={t.highlights} />
          <CinematicStoryBand t={t.story} />
          <CaseStudies t={t.caseStudies} />
          <SkillsAndCapabilities t={t.skills} />
          <CredentialsSection t={t.credentials} />
          <StarRatingSection
            t={t.rating}
            summary={ratingSummary}
            loadingSummary={ratingLoading}
            quotaExceeded={ratingQuotaExceeded}
            onSummaryChange={setRatingSummary}
          />
          <ContactSection t={t.contact} />
        </main>

        <Footer t={t.footer} />
      </div>

      <CvModal isOpen={cvModalOpen} onClose={() => setCvModalOpen(false)} t={t.cvModal} />
    </div>
  );
}
