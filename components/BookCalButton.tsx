'use client';

const CAL_NAMESPACE = 'diagnostic-15-min';

interface BookCalButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'link';
  className?: string;
  /** Permet d'override le label par défaut pour les variantes secondaires. */
  trackName?: string;
}

/**
 * Bouton qui ouvre le widget Cal.com en popup au clic.
 *
 * - data-cal-link : pointe sur le username/event-type Cal (ex. "saad/diag-15min")
 * - data-cal-namespace : doit matcher CalInit pour partager la conf UI
 * - data-cal-config : layout / heure de début par défaut
 *
 * Si NEXT_PUBLIC_CAL_LINK n'est pas défini : le bouton dégrade en lien
 * mailto pour ne jamais laisser un CTA "mort".
 */
export function BookCalButton({
  children,
  variant = 'primary',
  className = '',
}: BookCalButtonProps) {
  const calLink = process.env.NEXT_PUBLIC_CAL_LINK;

  const base =
    'group inline-flex items-center justify-center gap-2.5 transition-colors duration-300';

  const variants: Record<NonNullable<BookCalButtonProps['variant']>, string> = {
    primary:
      'h-13 md:h-14 px-7 md:px-9 bg-navy text-ivory text-sm md:text-base font-medium tracking-tight hover:bg-ochre',
    secondary:
      'h-12 md:h-13 px-6 md:px-7 bg-transparent border border-navy/40 text-navy text-sm font-medium tracking-tight hover:border-navy hover:bg-navy hover:text-ivory',
    link:
      'text-sm font-medium text-navy hover:text-ochre underline-offset-4 hover:underline',
  };

  const classes = `${base} ${variants[variant]} ${className}`.trim();

  // Fallback mailto quand Cal pas configuré
  if (!calLink) {
    return (
      <a
        href="mailto:saad.el.babidi@gmail.com?subject=RDV%20automatisation%20appels%20d%27offres"
        className={classes}
      >
        {children}
        <Arrow />
      </a>
    );
  }

  return (
    <button
      type="button"
      data-cal-link={calLink}
      data-cal-namespace={CAL_NAMESPACE}
      data-cal-config='{"layout":"month_view"}'
      className={classes}
    >
      {children}
      <Arrow />
    </button>
  );
}

function Arrow() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      className="transition-transform duration-300 group-hover:translate-x-0.5"
      aria-hidden="true"
    >
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
