/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF7F2',
        'cream-dark': '#F0EBE2',
        ink: '#1A1714',
        'ink-muted': '#4A4540',
        'ink-light': '#5A5652',
        gold: '#B8922A',
        'gold-light': '#D4AC55',
        'gold-pale': '#F5EDD8',
        forest: '#1E3A2F',
        'forest-mid': '#2D5443',
        'forest-light': '#3A6B55',
        'forest-pale': '#E8F0EC',
        parchment: '#EDE8DF',
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      letterSpacing: {
        widest: '0.2em',
      },
    },
  },
  plugins: [],
};
