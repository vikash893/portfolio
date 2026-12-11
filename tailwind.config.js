/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Space Grotesk"', '"Inter"', 'system-ui', 'sans-serif'],
        hand: ['"Caveat"', 'cursive'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        void: {
          DEFAULT: '#080B12',
          secondary: '#0D111B',
          elevated: '#111827',
        },
        electric: {
          DEFAULT: '#477BFF',
          soft: 'rgba(71, 123, 255, 0.18)',
        },
        neon: {
          DEFAULT: '#20D9A0',
          soft: 'rgba(32, 217, 160, 0.12)',
        },
        cyanflow: {
          DEFAULT: '#56D9FF',
        },
        ink: {
          primary: '#F4F7FF',
          secondary: '#A1AABC',
          muted: '#667085',
        },
      },
      animation: {
        'pulse-slow': 'pulse 4.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 7s ease-in-out infinite',
        'orb-drift': 'orbDrift 22s ease-in-out infinite',
        'orb-drift-slow': 'orbDriftSlow 28s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        orbDrift: {
          '0%, 100%': { transform: 'translate3d(0px, 0px, 0) scale(1)' },
          '50%': { transform: 'translate3d(36px, -28px, 0) scale(1.06)' },
        },
        orbDriftSlow: {
          '0%, 100%': { transform: 'translate3d(0px, 0px, 0) scale(1)' },
          '50%': { transform: 'translate3d(-32px, 24px, 0) scale(1.05)' },
        },
      },
    },
  },
  plugins: [],
};
