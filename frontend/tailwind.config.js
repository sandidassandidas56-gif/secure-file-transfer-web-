/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif']
      },
      colors: {
        neon: {
          200: '#fecaca',
          400: '#ff7a7a',
          500: '#ff2d2d',
          600: '#e11d48'
        },
        electric: {
          200: '#bae6fd',
          400: '#7dd3fc',
          500: '#38bdf8',
          600: '#0ea5e9'
        },
        halo: {
          200: '#e9d5ff',
          400: '#c084fc',
          500: '#a855f7',
          600: '#8b5cf6'
        },
        cyber: {
          900: '#0a0d18',
          800: '#111827',
          700: '#1b2230'
        }
      },
      boxShadow: {
        glow: '0 0 26px rgba(255, 45, 45, 0.35)'
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: 0.6 },
          '50%': { opacity: 1 }
        }
      },
      animation: {
        pulseGlow: 'pulseGlow 3s ease-in-out infinite'
      }
    }
  },
  plugins: []
};
