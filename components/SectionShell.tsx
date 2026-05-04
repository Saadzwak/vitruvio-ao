import { ReactNode } from 'react';

interface SectionShellProps {
  id?: string;
  numeral?: string; // I, II, III...
  eyebrow?: string;
  title?: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  /** Variantes de fond pour rythmer le scroll */
  background?: 'ivory' | 'surface' | 'navy';
}

/**
 * Wrapper standard des sections — gère le numéro romain ocre, l'eyebrow
 * mono, le titre serif et l'intro. Ce pattern garantit la cohérence
 * éditoriale sur toutes les sections.
 */
export function SectionShell({
  id,
  numeral,
  eyebrow,
  title,
  intro,
  children,
  background = 'ivory',
}: SectionShellProps) {
  const bg =
    background === 'navy'
      ? 'bg-navy text-ivory'
      : background === 'surface'
      ? 'bg-surface text-navy'
      : 'bg-ivory text-navy';

  const isDark = background === 'navy';

  return (
    <section
      id={id}
      className={`relative py-20 md:py-32 lg:py-40 border-t ${
        isDark ? 'border-ivory/15' : 'border-line/70'
      } ${bg}`}
    >
      <div className="container">
        {(numeral || eyebrow || title) && (
          <header className="reveal max-w-3xl mb-14 md:mb-20 lg:mb-24">
            {numeral && (
              <div
                className="font-serif italic text-ochre text-3xl md:text-4xl mb-4"
                aria-hidden="true"
              >
                {numeral}
              </div>
            )}
            {eyebrow && (
              <p
                className={`font-mono text-[11px] md:text-xs tracking-[0.22em] uppercase mb-5 inline-flex items-center gap-3 ${
                  isDark ? 'text-ivory/60' : 'text-muted'
                }`}
              >
                <span
                  className={`inline-block w-6 h-px ${
                    isDark ? 'bg-ivory/40' : 'bg-navy/40'
                  }`}
                />
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="font-serif text-display-lg font-medium tracking-tight text-balance">
                {title}
              </h2>
            )}
            {intro && (
              <div
                className={`mt-6 md:mt-8 max-w-2xl text-base md:text-lg leading-relaxed text-pretty ${
                  isDark ? 'text-ivory/75' : 'text-navy/75'
                }`}
              >
                {intro}
              </div>
            )}
          </header>
        )}

        {children}
      </div>
    </section>
  );
}
