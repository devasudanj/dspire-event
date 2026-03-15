import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        sand: '#f6eee5',
        coral: '#eb5e41',
        ink: '#17202b',
        mint: '#b9dbc8',
        gold: '#e4bf6b',
      },
      boxShadow: {
        lift: '0 22px 60px rgba(23, 32, 43, 0.12)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      backgroundImage: {
        'hero-glow': 'radial-gradient(circle at top left, rgba(235,94,65,0.22), transparent 34%), radial-gradient(circle at bottom right, rgba(185,219,200,0.4), transparent 28%)',
      },
    },
  },
  plugins: [],
} satisfies Config;
