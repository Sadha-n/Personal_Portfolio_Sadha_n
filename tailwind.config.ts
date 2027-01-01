import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#050a0f',
          soft: '#09121a',
          card: '#0c1721',
          elevated: '#11202d',
        },
        amberwarm: {
          DEFAULT: '#e5914b',
          light: '#f4b172',
          deep: '#c26d29',
        },
        slatecool: {
          DEFAULT: '#183247',
          muted: '#8ea2b3',
          soft: '#c2cfd9',
        },
        cream: '#f5f1eb',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      backgroundImage: {
        'radial-amber':
          'radial-gradient(ellipse 60% 50% at 80% 20%, rgba(229, 145, 75, 0.14), transparent 70%)',
        'radial-slate':
          'radial-gradient(ellipse 60% 55% at 15% 40%, rgba(24, 50, 71, 0.42), transparent 70%)',
      },
      animation: {
        'pulse-slow': 'pulseSlow 6s ease-in-out infinite',
        'float-soft': 'floatSoft 7s ease-in-out infinite',
        'scroll-cue': 'scrollCue 2.2s ease-in-out infinite',
        'shimmer-line': 'shimmerLine 3.2s linear infinite',
      },
      keyframes: {
        pulseSlow: {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '0.85' },
        },
        floatSoft: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        scrollCue: {
          '0%': { transform: 'translateY(0)', opacity: '0.9' },
          '65%': { transform: 'translateY(10px)', opacity: '0.2' },
          '100%': { transform: 'translateY(0)', opacity: '0.9' },
        },
        shimmerLine: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
      },
      boxShadow: {
        amberGlow: '0 0 40px -10px rgba(229, 145, 75, 0.35)',
        glassCard: '0 20px 50px -24px rgba(0, 0, 0, 0.85)',
      },
    },
  },
  plugins: [],
};

export default config;
