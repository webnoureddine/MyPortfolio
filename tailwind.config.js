/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
 theme: {
  extend: {
    colors: {
      blue: { 600: '#1D4ED8', 400: '#60A5FA' },
      orange: { 500: '#F97316', 600: '#EA580C' },
    },
  },
},
  plugins: [],
}