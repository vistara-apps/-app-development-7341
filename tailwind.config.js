/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(150, 60%, 40%)',
        accent: 'hsl(200, 80%, 50%)',
        bg: 'hsl(230, 10%, 95%)',
        surface: 'hsl(0, 0%, 100%)',
        'text-primary': 'hsl(230, 10%, 20%)',
        'text-secondary': 'hsl(230, 10%, 50%)',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        'xxl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(230, 10%, 50%, 0.1)',
        'modal': '0 16px 40px hsla(230, 10%, 50%, 0.15)',
      },
      animation: {
        'scan': 'scan 2s ease-in-out infinite',
        'pulse-green': 'pulse-green 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        scan: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-green': {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.5 },
        },
      },
    },
  },
  plugins: [],
}