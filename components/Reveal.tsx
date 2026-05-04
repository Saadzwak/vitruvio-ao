'use client';

import { useEffect } from 'react';

/**
 * Reveal observer global — léger remplacement de GSAP ScrollTrigger.
 * Toute classe `.reveal` reçoit `.is-visible` quand elle entre dans le viewport.
 *
 * Pourquoi : pas de dépendance JS supplémentaire (~0 kB), juste des CSS
 * transitions natives. La spec IntersectionObserver est dispo partout.
 */
export function Reveal() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('.reveal');
    if (targets.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.05 },
    );

    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
