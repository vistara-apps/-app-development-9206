/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(200, 80%, 50%)',
        accent: 'hsl(45, 90%, 55%)',
        bg: 'hsl(210, 30%, 15%)',
        surface: 'hsl(210, 30%, 20%)',
        text: 'hsl(0, 0%, 95%)',
        'text-muted': 'hsl(0, 0%, 75%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'full': '9999px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '20px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.15)',
        'focus': '0 0 0 3px hsl(45, 90%, 55%)',
      },
      animation: {
        'tile-fall': 'tileFall 2s linear',
        'pulse-glow': 'pulseGlow 0.15s ease-out',
      },
      keyframes: {
        tileFall: {
          '0%': { transform: 'translateY(-100vh)' },
          '100%': { transform: 'translateY(100vh)' }
        },
        pulseGlow: {
          '0%': { boxShadow: '0 0 0 0 hsl(45, 90%, 55%)' },
          '100%': { boxShadow: '0 0 0 20px transparent' }
        }
      }
    },
  },
  plugins: [],
}