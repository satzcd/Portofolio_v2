import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseRadius: number;
  depth: number;
  color: string;
  alpha: number;
  phase: number;
}

interface GravityPulse {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

const PARTICLE_COLORS = [
  '172, 199, 255', // dark-primary (#ACC7FF)
  '73, 143, 255',  // dark-primary-container (#498FFF)
  '255, 182, 139', // dark-tertiary (#FFB68B)
  '224, 226, 236', // dark-on-surface (#E0E2EC)
];

export function ParticleUniverse() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === 'undefined') return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const createParticles = (): Particle[] => {
      const count = width < 768 ? 46 : 112;
      const list: Particle[] = [];
      for (let i = 0; i < count; i += 1) {
        const depth = 0.28 + Math.random() * 0.72;
        list.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.24 * depth,
          vy: (Math.random() - 0.5) * 0.24 * depth,
          baseRadius: 0.7 + depth * 1.45,
          depth,
          color: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
          alpha: 0.22 + depth * 0.45,
          phase: Math.random() * Math.PI * 2,
        });
      }
      return list;
    };

    let particles = createParticles();
    const pulses: GravityPulse[] = [];

    const pointer = {
      x: width / 2,
      y: height / 2,
      active: false,
    };

    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles();
    };

    resize();

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onPointerDown = (event: PointerEvent) => {
      if (reducedMotion) return;
      pulses.push({
        x: event.clientX,
        y: event.clientY,
        radius: 8,
        maxRadius: Math.min(width, height) * 0.42,
        alpha: 0.48,
      });
    };

    const onScroll = () => {
      const current = window.scrollY;
      scrollVelocity = Math.max(-24, Math.min(24, current - lastScrollY));
      lastScrollY = current;
    };

    const onMotionChange = () => {
      reducedMotion = motionQuery.matches;
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    motionQuery.addEventListener('change', onMotionChange);

    let rafId = 0;
    let frameTime = 0;

    const renderFrame = () => {
      frameTime += 0.016;
      ctx.clearRect(0, 0, width, height);

      const gravityRadius = width < 768 ? 140 : 210;
      const linkDistance = width < 768 ? 88 : 118;

      if (!reducedMotion) {
        scrollVelocity *= 0.9;

        // Update pulses
        for (let i = pulses.length - 1; i >= 0; i -= 1) {
          const pulse = pulses[i];
          pulse.radius += 7.5;
          pulse.alpha *= 0.945;

          ctx.beginPath();
          ctx.arc(pulse.x, pulse.y, pulse.radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(172, 199, 255, ${pulse.alpha.toFixed(3)})`;
          ctx.lineWidth = 1.25;
          ctx.stroke();

          if (pulse.radius >= pulse.maxRadius || pulse.alpha < 0.015) {
            pulses.splice(i, 1);
          }
        }
      }

      // Draw subtle cursor gravity well aura
      if (pointer.active && !reducedMotion) {
        const aura = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          gravityRadius,
        );
        aura.addColorStop(0, 'rgba(172, 199, 255, 0.09)');
        aura.addColorStop(0.5, 'rgba(73, 143, 255, 0.035)');
        aura.addColorStop(1, 'rgba(16, 19, 26, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, gravityRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Update and render particles
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy - scrollVelocity * p.depth * 0.14;

          // Interactive cursor gravity attraction + subtle orbital swirl
          if (pointer.active) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 9 && distSq < gravityRadius * gravityRadius) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / gravityRadius) * 0.065 * p.depth;
              // Radial pull + slight tangential drift
              p.vx += (dx / dist) * force - (dy / dist) * force * 0.35;
              p.vy += (dy / dist) * force + (dx / dist) * force * 0.35;
            }
          }

          // Click shockwave impulse
          for (let k = 0; k < pulses.length; k += 1) {
            const pulse = pulses[k];
            const dx = p.x - pulse.x;
            const dy = p.y - pulse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (Math.abs(dist - pulse.radius) < 28 && dist > 1) {
              const push = 0.55 * p.depth;
              p.vx += (dx / dist) * push;
              p.vy += (dy / dist) * push;
            }
          }

          // Gentle velocity damping & ambient minimum drift
          p.vx *= 0.985;
          p.vy *= 0.985;
          const speedSq = p.vx * p.vx + p.vy * p.vy;
          if (speedSq < 0.008) {
            p.vx += Math.cos(frameTime * 0.7 + p.phase) * 0.004 * p.depth;
            p.vy += Math.sin(frameTime * 0.6 + p.phase) * 0.004 * p.depth;
          }

          // Wrap edges smoothly
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
          if (p.y < -12) p.y = height + 12;
          if (p.y > height + 12) p.y = -12;
        }

        const twinkle = reducedMotion ? 1 : 0.75 + 0.25 * Math.sin(frameTime * 1.8 + p.phase);
        const radius = p.baseRadius * twinkle;

        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${(p.alpha * twinkle).toFixed(3)})`;
        ctx.fill();

        // Draw constellation tethers near cursor or between close bright particles
        if (!reducedMotion) {
          if (pointer.active) {
            const pdx = pointer.x - p.x;
            const pdy = pointer.y - p.y;
            const pDist = Math.sqrt(pdx * pdx + pdy * pdy);
            if (pDist < gravityRadius * 0.78) {
              const lineAlpha = (1 - pDist / (gravityRadius * 0.78)) * 0.22;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(pointer.x, pointer.y);
              ctx.strokeStyle = `rgba(172, 199, 255, ${lineAlpha.toFixed(3)})`;
              ctx.lineWidth = 0.7;
              ctx.stroke();
            }
          }

          for (let j = i + 1; j < particles.length; j += 1) {
            const q = particles[j];
            const dx = p.x - q.x;
            const dy = p.y - q.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < linkDistance * linkDistance) {
              const dist = Math.sqrt(distSq);
              const lineAlpha = (1 - dist / linkDistance) * 0.13 * Math.min(p.depth, q.depth);
              if (lineAlpha > 0.015) {
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(q.x, q.y);
                ctx.strokeStyle = `rgba(172, 199, 255, ${lineAlpha.toFixed(3)})`;
                ctx.lineWidth = 0.65;
                ctx.stroke();
              }
            }
          }
        }
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('scroll', onScroll);
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
