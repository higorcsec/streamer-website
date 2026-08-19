/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dojo: {
          950: '#07080a',
          900: '#0d0f14',
          850: '#13161f',
          800: '#1a1e2a',
          700: '#262c3d',
          600: '#384159',
          tatame: '#e8dec8',
          tatameDark: '#2a241b',
          creme: '#f8f5ee',
          belt: '#a0522d',
          beltGlow: '#d97724',
          gold: '#e5ad35',
          goldLight: '#fed766',
        },
        arena: {
          cyan: '#00f5ff',
          cyanGlow: 'rgba(0, 245, 255, 0.4)',
          red: '#ff2d55',
          redGlow: 'rgba(255, 45, 85, 0.4)',
          purple: '#8b5cf6',
          dark: '#08090d',
          surface: '#11131a',
          border: '#1f2433',
        },
        brand: {
          spfcRed: '#e11d48',
          spfcWhite: '#ffffff',
          spfcBlack: '#111111',
          brGreen: '#009b3a',
          brYellow: '#fedf00',
        }
      },
      fontFamily: {
        display: ['"Syne"', '"Cinzel"', '"Cabinet Grotesk"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Space Mono"', 'monospace'],
        kanji: ['"Noto Serif JP"', 'serif'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 6s ease-in-out infinite',
        'float-fast': 'float 3s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        glowPulse: {
          '0%, 100%': { opacity: 0.4, transform: 'scale(1)' },
          '50%': { opacity: 0.8, transform: 'scale(1.05)' },
        }
      },
      backgroundImage: {
        'radial-gradient-dojo': 'radial-gradient(circle at 50% 30%, rgba(217, 119, 36, 0.15), transparent 70%)',
        'radial-gradient-arena': 'radial-gradient(circle at 50% 50%, rgba(0, 245, 255, 0.12), transparent 60%)',
      }
    },
  },
  plugins: [],
}
