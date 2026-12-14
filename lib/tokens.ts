// SHARED — change only together with Coralie.
// Same values as the cohesive Figma version (Coralie's style).
// The CSS versions of these live in app/globals.css (:root variables).

export const colors = {
  bg: '#ECEEED',      // light grey background (iPad + phone)
  surface: '#FFFFFF', // pills, cards, inputs
  ink: '#111111',     // text and black buttons
  muted: '#8A8D8B',   // grey labels
  line: '#D5D8D6',    // thin borders
  lime: '#C8FF2E',    // accent: dots, main button, numbers
  wall: '#000000',    // wall background
} as const;

export const radii = { pill: 24, card: 16, small: 8 } as const;

// One typeface per decade — the "scrapbook" detail that stays on the year numbers.
// Fonts are loaded in app/layout.tsx.
export const decadeFont: Record<string, string> = {
  '1950s': 'var(--font-inter)',
  '1960s': 'var(--font-inter)',
  '1970s': 'var(--font-inter)',
  '1980s': 'var(--font-anton)',
  '1990s': 'var(--font-rubik-mono)',
  '2000s': 'var(--font-abril)',
  '2010s': 'var(--font-space-mono)',
};
