/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#0f0e0c', soft: '#1b1916', muted: '#4a4640' },
        ivory: { DEFAULT: '#f8f4ed', deep: '#f1ebe0' },
        beige: { DEFAULT: '#e8dfd0', dark: '#d6c8b2' },
        gold: { DEFAULT: '#b8935a', light: '#d4b98a', dark: '#8f6f3e' },
        cal: { available: '#3f7d58', booked: '#b3473e', off: '#a8a39b' },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { widest2: '0.32em' },
      keyframes: {
        fadeUp: { '0%': { opacity: '0', transform: 'translateY(24px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        kenburns: { '0%': { transform: 'scale(1.12)' }, '100%': { transform: 'scale(1)' } },
        scrollLine: { '0%': { transform: 'translateY(-100%)' }, '100%': { transform: 'translateY(200%)' } },
      },
      animation: {
        fadeUp: 'fadeUp 1s cubic-bezier(.2,.7,.2,1) both',
        fadeIn: 'fadeIn .6s ease both',
        kenburns: 'kenburns 9s ease-out both',
        scrollLine: 'scrollLine 2.2s cubic-bezier(.6,0,.4,1) infinite',
      },
    },
  },
  plugins: [],
};
