'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

type Section = {
  id: string;
  title: string;
};

type Props = {
  eyebrow: string;
  title: string;
  intro?: string;
  lastUpdated: string; // ISO date or readable French
  effectiveDate?: string;
  sections: Section[];
  children: React.ReactNode;
};

/**
 * Premium layout for legal pages — sticky table of contents on desktop,
 * proper hierarchy, anchored sections, professional typography.
 */
export function LegalLayout({
  eyebrow,
  title,
  intro,
  lastUpdated,
  effectiveDate,
  sections,
  children,
}: Props) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? '');

  // Track which section is currently in view for the sticky TOC
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const observers: IntersectionObserver[] = [];
    const visibility = new Map<string, number>();

    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            visibility.set(s.id, e.intersectionRatio);
          }
          let bestId = sections[0]?.id ?? '';
          let bestRatio = 0;
          visibility.forEach((ratio, id) => {
            if (ratio > bestRatio) {
              bestRatio = ratio;
              bestId = id;
            }
          });
          setActiveId(bestId);
        },
        { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] },
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [sections]);

  return (
    <article className="container max-w-7xl pt-24 md:pt-32 lg:pt-44 pb-16 md:pb-24 lg:pb-32">
      <Link
        href="/"
        className="text-sm text-muted hover:text-ink transition-colors inline-flex items-center gap-2 mb-12 md:mb-16"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M11 7H3M7 11L3 7l4-4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Retour à l&apos;accueil
      </Link>

      {/* Header */}
      <header className="max-w-3xl mb-16 md:mb-20">
        <p className="text-xs md:text-sm tracking-[0.18em] uppercase text-muted mb-6 inline-flex items-center gap-3">
          <span className="inline-block w-8 h-px bg-ink/40" />
          {eyebrow}
        </p>
        <h1 className="text-display-md md:text-display-lg font-medium tracking-[-0.03em] mb-8 leading-[1.05] text-balance">
          {title}
        </h1>

        {intro && (
          <p className="text-base md:text-lg text-ink/75 leading-relaxed text-pretty mb-8">
            {intro}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted pt-6 border-t border-line/60">
          <span className="inline-flex items-center gap-2">
            <span className="text-[10px] tracking-[0.2em] uppercase">
              Dernière mise à jour
            </span>
            <span className="text-ink font-medium">{lastUpdated}</span>
          </span>
          {effectiveDate && (
            <span className="inline-flex items-center gap-2">
              <span className="text-line">·</span>
              <span className="text-[10px] tracking-[0.2em] uppercase">
                En vigueur depuis
              </span>
              <span className="text-ink font-medium">{effectiveDate}</span>
            </span>
          )}
        </div>
      </header>

      {/* Body — desktop has sticky TOC + content; mobile is single column */}
      <div className="grid lg:grid-cols-[260px_1fr] gap-12 lg:gap-16 xl:gap-24">
        {/* Sticky TOC */}
        <aside className="hidden lg:block">
          <div className="sticky top-32">
            <div className="text-[10px] tracking-[0.25em] uppercase text-muted mb-5">
              Sommaire
            </div>
            <nav>
              <ol className="space-y-2.5">
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className={`flex items-baseline gap-3 text-sm transition-colors leading-snug ${
                        activeId === s.id
                          ? 'text-ink font-medium'
                          : 'text-muted hover:text-ink'
                      }`}
                    >
                      <span
                        className={`font-mono text-[10px] tabular-nums shrink-0 mt-0.5 transition-colors ${
                          activeId === s.id ? 'text-accent' : 'text-muted/60'
                        }`}
                      >
                        {(i + 1).toString().padStart(2, '0')}
                      </span>
                      <span>{s.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="mt-10 pt-6 border-t border-line/60 text-[11px] text-muted leading-relaxed">
              Ce document a vocation à protéger autant Vitruvio que ses
              clients. Pour toute question, écrivez à{' '}
              <a
                href="mailto:saad.el.babidi@gmail.com"
                className="text-ink hover:text-accent transition-colors underline-offset-4 hover:underline"
              >
                saad.el.babidi@gmail.com
              </a>
              {' '}ou appelez le{' '}
              <a
                href="tel:+33751242202"
                className="text-ink hover:text-accent transition-colors underline-offset-4 hover:underline whitespace-nowrap"
              >
                +33&nbsp;7&nbsp;51&nbsp;24&nbsp;22&nbsp;02
              </a>
              .
            </div>
          </div>
        </aside>

        {/* Content */}
        <div className="legal-prose max-w-3xl text-base text-ink/85 leading-relaxed">
          {children}
        </div>
      </div>

      <style jsx global>{`
        .legal-prose section + section {
          margin-top: 4rem;
        }
        @media (min-width: 768px) {
          .legal-prose section + section {
            margin-top: 5rem;
          }
        }
        .legal-prose h2 {
          font-size: 1.5rem;
          line-height: 1.25;
          letter-spacing: -0.02em;
          font-weight: 500;
          color: hsl(var(--ink));
          margin-bottom: 1.5rem;
          display: flex;
          align-items: baseline;
          gap: 0.75rem;
        }
        .legal-prose h2 .legal-num {
          font-family: var(--font-inter), monospace;
          font-feature-settings: 'tnum' 1, 'lnum' 1;
          font-size: 0.7rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: hsl(var(--accent));
          font-weight: 500;
          flex-shrink: 0;
        }
        .legal-prose h3 {
          font-size: 1.05rem;
          line-height: 1.35;
          letter-spacing: -0.01em;
          font-weight: 500;
          color: hsl(var(--ink));
          margin-top: 2rem;
          margin-bottom: 0.75rem;
        }
        .legal-prose p {
          margin-bottom: 1.15rem;
        }
        .legal-prose p:last-child {
          margin-bottom: 0;
        }
        .legal-prose strong {
          color: hsl(var(--ink));
          font-weight: 500;
        }
        .legal-prose a {
          color: hsl(var(--ink));
          text-decoration: underline;
          text-underline-offset: 3px;
          text-decoration-color: hsl(var(--line));
          transition: text-decoration-color 0.2s, color 0.2s;
        }
        .legal-prose a:hover {
          color: hsl(var(--accent));
          text-decoration-color: hsl(var(--accent));
        }
        .legal-prose ul,
        .legal-prose ol {
          margin: 1rem 0 1.25rem;
          padding-left: 1.5rem;
        }
        .legal-prose ul li {
          list-style-type: none;
          position: relative;
          padding-left: 1.25rem;
          margin-bottom: 0.5rem;
        }
        .legal-prose ul li::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0.7rem;
          width: 6px;
          height: 1px;
          background: hsl(var(--ink) / 0.4);
        }
        .legal-prose ol li {
          list-style-type: decimal;
          padding-left: 0.25rem;
          margin-bottom: 0.5rem;
        }
        .legal-prose .legal-callout {
          background: hsl(var(--accent-soft));
          border: 1px solid hsl(var(--accent) / 0.2);
          border-radius: 0.75rem;
          padding: 1.25rem 1.5rem;
          margin: 1.5rem 0;
          font-size: 0.95rem;
        }
        .legal-prose .legal-meta-grid {
          display: grid;
          grid-template-columns: max-content 1fr;
          gap: 0.75rem 1.5rem;
          padding: 1.25rem 0;
          border-top: 1px solid hsl(var(--line));
          border-bottom: 1px solid hsl(var(--line));
          margin: 1.5rem 0;
          font-size: 0.95rem;
        }
        .legal-prose .legal-meta-grid dt {
          color: hsl(var(--muted));
          font-size: 0.7rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding-top: 0.15rem;
        }
        .legal-prose .legal-meta-grid dd {
          color: hsl(var(--ink));
          margin: 0;
        }
        .legal-prose .legal-todo {
          background: hsl(var(--ink) / 0.04);
          color: hsl(var(--muted));
          padding: 0.05rem 0.4rem;
          border-radius: 0.25rem;
          font-family: var(--font-inter), monospace;
          font-size: 0.78rem;
          letter-spacing: 0.02em;
        }
      `}</style>
    </article>
  );
}
