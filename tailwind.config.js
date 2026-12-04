/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#0f0e0c', soft: '#1b1916', muted: '#4a4640' },
        ivory: { DEFAULT: '#f8f4ed', deep: '#f1ebe0' },
        beige: { DEFAULT: '#e8dfd0', dark: '#d6c8b2' },
        // Accent colour comes from CSS variables so each package can have its own palette (see index.css).
        gold: { DEFAULT: 'rgb(var(--gold) / <alpha-value>)', light: 'rgb(var(--gold-light) / <alpha-value>)', dark: 'rgb(var(--gold-dark) / <alpha-value>)' },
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
        marqueeX: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        marqueeY: { '0%': { transform: 'translateY(0)' }, '100%': { transform: 'translateY(-50%)' } },
        maskUp: { '0%': { transform: 'translateY(110%)' }, '100%': { transform: 'translateY(0)' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-14px)' } },
        shimmer: { '0%': { backgroundPosition: '200% center' }, '100%': { backgroundPosition: '-200% center' } },
        aurora: {
          '0%,100%': { transform: 'translate(0,0) scale(1)' },
          '33%': { transform: 'translate(8%,-6%) scale(1.15)' },
          '66%': { transform: 'translate(-6%,8%) scale(.92)' },
        },
        spinSlow: { '0%': { transform: 'rotate(0deg)' }, '100%': { transform: 'rotate(360deg)' } },
        popIn: { '0%': { opacity: '0', transform: 'scale(.4) translateY(60px)' }, '100%': { opacity: '1', transform: 'none' } },
        petal: {
          '0%': { transform: 'translate3d(0,-10vh,0) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '1' },
          '50%': { transform: 'translate3d(40px,50vh,0) rotate(180deg)' },
          '90%': { opacity: '1' },
          '100%': { transform: 'translate3d(-30px,110vh,0) rotate(360deg)', opacity: '0' },
        },
        curtain: {
          '0%': { clipPath: 'inset(100% 0 0 0)' },
          '35%,65%': { clipPath: 'inset(0 0 0 0)' },
          '100%': { clipPath: 'inset(0 0 100% 0)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 1s cubic-bezier(.2,.7,.2,1) both',
        fadeIn: 'fadeIn .6s ease both',
        kenburns: 'kenburns 9s ease-out both',
        scrollLine: 'scrollLine 2.2s cubic-bezier(.6,0,.4,1) infinite',
        marqueeX: 'marqueeX var(--marquee-speed, 40s) linear infinite',
        marqueeY: 'marqueeY var(--marquee-speed, 30s) linear infinite',
        maskUp: 'maskUp 1.1s cubic-bezier(.2,.7,.2,1) both',
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 6s linear infinite',
        aurora: 'aurora 18s ease-in-out infinite',
        spinSlow: 'spinSlow 24s linear infinite',
        popIn: 'popIn 1.2s cubic-bezier(.2,.9,.25,1.15) both',
        petal: 'petal 14s linear infinite',
        curtain: 'curtain 1.3s cubic-bezier(.7,0,.2,1) both',
      },
    },
  },
  plugins: [],
};
