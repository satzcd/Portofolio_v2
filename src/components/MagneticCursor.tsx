import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function MagneticCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncEnabled = () => {
      setEnabled(finePointer.matches && !motionQuery.matches);
    };
    syncEnabled();

    finePointer.addEventListener('change', syncEnabled);
    motionQuery.addEventListener('change', syncEnabled);
    return () => {
      finePointer.removeEventListener('change', syncEnabled);
      motionQuery.removeEventListener('change', syncEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let ringScale = 1;
    let targetRingScale = 1;
    let cursorVisible = false;
    let activeMagnet: HTMLElement | null = null;
    let activeGravityTarget: HTMLElement | null = null;

    const resetGravityTarget = (el: HTMLElement | null) => {
      if (!el) return;
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.45,
        ease: 'elastic.out(1, 0.55)',
        overwrite: 'auto',
      });
    };

    const onPointerMove = (event: PointerEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      cursorVisible = true;

      const target = event.target as HTMLElement | null;
      const inputEl = target?.closest('input, textarea, select');
      const magneticEl = target?.closest<HTMLElement>(
        '[data-magnetic], a, button, [role="button"], [role="radio"]',
      );
      const gravityEl = target?.closest<HTMLElement>('[data-gravity]');

      if (activeGravityTarget && activeGravityTarget !== gravityEl) {
        resetGravityTarget(activeGravityTarget);
      }
      activeGravityTarget = gravityEl ?? null;

      if (gravityEl) {
        const rect = gravityEl.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const strength = gravityEl.dataset.gravityStrength
          ? Number(gravityEl.dataset.gravityStrength)
          : 0.22;
        const pullX = Math.max(-14, Math.min(14, (mouseX - centerX) * strength));
        const pullY = Math.max(-10, Math.min(10, (mouseY - centerY) * strength));

        gsap.to(gravityEl, {
          x: pullX,
          y: pullY,
          duration: 0.28,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      }

      if (inputEl) {
        activeMagnet = null;
        targetRingScale = 0.55;
      } else if (magneticEl) {
        activeMagnet = magneticEl;
        targetRingScale = 1.65;
      } else {
        activeMagnet = null;
        targetRingScale = 1;
      }
    };

    const onPointerDown = () => {
      targetRingScale = activeMagnet ? 1.35 : 0.78;
    };

    const onPointerUp = () => {
      targetRingScale = activeMagnet ? 1.65 : 1;
    };

    const onPointerLeave = () => {
      cursorVisible = false;
      resetGravityTarget(activeGravityTarget);
      activeGravityTarget = null;
      activeMagnet = null;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);

    let rafId = 0;
    const tick = () => {
      let targetX = mouseX;
      let targetY = mouseY;

      if (activeMagnet) {
        const rect = activeMagnet.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        // Blend ring gently toward the interactive control center for magnetic snap feel
        targetX = mouseX * 0.55 + cx * 0.45;
        targetY = mouseY * 0.55 + cy * 0.45;
      }

      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;
      ringScale += (targetRingScale - ringScale) * 0.2;

      dot.style.opacity = cursorVisible ? '1' : '0';
      ring.style.opacity = cursorVisible ? '1' : '0';

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${ringScale.toFixed(3)})`;
      ring.style.borderColor = activeMagnet
        ? 'rgba(172, 199, 255, 0.85)'
        : 'rgba(172, 199, 255, 0.42)';
      ring.style.backgroundColor = activeMagnet
        ? 'rgba(172, 199, 255, 0.12)'
        : 'rgba(172, 199, 255, 0.02)';

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('pointerleave', onPointerLeave);
      resetGravityTarget(activeGravityTarget);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="fixed inset-0 z-[90] pointer-events-none overflow-hidden">
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-9 h-9 rounded-full border border-dark-primary/45 backdrop-blur-[1px] transition-opacity duration-200 will-change-transform"
        style={{ opacity: 0 }}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-dark-primary shadow-[0_0_12px_rgba(172,199,255,0.8)] transition-opacity duration-150 will-change-transform"
        style={{ opacity: 0 }}
      />
    </div>
  );
}
