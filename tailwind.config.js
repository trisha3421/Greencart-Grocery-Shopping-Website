/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
     "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}", // Adjust based on your project structure
  ],
  theme: {
    extend: {
      colors: {
        primary: '#4fbf8b',
        'primary-dull': '#44ae7c'
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'] // Makes Outfit the default font
      }
    },
  },
  plugins: [],
}
