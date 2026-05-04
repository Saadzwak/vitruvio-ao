'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap';
import { SECTION_IDS } from '@/lib/utils';
import { track } from '@/lib/track';
import { BrandLogo } from '@/components/BrandLogo';

// Liens en chemin absolu pour fonctionner depuis n'importe quelle route.
const NAV_LINKS = [
  { href: `/#${SECTION_IDS.cases}`, label: 'Cas' },
  { href: `/#${SECTION_IDS.how}`, label: 'Méthode' },
  { href: `/#${SECTION_IDS.founder}`, label: 'Mot du dirigeant' },
  { href: `/#${SECTION_IDS.faq}`, label: 'FAQ' },
];

const CONTACT_LINKS = [
  {
    href: 'mailto:saad.el.babidi@gmail.com',
    label: 'saad.el.babidi@gmail.com',
    external: false,
  },
  {
    href: 'tel:+33751242202',
    label: '+33 7 51 24 22 02',
    external: false,
  },
  {
    href: 'https://www.linkedin.com/in/saad-el-babidi/',
    label: 'LinkedIn',
    external: true,
  },
];

const LEGAL_LINKS = [
  { href: '/mentions-legales', label: 'Mentions légales' },
  { href: '/politique-de-confidentialite', label: 'Politique de confidentialité' },
];

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const year = 2026;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          isReduced: '(prefers-reduced-motion: reduce)',
          isOK: '(prefers-reduced-motion: no-preference)',
        },
        (context) => {
          const { isReduced } = context.conditions as { isReduced: boolean };
          if (isReduced) {
            gsap.set('.foot-wordmark path', { drawSVG: '100%' });
            gsap.set(['.foot-statement', '.foot-col', '.foot-bottom'], {
              autoAlpha: 1, y: 0,
            });
            return;
          }

          // Wordmark "Vitruvio" — letters fade up on scroll into footer
          gsap.from('.foot-wordmark-letter', {
            y: 60,
            autoAlpha: 0,
            duration: 1.0,
            stagger: 0.04,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: '.foot-wordmark',
              start: 'top 90%',
            },
          });

          gsap.from('.foot-statement', {
            y: 20,
            autoAlpha: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.foot-statement',
              start: 'top 90%',
            },
          });

          gsap.from('.foot-col', {
            y: 24,
            autoAlpha: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.foot-cols',
              start: 'top 90%',
            },
          });

          gsap.from('.foot-bottom', {
            autoAlpha: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.foot-bottom',
              start: 'top 95%',
            },
          });
        },
      );
    },
    { scope: footerRef },
  );

  return (
    <footer
      ref={footerRef}
      className="relative pt-24 md:pt-32 pb-10 border-t border-line/60 bg-bg overflow-hidden"
    >
      <div className="container">
        {/* Statement block — brand essence + status */}
        <div className="foot-statement mb-16 md:mb-20 grid md:grid-cols-[1fr_auto] gap-8 md:gap-16 items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <BrandLogo size="md" />
              <p className="text-xs md:text-sm tracking-[0.18em] uppercase text-muted inline-flex items-center gap-3">
                <span className="inline-block w-6 h-px bg-ink/40" />
                Vitruvio AO · Hauts-de-France
              </p>
            </div>
            <p className="text-2xl md:text-3xl tracking-tight leading-tight text-pretty">
              <span className="text-ink">
                Automatisation des réponses aux appels d&apos;offres publics.
              </span>{' '}
              <span className="font-serif italic text-muted">
                PME du BTP &amp; services techniques.
              </span>
            </p>
          </div>

          {/* Status badge */}
          <div className="flex flex-col gap-2 md:items-end">
            <div className="inline-flex items-center gap-2 text-xs">
              <span className="relative flex w-2 h-2">
                <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-60" />
                <span className="relative inline-block w-2 h-2 rounded-full bg-emerald-500" />
              </span>
              <span className="text-ink font-medium">Disponible</span>
              <span className="text-muted">— réponse sous 24h</span>
            </div>
            <div className="text-[10px] tracking-[0.25em] uppercase text-muted">
              Lille · France
            </div>
          </div>
        </div>

        {/* 5-column links */}
        <div className="foot-cols grid grid-cols-2 md:grid-cols-12 gap-10 md:gap-8 lg:gap-10 mb-20 md:mb-24">
          <div className="foot-col col-span-2 md:col-span-3 max-w-sm">
            <div className="text-[10px] tracking-[0.25em] uppercase text-muted mb-5">
              Le projet
            </div>
            <p className="text-sm text-ink/80 leading-relaxed mb-6">
              Vitruvio AO est un projet indépendant porté par Saad EL BABIDI,
              basé à Lille. Un seul interlocuteur du diagnostic à la livraison.
            </p>
            <a
              href={`/#${SECTION_IDS.booking}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-accent transition-colors group"
              data-cursor="grow"
            >
              Diagnostic gratuit (15 min)
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                className="transition-transform group-hover:translate-x-0.5"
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
            </a>
          </div>

          <div className="foot-col col-span-1 md:col-span-2">
            <div className="text-[10px] tracking-[0.25em] uppercase text-muted mb-5">
              Découvrir
            </div>
            <ul className="space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-ink/80 hover:text-ink transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="foot-col col-span-1 md:col-span-3">
            <div className="text-[10px] tracking-[0.25em] uppercase text-muted mb-5">
              Projet mère
            </div>
            <p className="text-sm text-ink/80 leading-relaxed mb-4">
              Vitruvio AO est dérivé du projet Vitruvio — automatisation IA
              pour les cabinets professionnels.
            </p>
            <a
              href="https://vitruvio.world"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-ink hover:text-accent transition-colors inline-flex items-center gap-1.5 group"
            >
              ← vitruvio.world
              <svg
                width="11"
                height="11"
                viewBox="0 0 11 11"
                fill="none"
                className="text-muted/50 group-hover:text-accent group-hover:translate-x-0.5 transition-all"
                aria-hidden="true"
              >
                <path
                  d="M3 8l5-5M3.5 3h4.5v4.5"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>

          <div className="foot-col col-span-1 md:col-span-2">
            <div className="text-[10px] tracking-[0.25em] uppercase text-muted mb-5">
              Contact
            </div>
            <ul className="space-y-3">
              {CONTACT_LINKS.map((l) => {
                const isPhone = l.href.startsWith('tel:');
                return (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      target={l.external ? '_blank' : undefined}
                      rel={l.external ? 'noopener noreferrer' : undefined}
                      onClick={isPhone ? () => track('phone_clicked') : undefined}
                      className="text-sm text-ink/80 hover:text-ink transition-colors inline-flex items-center gap-1.5"
                    >
                      {l.label}
                      {l.external && (
                        <svg
                          width="11"
                          height="11"
                          viewBox="0 0 11 11"
                          fill="none"
                          className="text-muted"
                          aria-hidden="true"
                        >
                          <path
                            d="M3 8l5-5M3.5 3h4.5v4.5"
                            stroke="currentColor"
                            strokeWidth="1.3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </a>
                  </li>
                );
              })}
              <li className="text-sm text-muted pt-1">Lille, France</li>
            </ul>
          </div>

          <div className="foot-col col-span-2 md:col-span-2">
            <div className="text-[10px] tracking-[0.25em] uppercase text-muted mb-5">
              Légal
            </div>
            <ul className="space-y-3">
              {LEGAL_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-ink/80 hover:text-ink transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Wordmark — massive italic Vitruvio that fills the width */}
        <div className="foot-wordmark relative mb-10 md:mb-14 select-none">
          <div
            className="font-serif italic leading-[0.85] tracking-[-0.04em] text-ink/95"
            style={{
              fontSize: 'clamp(5rem, 18vw, 18rem)',
              letterSpacing: '-0.045em',
            }}
            aria-hidden="true"
          >
            {'Vitruvio AO'.split('').map((ch, i) => (
              <span key={i} className="foot-wordmark-letter inline-block">
                {ch}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="foot-bottom flex flex-col md:flex-row md:items-center md:justify-between gap-4 pt-8 border-t border-line/60">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-muted">
            <span>© {year} Vitruvio AO</span>
            <span className="text-line">·</span>
            <span>Saad EL BABIDI</span>
            <span className="text-line">·</span>
            <span>Tous droits réservés</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-muted">
            <span className="font-mono tracking-wider tabular-nums">
              Hauts-de-France
            </span>
            <span className="text-line">·</span>
            <span>Conçu et développé à Lille</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
