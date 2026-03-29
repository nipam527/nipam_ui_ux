/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        city: {
          bg:        '#000000', // Pure Pitch Black
          surface:   '#050505', // Ultra dark surface
          card:      '#0A0A0A', // Card elevation
          border:    '#171717', // Barely visible borders
          cyan:      '#FFFFFF', // Replaced beginner Cyan with Pure White
          'cyan-dim':'#A3A3A3', // Neutral gray
          violet:    '#404040', // Replaced Violet with dark slate
          'violet-bright': '#737373',
          green:     '#10B981', // Kept for strictly healthy semantic status
          amber:     '#F59E0B', // Kept for warning status
          red:       '#EF4444', // Kept for critical status
          'red-dim': '#450a0a',
          blue:      '#FFFFFF', // Purged blue entirely
          text:      '#F5F5F5',
          muted:     '#737373',
          subtle:    '#262626',
        },
      },
      keyframes: {
        marquee: {
          '0%':   { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%':   { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        pulse: {
          '0%, 100%': { opacity: 1 },
          '50%':      { opacity: 0.4 },
        },
        'pulse-ring': {
          '0%':   { transform: 'scale(0.9)', opacity: 1 },
          '100%': { transform: 'scale(2)',   opacity: 0 },
        },
        'fade-in-up': {
          '0%':   { opacity: 0, transform: 'translateY(10px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        'slide-in-right': {
          '0%':   { opacity: 0, transform: 'translateX(20px)' },
          '100%': { opacity: 1, transform: 'translateX(0)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'alert-flash': {
          '0%, 100%': { backgroundColor: 'rgba(239,68,68,0.05)' },
          '50%':      { backgroundColor: 'rgba(239,68,68,0.15)' },
        },
        'spin-slow': {
          '0%':   { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        marquee:          'marquee 28s linear infinite',
        'marquee-reverse':'marquee-reverse 28s linear infinite',
        'pulse-ring':     'pulse-ring 1.5s cubic-bezier(0.215,0.61,0.355,1) infinite',
        'fade-in-up':     'fade-in-up 0.4s ease-out forwards',
        'slide-in-right': 'slide-in-right 0.3s ease-out forwards',
        shimmer:          'shimmer 2s linear infinite',
        'alert-flash':    'alert-flash 2s ease-in-out infinite',
        'spin-slow':      'spin-slow 8s linear infinite',
      },
      boxShadow: {
        'glow-cyan':   'none', // Killed all glowing drop shadows
        'glow-violet': 'none',
        'glow-green':  'none',
        'glow-red':    'none',
        'card':        '0 2px 8px rgba(0,0,0,0.8)',
        'card-hover':  '0 6px 16px rgba(0,0,0,0.9)',
        'inner-glow':  'none',
      },
      borderRadius: {
        'xl2': '0.75rem',
        '2xl2': '1rem',
      },
      gridTemplateColumns: {
        'bento-main': '2fr 1fr 1fr',
        'bento-dash': 'repeat(4, 1fr)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
