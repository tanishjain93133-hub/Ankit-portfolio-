import {useEffect, useRef} from 'react';
import gsap from 'gsap';

const TRAIL_COUNT = 5;

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const trailRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReducedMotion) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    const xToRing = gsap.quickTo(ring, 'x', {duration: 0.25, ease: 'power3.out'});
    const yToRing = gsap.quickTo(ring, 'y', {duration: 0.25, ease: 'power3.out'});
    const xToDot = gsap.quickTo(dot, 'x', {duration: 0.06, ease: 'power2.out'});
    const yToDot = gsap.quickTo(dot, 'y', {duration: 0.06, ease: 'power2.out'});

    const trailSetters = trailRefs.current.map((node, idx) => {
      if (!node) return null;
      const dur = 0.14 + idx * 0.065;
      return {
        el: node,
        x: gsap.quickTo(node, 'x', {duration: dur, ease: 'power2.out'}),
        y: gsap.quickTo(node, 'y', {duration: dur, ease: 'power2.out'}),
      };
    });

    const handleMove = (e: PointerEvent) => {
      ring.style.opacity = '1';
      dot.style.opacity = '1';
      xToRing(e.clientX);
      yToRing(e.clientY);
      xToDot(e.clientX);
      yToDot(e.clientY);
      trailSetters.forEach((setter, idx) => {
        if (!setter) return;
        setter.el.style.opacity = String(0.45 - idx * 0.08);
        setter.x(e.clientX);
        setter.y(e.clientY);
      });
    };

    const handleInteractiveEnter = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('a, button, input, textarea, [role="button"]')) {
        gsap.to(ring, {scale: 1.45, borderColor: '#F59E0B', duration: 0.2});
      }
    };

    const handleInteractiveLeave = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('a, button, input, textarea, [role="button"]')) {
        gsap.to(ring, {scale: 1, borderColor: 'rgba(6, 182, 212, 0.7)', duration: 0.2});
      }
    };

    const handleWindowLeave = () => {
      ring.style.opacity = '0';
      dot.style.opacity = '0';
      trailSetters.forEach((setter) => {
        if (setter) setter.el.style.opacity = '0';
      });
    };

    window.addEventListener('pointermove', handleMove, {passive: true});
    document.addEventListener('pointerover', handleInteractiveEnter, {passive: true});
    document.addEventListener('pointerout', handleInteractiveLeave, {passive: true});
    document.addEventListener('mouseleave', handleWindowLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerover', handleInteractiveEnter);
      document.removeEventListener('pointerout', handleInteractiveLeave);
      document.removeEventListener('mouseleave', handleWindowLeave);
    };
  }, []);

  return (
    <>
      {Array.from({length: TRAIL_COUNT}).map((_, idx) => (
        <div
          key={idx}
          ref={(el) => {
            trailRefs.current[idx] = el;
          }}
          aria-hidden="true"
          style={{
            width: `${Math.max(4, 9 - idx)}px`,
            height: `${Math.max(4, 9 - idx)}px`,
          }}
          className="pointer-events-none fixed top-0 left-0 z-50 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#06B6D4] opacity-0 hidden md:block shadow-[0_0_10px_rgba(6,182,212,0.75)]"
        />
      ))}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-[#06B6D4]/75 opacity-0 hidden md:block"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#F59E0B] opacity-0 hidden md:block"
      />
    </>
  );
}
