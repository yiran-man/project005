/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#C20C0C',
        'primary-dark': '#A00808',
        'dark-bg': '#1a1a1a',
        'dark-bg-2': '#242424',
        'dark-bg-3': '#2c2c2c',
        'text-light': '#e0e0e0',
        'text-secondary': '#999999',
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
