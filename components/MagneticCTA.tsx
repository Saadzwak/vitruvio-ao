'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap';

type Props = {
  href: string;
  children: React.ReactNode;
  className?: string;
  /** Magnet strength — how much the button drifts toward the cursor (0-1). Default 0.4. */
  strength?: number;
};

/**
 * Magnetic CTA — when the cursor is near the button, the button (and its inner
 * label) subtly drifts toward the cursor. On leave, springs back.
 *
 * Pure transforms, GPU-accelerated. Disabled on coarse pointers (touch).
 */
export function MagneticCTA({
  href,
  children,
  className = '',
  strength = 0.4,
}: Props) {
  const wrapperRef = useRef<HTMLAnchorElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = wrapperRef.current;
      const label = labelRef.current;
      if (!el || !label) return;
      if (typeof window === 'undefined') return;

      const isFinePointer = window.matchMedia(
        '(hover: hover) and (pointer: fine)',
      ).matches;
      if (!isFinePointer) return;

      const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
      const lxTo = gsap.quickTo(label, 'x', { duration: 0.6, ease: 'power3.out' });
      const lyTo = gsap.quickTo(label, 'y', { duration: 0.6, ease: 'power3.out' });

      const onMove = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = (e.clientX - cx) * strength;
        const dy = (e.clientY - cy) * strength;
        xTo(dx);
        yTo(dy);
        lxTo(dx * 0.4);
        lyTo(dy * 0.4);
      };

      const onLeave = () => {
        xTo(0);
        yTo(0);
        lxTo(0);
        lyTo(0);
      };

      el.addEventListener('mousemove', onMove);
      el.addEventListener('mouseleave', onLeave);

      return () => {
        el.removeEventListener('mousemove', onMove);
        el.removeEventListener('mouseleave', onLeave);
      };
    },
    { scope: wrapperRef },
  );

  return (
    <a
      ref={wrapperRef}
      href={href}
      className={`inline-flex will-change-transform ${className}`}
    >
      <span
        ref={labelRef}
        className="inline-flex items-center justify-center gap-2 will-change-transform pointer-events-none"
      >
        {children}
      </span>
    </a>
  );
}
