import type { Config } from 'tailwindcss'
import animate from 'tailwindcss-animate'

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1.25rem', sm: '1.5rem', lg: '2rem' },
      screens: { '2xl': '1280px' },
    },
    extend: {
      colors: {
        bg: 'hsl(var(--bg))',
        surface: 'hsl(var(--surface))',
        'surface-light': 'hsl(var(--surface-light))',
        text: 'hsl(var(--text))',
        muted: 'hsl(var(--muted))',
        stroke: 'hsl(var(--stroke))',
        quad: {
          red: 'hsl(var(--quadrangular-red))',
          yellow: 'hsl(var(--quadrangular-yellow))',
          blue: 'hsl(var(--quadrangular-blue))',
          purple: 'hsl(var(--quadrangular-purple))',
        },
      },
      fontFamily: {
        body: ['var(--font-body)'],
        display: ['var(--font-display)'],
      },
      screens: {
        xs: '375px',
      },
      backgroundImage: {
        'quad-gradient':
          'linear-gradient(90deg, #df3f4f 0%, #eabf36 33%, #328dc1 66%, #7650a3 100%)',
        'quad-gradient-soft':
          'linear-gradient(90deg, rgba(223,63,79,.5) 0%, rgba(234,191,54,.5) 33%, rgba(50,141,193,.5) 66%, rgba(118,80,163,.5) 100%)',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        'scroll-line': {
          '0%': { transform: 'scaleY(0)', transformOrigin: 'top' },
          '45%': { transform: 'scaleY(1)', transformOrigin: 'top' },
          '55%': { transform: 'scaleY(1)', transformOrigin: 'bottom' },
          '100%': { transform: 'scaleY(0)', transformOrigin: 'bottom' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        'scroll-line': 'scroll-line 2.4s ease-in-out infinite',
        'fade-up': 'fade-up .6s ease-out both',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [animate],
}

export default config
