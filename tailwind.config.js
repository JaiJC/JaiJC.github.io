/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#fafaf9',
        text: {
          primary: '#292524',
          secondary: '#78716c'
        },
        accent: {
          DEFAULT: '#FF0000',
          hover: '#E0E0E0'
        },
        border: '#E5E5E5'
      },
      fontFamily: {
        sans: ['Georgia', 'serif'],
        serif: ['Georgia', 'serif'],
        mono: ['Georgia', 'serif'],
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
      }
    },
  },
  plugins: [],
}