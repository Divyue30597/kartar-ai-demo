/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Clash Display"', 'sans-serif'],
        body: ['"Instrument Sans"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      colors: {
        cream: '#EDEAE0',
        'cream-light': '#F5F3EC',
        'cream-dark': '#E3E0D6',
        violet: {
          DEFAULT: '#4A1FBF',
          light: '#6B45D6',
          dark: '#3a18a0',
          muted: 'rgba(74,31,191,0.12)',
        },
        gold: {
          DEFAULT: '#C8961E',
          light: '#D4A843',
          muted: 'rgba(200,150,30,0.2)',
        },
        ink: {
          DEFAULT: '#0D0B08',
          soft: '#2A2620',
          mist: '#7A7570',
        },
      },
      letterSpacing: {
        tightest: '-0.04em',
        tighter: '-0.03em',
        tight: '-0.02em',
        wide: '0.06em',
        wider: '0.12em',
        widest: '0.18em',
      },
      fontSize: {
        'display-xl': ['80px', { lineHeight: '0.9', letterSpacing: '-0.03em' }],
        'display-lg': ['64px', { lineHeight: '0.92', letterSpacing: '-0.03em' }],
        'display-md': ['44px', { lineHeight: '0.95', letterSpacing: '-0.025em' }],
        'display-sm': ['28px', { lineHeight: '1.0', letterSpacing: '-0.02em' }],
        'mono-xs': ['9px', { lineHeight: '1.6', letterSpacing: '0.14em' }],
        'mono-sm': ['10px', { lineHeight: '1.7', letterSpacing: '0.08em' }],
        'mono-md': ['11px', { lineHeight: '1.75', letterSpacing: '0.06em' }],
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
