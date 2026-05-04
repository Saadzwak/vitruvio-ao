'use client';

import Image from 'next/image';
import { useState } from 'react';

/**
 * Logo Vitruvio.
 *
 * Source : `public/vitruvio-logo.png` (déposé manuellement par Saad).
 * Si le fichier est absent, on retombe gracieusement sur un mark "V" en serif
 * italique — utile pendant le dev avant que le logo final soit dispo.
 *
 * Dimensions :
 *   - size="sm"  → 28×28 (nav)
 *   - size="md"  → 36×36 (footer brand block)
 *   - size="lg"  → 56×56 (encarts pleine largeur)
 */

type Size = 'sm' | 'md' | 'lg';

const SIZES: Record<Size, { px: number; classes: string }> = {
  sm: { px: 28, classes: 'w-7 h-7' },
  md: { px: 36, classes: 'w-9 h-9' },
  lg: { px: 56, classes: 'w-14 h-14' },
};

const FALLBACK_TEXT_SIZES: Record<Size, string> = {
  sm: 'text-[11px]',
  md: 'text-base',
  lg: 'text-2xl',
};

export function BrandLogo({
  size = 'sm',
  className = '',
}: {
  size?: Size;
  className?: string;
}) {
  const [errored, setErrored] = useState(false);
  const { px, classes } = SIZES[size];

  if (errored) {
    return (
      <span
        className={`${classes} ${className} relative inline-flex items-center justify-center rounded-full bg-ink text-bg font-serif italic ${FALLBACK_TEXT_SIZES[size]} tracking-tight`}
        aria-label="Vitruvio"
      >
        V
      </span>
    );
  }

  return (
    <span
      className={`${classes} ${className} relative inline-flex items-center justify-center overflow-hidden`}
    >
      <Image
        src="/vitruvio-logo.png"
        alt="Vitruvio"
        width={px}
        height={px}
        className="object-contain"
        onError={() => setErrored(true)}
        priority
      />
    </span>
  );
}
