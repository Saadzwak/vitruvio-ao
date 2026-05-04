'use client';

import { useEffect } from 'react';
import { getCalApi } from '@calcom/embed-react';

const CAL_NAMESPACE = 'diagnostic-15-min';

/**
 * Initialise le SDK Cal.com côté client. Une seule instance pour toute
 * l'app — n'importe quel élément avec data-cal-link + data-cal-namespace
 * ouvrira un popup au clic.
 */
export function CalInit() {
  useEffect(() => {
    (async () => {
      try {
        const cal = await getCalApi({ namespace: CAL_NAMESPACE });
        cal('ui', {
          theme: 'light',
          cssVarsPerTheme: {
            light: { 'cal-brand': '#1B2A4E' },
            dark: { 'cal-brand': '#B8721F' },
          },
          hideEventTypeDetails: false,
          layout: 'month_view',
        });
      } catch {
        // Silencieux : si Cal n'est pas joignable, les liens fallback
        // (data-cal-link en href fonctionnel) restent cliquables.
      }
    })();
  }, []);

  return null;
}
