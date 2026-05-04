import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDuration(totalSeconds: number) {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  if (h > 0 && m > 0) return `${h}h${m.toString().padStart(2, '0')}`;
  if (h > 0) return `${h}h`;
  return `${m} min`;
}

export const SECTION_IDS = {
  hero: 'hero',
  leak: 'diagnostic',
  cases: 'cas',
  examples: 'exemples',
  how: 'methode',
  tools: 'outils',
  verticals: 'metiers',
  founder: 'fondateur',
  faq: 'faq',
  booking: 'rdv',
} as const;
