/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        chinese: {
          red: '#C8102E',
          darkred: '#9B0C23',
          gold: '#F1C40F',
          darkgold: '#D4AC0D',
          black: '#121212',
          gray: '#1E1E1E',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      }
    }
  },
  plugins: [],
};
