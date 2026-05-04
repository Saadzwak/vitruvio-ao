import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.5rem',
        sm: '2rem',
        lg: '4rem',
        xl: '6rem',
      },
      screens: {
        '2xl': '1280px',
      },
    },
    extend: {
      colors: {
        // Palette éditoriale magazine — extraite du brief
        ivory: '#F5F1EA',     // fond principal (papier)
        navy: '#1B2A4E',       // encre principale
        ochre: '#B8721F',      // accent éditorial (italiques, chiffres romains)
        line: '#D8D2C5',       // séparateurs subtils
        muted: '#6E6A60',      // texte secondaire
        surface: '#FBF8F3',    // surface alternative (cards)
      },
      fontFamily: {
        // Fraunces : serif éditorial (titres, italiques accents)
        // DM Sans : sans-serif body (corps + UI)
        // JetBrains Mono : labels techniques (eyebrows uppercase, numéros)
        serif: ['var(--font-fraunces)', 'Georgia', 'serif'],
        sans: ['var(--font-dmsans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'display-xl': ['clamp(3.5rem, 8vw, 7rem)', { lineHeight: '0.95', letterSpacing: '-0.03em' }],
        'display-lg': ['clamp(2.75rem, 6vw, 5.5rem)', { lineHeight: '0.98', letterSpacing: '-0.025em' }],
        'display-md': ['clamp(2rem, 4.5vw, 3.75rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display-sm': ['clamp(1.5rem, 3vw, 2.25rem)', { lineHeight: '1.15', letterSpacing: '-0.015em' }],
      },
    },
  },
  plugins: [],
};

export default config;
