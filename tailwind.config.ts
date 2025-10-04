import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#0b0f14',
        surface: '#10151c',
        card: '#121924',
        border: '#1e293b',
        primary: '#60a5fa',
        accent: '#22d3ee',
        success: '#34d399',
        warn: '#f59e0b',
        danger: '#ef4444',
      },
      boxShadow: {
        glow: '0 0 12px rgba(96, 165, 250, 0.45)',
      },
      fontFamily: {
        sans: [
          'Inter',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
        mono: ['JetBrains Mono', 'Menlo', 'monospace'],
      },
      borderRadius: {
        xl: '1rem',
      },
      transitionTimingFunction: {
        spring: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}

export default config
