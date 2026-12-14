/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#0a1e38',
          'navy-light': '#13315a',
          gold: '#c99a2e',
          'gold-dark': '#a67a1c',
          'gold-light': '#e0b850',
          cream: '#faf7f0',
          'cream-dark': '#f2ece0',
          sage: '#4a6b5a',
        },
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        serif: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
      },
      fontSize: {
        '2xs': ['0.6875rem', { lineHeight: '1rem' }],
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'hero-in': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'hero-drift': {
          '0%, 100%': { transform: 'scale(1.06) translate(0, 0)' },
          '50%': { transform: 'scale(1.1) translate(-1.2%, -0.8%)' },
        },
        'hero-float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(5px)' },
        },
        'nav-slide': {
          '0%': { opacity: '0', transform: 'translateY(-6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'nav-fade': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.55' },
        },
        'page-fade': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'shimmer-sweep': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'orb-drift': {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '50%': { transform: 'translate(20px, -20px) scale(1.05)' },
        },
        'crest-shine': {
          '0%': { backgroundPosition: '-150% 0' },
          '100%': { backgroundPosition: '250% 0' },
        },
        'logo-float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-1px)' },
        },
        'card-lift': {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-6px)' },
        },
        'icon-pulse': {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.08)', opacity: '0.85' },
        },
        sheen: {
          '0%': { transform: 'translateX(-120%)' },
          '100%': { transform: 'translateX(120%)' },
        },
        'count-fade': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'card-zoom': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.02)' },
        },
        'shine-bar': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(200%)' },
        },
        'title-stagger': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-up-fade': {
          '0%': { opacity: '0', transform: 'translateY(24px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'mascot-bob': {
          '0%, 100%': { transform: 'translateY(0) rotate(-3deg)' },
          '50%': { transform: 'translateY(-4px) rotate(3deg)' },
        },
        'bubble-pop': {
          '0%': { opacity: '0', transform: 'scale(0.9) translateY(8px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 500ms ease-out both',
        'hero-in': 'hero-in 800ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'hero-drift': 'hero-drift 28s ease-in-out infinite',
        'hero-float': 'hero-float 2400ms ease-in-out infinite',
        'nav-slide': 'nav-slide 200ms ease-out both',
        'nav-fade': 'nav-fade 180ms ease-out both',
        'pulse-soft': 'pulse-soft 2000ms ease-in-out infinite',
        'page-fade': 'page-fade 700ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'shimmer-sweep': 'shimmer-sweep 3000ms linear infinite',
        'orb-drift': 'orb-drift 18s ease-in-out infinite',
        'crest-shine': 'crest-shine 1400ms ease-out',
        'logo-float': 'logo-float 3000ms ease-in-out infinite',
        'card-lift': 'card-lift 300ms ease-out forwards',
        'icon-pulse': 'icon-pulse 2400ms ease-in-out infinite',
        sheen: 'sheen 1500ms ease-out',
        'count-fade': 'count-fade 600ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'card-zoom': 'card-zoom 400ms cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'shine-bar': 'shine-bar 1400ms ease-out',
        'title-stagger': 'title-stagger 600ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'slide-up-fade': 'slide-up-fade 700ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'mascot-bob': 'mascot-bob 600ms ease-in-out infinite',
        'bubble-pop': 'bubble-pop 300ms ease-out both',
      },
    },
  },
  plugins: [],
};