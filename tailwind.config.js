/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-outfit)', 'system-ui', 'sans-serif'],
        arabic: ['var(--font-arabic)', 'Amiri', 'serif'],
        amiri: ['Amiri', 'serif'],
        scheherazade: ['Scheherazade New', 'serif'],
      },
      colors: {
        gold: {
          50:  '#fdfbf0',
          100: '#faf4d3',
          200: '#f5e89f',
          300: '#edd962',
          400: '#e3c53a',
          500: '#c9a84c',
          600: '#b8942e',
          700: '#9a7523',
          800: '#7d5d21',
          900: '#664d1f',
        },
        parchment: {
          50:  '#fdfcf7',
          100: '#f9f6eb',
          200: '#f2ecd3',
          300: '#e8ddb8',
          400: '#d9c994',
          500: '#c8b26e',
          600: '#b09354',
        },
        ink: {
          900: '#0f1117',
          800: '#161a24',
          700: '#1e2438',
          600: '#252d45',
          500: '#2d3657',
          400: '#3d4a6e',
          300: '#5a6891',
          200: '#8b9ab8',
          100: '#c4ccde',
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease forwards',
        'slide-up': 'slideUp 0.5s ease forwards',
        'shimmer': 'shimmer 1.8s ease-in-out infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp: { from: { opacity: 0, transform: 'translateY(16px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        shimmer: { '0%,100%': { opacity: 0.4 }, '50%': { opacity: 0.8 } },
        glowPulse: {
          '0%,100%': { boxShadow: '0 0 20px rgba(201,168,76,0.1)' },
          '50%': { boxShadow: '0 0 40px rgba(201,168,76,0.25)' },
        },
      },
      backgroundImage: {
        'geometric': "url('/geometric.svg')",
      }
    },
  },
  plugins: [],
}
