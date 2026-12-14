import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Download, Pause, Play } from 'lucide-react';
import { PORTRAIT_IMAGE_URL } from '../data/portfolio';

interface HeroProps {
  onOpenCv: () => void;
}

export function Hero({ onOpenCv }: HeroProps) {
  const [imgError, setImgError] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPlayback = () => {
      if (motionQuery.matches) {
        videoEl.pause();
        setIsPlaying(false);
      } else {
        void videoEl
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {
            setIsPlaying(false);
          });
      }
    };

    syncPlayback();
    motionQuery.addEventListener('change', syncPlayback);
    return () => motionQuery.removeEventListener('change', syncPlayback);
  }, []);

  const toggleVideoPlayback = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    if (videoEl.paused) {
      void videoEl
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      videoEl.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section className="relative overflow-hidden border-b border-dark-outline-variant bg-dark-surface-container-lowest">
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/videos/banner-video-poster.jpg"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-80 pointer-events-none"
      >
        <source src="/videos/banner-video.mp4" type="video/mp4" />
      </video>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-dark-surface/85 via-dark-surface/55 to-dark-surface/35 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-dark-surface to-transparent pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-12 pt-12 pb-16 md:pt-20 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <span
              role="status"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-dark-secondary-container text-dark-on-secondary-container"
            >
              <span className="font-mono text-mono-sm">
                Backend Developer · Web Developer · API Integration
              </span>
            </span>
          </div>

          <h1 className="font-headline text-display-xl-mobile md:text-display-xl text-dark-on-surface text-balance">
            Building Scalable Applications and Meaningful Digital Experiences.
          </h1>

          <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
            I am Satria Armanda Lubis, a software engineer focused on Laravel backends,
            contract-driven REST APIs, relational database architecture, and containerized
            microservices. I design systems that stay predictable under load and clear for the
            teams who maintain them.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#work"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-dark-primary text-dark-on-primary font-body text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-dark-primary-container hover:text-dark-on-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary active:scale-95"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenCv}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant font-body text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-dark-surface-container-high hover:border-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary active:scale-95"
            >
              <Download className="w-4 h-4 text-dark-primary" aria-hidden="true" />
              <span>Download CV</span>
            </button>
          </div>
        </div>

        {/* Portrait & Identity Frame */}
        <div className="lg:col-span-4">
          <div className="rounded-lg bg-dark-surface-container-low border border-dark-outline-variant p-4 flex flex-col gap-4">
            <div className="relative overflow-hidden rounded-md bg-dark-surface-container-lowest border border-dark-outline-variant aspect-[3/4]">
              {!imgError ? (
                <img
                  src={PORTRAIT_IMAGE_URL}
                  alt="Portrait of Satria Armanda Lubis, Backend and Web Developer"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 bg-gradient-to-br from-dark-surface-container via-dark-surface-container-low to-dark-surface-container-lowest text-center">
                  <span className="inline-flex items-center justify-center w-20 h-20 rounded-lg bg-dark-surface-container-high border border-dark-outline-variant font-headline text-headline-lg text-dark-primary">
                    SAL
                  </span>
                  <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                    Satria Armanda Lubis
                  </span>
                </div>
              )}
            </div>
            <div className="flex flex-col gap-1 px-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-body text-title-md text-dark-on-surface">
                  Satria Armanda Lubis
                </span>
                <span
                  role="status"
                  aria-label="Open to engineering opportunities"
                  className="inline-block w-2.5 h-2.5 rounded-full bg-dark-primary"
                />
              </div>
              <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                D3 Information Systems · Politeknik Negeri Padang
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 flex justify-end">
        <button
          type="button"
          onClick={toggleVideoPlayback}
          aria-pressed={!isPlaying}
          aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded bg-dark-surface-container/80 backdrop-blur-sm border border-dark-outline-variant font-mono text-mono-sm text-dark-on-surface-variant whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:border-dark-primary hover:text-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
        >
          {isPlaying ? (
            <>
              <Pause className="w-3.5 h-3.5 text-dark-primary" aria-hidden="true" />
              <span>Pause Video</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 text-dark-primary" aria-hidden="true" />
              <span>Play Video</span>
            </>
          )}
        </button>
      </div>
      </div>
    </section>
  );
}
