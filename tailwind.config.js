/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#090a0f',
          darker: '#050608',
          card: '#11131a',
          cardHover: '#161922',
          border: '#1f2433',
          blue: '#2563eb',
          blueHover: '#1d4ed8',
          blueLight: '#3b82f6',
          blueGlow: 'rgba(37, 99, 235, 0.35)',
          red: '#ef4444',
          redHover: '#dc2626',
          redLight: '#f87171',
          redGlow: 'rgba(239, 68, 68, 0.35)',
        }
      },
      keyframes: {
        'drive-across': {
          '0%': { transform: 'translateX(-120%) scaleX(1)' },
          '100%': { transform: 'translateX(120vw) scaleX(1)' }
        },
        'pulse-subtle': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.03)' }
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' }
        }
      },
      animation: {
        'drive-across': 'drive-across 1.1s cubic-bezier(0.4, 0, 0.2, 1) forwards',
        'pulse-subtle': 'pulse-subtle 3s ease-in-out infinite',
        'float': 'float 4s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
