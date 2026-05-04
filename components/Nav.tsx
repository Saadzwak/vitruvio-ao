'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap';
import { SECTION_IDS } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { BrandLogo } from '@/components/BrandLogo';

// Liens de navigation — toujours en chemin absolu vers la home + ancre.
const NAV_LINKS = [
  { href: `/#${SECTION_IDS.cases}`, label: 'Cas' },
  { href: `/#${SECTION_IDS.how}`, label: 'Méthode' },
  { href: `/#${SECTION_IDS.faq}`, label: 'FAQ' },
];

export function Nav() {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useGSAP(() => {
    gsap.from(navRef.current, {
      y: -20,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      delay: 0.2,
    });
  }, { scope: navRef });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      ref={navRef}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-[backdrop-filter,background] duration-500',
        scrolled
          ? 'backdrop-blur-md bg-bg/70 border-b border-line/60'
          : 'bg-transparent',
      )}
    >
      <div className="container flex items-center justify-between h-16 md:h-20 gap-3">
        <Link
          href="/"
          className="flex items-center gap-2 sm:gap-2.5 group shrink-0"
          aria-label="Accueil — Vitruvio AO"
        >
          <BrandLogo size="sm" />
          <span className="hidden sm:inline text-sm font-medium tracking-tight">
            Vitruvio <span className="text-accent">AO</span>
          </span>
        </Link>

        {/* Liens centraux — visibles seulement à partir de lg (>=1024px) pour
            éviter tout chevauchement avec le CTA sur les laptops standards. */}
        <ul className="hidden lg:flex items-center gap-6 xl:gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm text-muted hover:text-ink transition-colors whitespace-nowrap"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href={`/#${SECTION_IDS.booking}`}
          className="inline-flex items-center gap-2 h-9 md:h-10 px-3.5 sm:px-4 md:px-5 rounded-full bg-ink text-bg text-xs sm:text-sm font-medium hover:bg-ink/90 transition-colors whitespace-nowrap shrink-0"
        >
          <span className="hidden sm:inline">Diagnostic gratuit</span>
          <span className="sm:hidden">Diagnostic</span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M3 7h8M7 3l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>
    </nav>
  );
}
