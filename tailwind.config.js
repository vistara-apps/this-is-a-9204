/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 10%, 4%)',
        text: 'hsl(0, 0%, 98%)',
        textMuted: 'hsl(240, 5%, 65%)',
        primary: 'hsl(262, 83%, 58%)',
        primaryHover: 'hsl(262, 83%, 52%)',
        accent: 'hsl(178, 78%, 57%)',
        surface: 'hsl(240, 6%, 10%)',
        surfaceHover: 'hsl(240, 6%, 14%)',
        border: 'hsl(240, 4%, 16%)',
        success: 'hsl(142, 76%, 36%)',
        warning: 'hsl(38, 92%, 50%)',
        error: 'hsl(0, 72%, 51%)',
      },
      spacing: {
        '2xl': '48px',
        'xl': '32px',
        'lg': '24px',
        'md': '16px',
        'sm': '8px',
        'xs': '4px',
      },
      borderRadius: {
        'xl': '20px',
        'lg': '16px',
        'md': '12px',
        'sm': '8px',
      },
      boxShadow: {
        'card': '0 8px 32px hsla(262, 83%, 58%, 0.12)',
        'card-hover': '0 12px 48px hsla(262, 83%, 58%, 0.18)',
        'glow': '0 0 24px hsla(178, 78%, 57%, 0.4)',
      },
      animation: {
        'fade-in': 'fadeIn 250ms ease-in',
        'scale-in': 'scaleIn 250ms ease-out',
        'slide-up': 'slideUp 400ms cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}