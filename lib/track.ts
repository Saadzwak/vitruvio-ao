/**
 * Wrapper Vercel Analytics — silencieux en l'absence d'Analytics, ou en SSR.
 *
 * Un seul point d'entrée : `track('event_name', { metadata })`. Les events
 * sont visibles dans le dashboard Vercel Analytics sous `Custom Events`.
 *
 * Conventions de nommage : snake_case_descriptif, ex `cta_hero_clicked`.
 */

import { track as vTrack } from '@vercel/analytics';

type TrackProps = Record<string, string | number | boolean | null>;

export function track(event: string, props?: TrackProps): void {
  if (typeof window === 'undefined') return;
  try {
    vTrack(event, props);
  } catch {
    // Analytics not loaded ou bloqué par adblock — silencieux.
  }
}
