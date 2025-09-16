/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'eco-bg': 'hsl(230, 10%, 95%)',
        'eco-accent': 'hsl(200, 80%, 50%)',
        'eco-primary': 'hsl(150, 60%, 40%)',
        'eco-surface': 'hsl(0, 0%, 100%)',
        'eco-text-primary': 'hsl(230, 10%, 20%)',
        'eco-text-secondary': 'hsl(230, 10%, 50%)',
      },
      borderRadius: {
        'eco-sm': '6px',
        'eco-md': '10px',
        'eco-lg': '16px',
        'eco-xl': '24px',
      },
      spacing: {
        'eco-xs': '4px',
        'eco-sm': '8px',
        'eco-md': '12px',
        'eco-lg': '16px',
        'eco-xl': '24px',
        'eco-xxl': '32px',
      },
      boxShadow: {
        'eco-card': '0 4px 12px hsla(230, 10%, 50%, 0.1)',
        'eco-modal': '0 16px 40px hsla(230, 10%, 50%, 0.15)',
      },
      animation: {
        'fade-in': 'fadeIn 0.25s cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 0.4s cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}