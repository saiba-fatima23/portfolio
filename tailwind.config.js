/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        space: 'rgb(var(--color-bg-primary) / <alpha-value>)',
        nebula: 'rgb(var(--color-bg-secondary) / <alpha-value>)',
        surface: 'rgb(var(--color-surface) / <alpha-value>)',
        lavender: 'rgb(var(--color-accent-primary) / <alpha-value>)',
        cosmic: 'rgb(var(--color-accent-secondary) / <alpha-value>)',
        stardust: 'rgb(var(--color-text-primary) / <alpha-value>)',
        muted: 'rgb(var(--color-text-muted) / <alpha-value>)',
        borderglow: 'rgb(var(--color-border) / <alpha-value>)',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        hologram:
          '0 0 0 1px rgba(var(--color-accent-primary), 0.22), 0 16px 48px -12px rgba(var(--color-shadow), 0.65)',
        'hologram-hover':
          '0 0 0 1px rgba(var(--color-accent-primary), 0.5), 0 0 28px -4px rgba(var(--color-accent-primary), 0.28), 0 20px 52px -12px rgba(var(--color-shadow), 0.8)',
      },
      animation: {
        'pulse-slow': 'pulse 5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
