import { useEffect, useState } from 'react';

/**
 * Passive, rAF-throttled scroll parallax offset.
 * Never hijacks scroll — purely transforms a decorative background layer.
 */
export function useParallax(speed = 0.18, maxOffset = 72) {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;

    const update = () => {
      const y = window.scrollY;
      const next = Math.min(maxOffset, Math.max(0, y * speed));
      setOffset(next);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    update();

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [speed, maxOffset]);

  return offset;
}
