import type { Config } from 'tailwindcss';

// SKENE — minimalist Greek amphitheater. Pentelic marble + warm Parthenon
// beige + a single restrained terracotta accent borrowed from black-figure
// pottery. No decorative skeumorphs; geometry and type carry the weight.
export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        marble: {
          // Cool Pentelic white through warm aged-stone beige
          50:  '#fbf8f1',
          100: '#f5ede0',
          200: '#ece0c9',
          300: '#dcc9a4',
          400: '#c5ad84',
          500: '#a89066',
          700: '#7a6a4f',
          900: '#3a3225',
        },
        ink: {
          // Carved-letter shadow — never pure black
          DEFAULT: '#2b251c',
          soft:    '#4a4030',
          mute:    '#7a6a4f',
        },
        terracotta: {
          // Restrained pottery accent — used only for CTAs and emphasis
          50:  '#fbeee5',
          300: '#d99878',
          500: '#b9572b',
          700: '#8a3e1c',
        },
        olive: {
          // Wreath green — used only at small scale
          500: '#6b7a3a',
          700: '#4a5526',
        },
      },
      fontFamily: {
        // CSS variables injected via next/font in app/layout.tsx
        display: ['var(--font-display)', '"Cinzel"', '"Trajan Pro"', 'serif'],
        serif:   ['var(--font-serif)', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans:    ['var(--font-sans)', '"Inter"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        capital: '0.18em',
      },
      borderRadius: {
        column: '2px',
      },
      boxShadow: {
        stone: '0 1px 0 rgba(58, 50, 37, 0.06), 0 18px 40px -28px rgba(58, 50, 37, 0.25)',
        carve: 'inset 0 -1px 0 rgba(58, 50, 37, 0.12)',
      },
      backgroundImage: {
        // Subtle Greek-key meander rendered with CSS gradients (no asset)
        meander:
          'repeating-linear-gradient(90deg, transparent 0 18px, rgba(58,50,37,0.18) 18px 19px, transparent 19px 36px)',
      },
    },
  },
  plugins: [],
} satisfies Config;
