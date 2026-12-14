import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface LiquidFilterSvgProps {
  displacementRef: React.RefObject<SVGFEDisplacementMapElement | null>;
  turbulenceRef: React.RefObject<SVGFETurbulenceElement | null>;
  veilRef: React.RefObject<HTMLDivElement | null>;
}

export function LiquidFilterSvg({
  displacementRef,
  turbulenceRef,
  veilRef,
}: LiquidFilterSvgProps) {
  return (
    <>
      <svg
        aria-hidden="true"
        className="fixed w-0 h-0 pointer-events-none overflow-hidden"
      >
        <defs>
          <filter id="liquid-distortion-filter" x="-12%" y="-12%" width="124%" height="124%">
            <feTurbulence
              ref={turbulenceRef}
              type="fractalNoise"
              baseFrequency="0.012 0.035"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              ref={displacementRef}
              in="SourceGraphic"
              in2="noise"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Subtle refractive cobalt wave veil during liquid distortion transitions */}
      <div
        ref={veilRef}
        aria-hidden="true"
        className="fixed inset-0 z-[70] pointer-events-none opacity-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(172, 199, 255, 0.18), rgba(46, 70, 115, 0.14) 45%, rgba(16, 19, 26, 0.35) 100%)',
          backdropFilter: 'blur(2px)',
        }}
      />
    </>
  );
}

export function useLiquidPageTransition() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const displacementRef = useRef<SVGFEDisplacementMapElement | null>(null);
  const turbulenceRef = useRef<SVGFETurbulenceElement | null>(null);
  const veilRef = useRef<HTMLDivElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const seedRef = useRef(7);

  const triggerLiquidTransition = () => {
    if (typeof window === 'undefined') return;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const container = containerRef.current;
    const disp = displacementRef.current;
    const turb = turbulenceRef.current;
    const veil = veilRef.current;

    if (motionQuery.matches || !container || !disp || !turb) return;

    timelineRef.current?.kill();
    seedRef.current = (seedRef.current % 42) + 3;
    turb.setAttribute('seed', String(seedRef.current));

    const state = { scale: 0, freqX: 0.01, freqY: 0.03 };
    container.style.filter = 'url(#liquid-distortion-filter)';

    const tl = gsap.timeline({
      onComplete: () => {
        if (containerRef.current) {
          containerRef.current.style.filter = 'none';
          gsap.set(containerRef.current, { clearProps: 'transform,opacity' });
        }
        disp.setAttribute('scale', '0');
        if (veil) {
          gsap.set(veil, { opacity: 0 });
        }
      },
    });

    tl.to(
      state,
      {
        scale: 52,
        freqX: 0.025,
        freqY: 0.062,
        duration: 0.24,
        ease: 'power2.out',
        onUpdate: () => {
          disp.setAttribute('scale', state.scale.toFixed(2));
          turb.setAttribute(
            'baseFrequency',
            `${state.freqX.toFixed(4)} ${state.freqY.toFixed(4)}`,
          );
        },
      },
      0,
    )
      .fromTo(
        container,
        { scale: 1, opacity: 1 },
        { scale: 0.992, opacity: 0.92, duration: 0.22, ease: 'power2.out' },
        0,
      )
      .to(
        state,
        {
          scale: 0,
          freqX: 0.01,
          freqY: 0.03,
          duration: 0.46,
          ease: 'power3.out',
          onUpdate: () => {
            disp.setAttribute('scale', state.scale.toFixed(2));
            turb.setAttribute(
              'baseFrequency',
              `${state.freqX.toFixed(4)} ${state.freqY.toFixed(4)}`,
            );
          },
        },
        0.24,
      )
      .to(
        container,
        { scale: 1, opacity: 1, duration: 0.44, ease: 'power3.out' },
        0.24,
      );

    if (veil) {
      tl.fromTo(
        veil,
        { opacity: 0 },
        { opacity: 0.85, duration: 0.2, ease: 'power2.out' },
        0,
      ).to(
        veil,
        { opacity: 0, duration: 0.45, ease: 'power3.out' },
        0.2,
      );
    }

    timelineRef.current = tl;
  };

  useEffect(() => {
    return () => {
      timelineRef.current?.kill();
    };
  }, []);

  return {
    containerRef,
    displacementRef,
    turbulenceRef,
    veilRef,
    triggerLiquidTransition,
  };
}
