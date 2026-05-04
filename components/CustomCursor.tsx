'use client';

import { useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (typeof window === 'undefined') return;

    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!isFinePointer) return;

    document.body.classList.add('has-custom-cursor');
    const cursor = cursorRef.current;
    if (!cursor) return;

    const xTo = gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3.out' });
    const yTo = gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    const onEnter = () => cursor.classList.add('cursor-grow');
    const onLeave = () => cursor.classList.remove('cursor-grow');

    window.addEventListener('mousemove', onMove);

    const interactive = document.querySelectorAll<HTMLElement>(
      'a, button, [data-cursor="grow"], input, textarea, select, [role="button"]',
    );
    interactive.forEach((el) => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });

    return () => {
      window.removeEventListener('mousemove', onMove);
      interactive.forEach((el) => {
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mouseleave', onLeave);
      });
      document.body.classList.remove('has-custom-cursor');
    };
  }, []);

  // Re-bind hover targets when DOM changes (sections render in)
  useEffect(() => {
    const id = window.setTimeout(() => {
      const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      if (!isFinePointer) return;
      const cursor = cursorRef.current;
      if (!cursor) return;
      const onEnter = () => cursor.classList.add('cursor-grow');
      const onLeave = () => cursor.classList.remove('cursor-grow');
      const interactive = document.querySelectorAll<HTMLElement>(
        'a, button, [data-cursor="grow"], input, textarea, select, [role="button"]',
      );
      interactive.forEach((el) => {
        el.addEventListener('mouseenter', onEnter);
        el.addEventListener('mouseleave', onLeave);
      });
    }, 200);
    return () => window.clearTimeout(id);
  }, []);

  return <div ref={cursorRef} className="custom-cursor" aria-hidden="true" />;
}
