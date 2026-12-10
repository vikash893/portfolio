/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        obsidian: {
          950: '#040605',
          900: '#080C0A',
          850: '#0D1410',
          800: '#131D18',
          700: '#1D2C24',
        },
        signal: {
          50: '#ECFDF5',
          100: '#D1FAE5',
          200: '#A7F3D0',
          300: '#6EE7B7',
          400: '#34D399',
          500: '#10B981',
          600: '#059669',
          700: '#047857',
          800: '#065F46',
          900: '#064E3B',
          neon: '#22C55E',
        },
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 6s ease-in-out infinite',
        'float-3d': 'float3d 7s ease-in-out infinite',
        'spin-slow': 'spin 18s linear infinite',
        'cube-spin': 'cubeSpin 16s linear infinite',
        shimmer: 'shimmer 2.8s linear infinite',
        fadeIn: 'fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        float3d: {
          '0%, 100%': { transform: 'translate3d(0, 0px, 0) rotateX(0deg) rotateY(0deg)' },
          '50%': { transform: 'translate3d(0, -12px, 18px) rotateX(3deg) rotateY(-4deg)' },
        },
        cubeSpin: {
          '0%': { transform: 'rotateX(15deg) rotateY(0deg)' },
          '100%': { transform: 'rotateX(15deg) rotateY(360deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translate3d(0, 12px, -20px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'translate3d(0, 0, 0) scale(1)' },
        },
      },
    },
  },
  plugins: [],
};
