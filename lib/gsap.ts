'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { Flip } from 'gsap/Flip';

// Register at module load — runs once on the client when the module is first imported.
// Idempotent: re-registering a plugin is a no-op.
if (typeof window !== 'undefined') {
  gsap.registerPlugin(
    ScrollTrigger,
    SplitText,
    DrawSVGPlugin,
    ScrambleTextPlugin,
    Flip,
  );

  // Fonts can shift layout; refresh ScrollTriggers once fonts are ready.
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
}

// Kept for backwards compatibility; safe to call multiple times.
export function registerGSAP() {
  // no-op: registration already happened at module load
}

/**
 * Helper de reveal robuste — remplace le pattern `gsap.from + scrollTrigger`
 * inline qui peut rester coincé en état FROM (immediateRender:true) si le
 * trigger est calculé avant un layout shift.
 *
 * Avec batch + onEnter, le tween est créé À L'INSTANT du trigger fire, donc
 * la position est toujours juste. Si le trigger ne fire jamais, l'élément
 * reste visible (état CSS naturel).
 *
 * Usage :
 *   revealOnEnter('.x-eyebrow', { y: 16, autoAlpha: 0, duration: 0.6 });
 *   revealOnEnter('.x-cards', { y: 50, autoAlpha: 0, stagger: 0.05 });
 */
export function revealOnEnter(
  selector: string | Element[],
  fromVars: gsap.TweenVars,
  options: { start?: string; once?: boolean } = {},
) {
  ScrollTrigger.batch(selector as gsap.DOMTarget, {
    start: options.start ?? 'top 95%',
    once: options.once ?? false,
    onEnter: (batch) =>
      gsap.from(batch, {
        ease: 'power3.out',
        ...fromVars,
        overwrite: true,
      }),
    onLeaveBack: (batch) =>
      // Safety net : si on remonte au-dessus, force visible (pas de re-jouer)
      gsap.set(batch, { autoAlpha: 1, y: 0, x: 0, scale: 1, rotate: 0 }),
  });
}

export { gsap, ScrollTrigger, SplitText, DrawSVGPlugin, ScrambleTextPlugin, Flip };
