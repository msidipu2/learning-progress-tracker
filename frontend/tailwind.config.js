/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkTeal: {
          950: '#03141B',
          900: '#062C38', // Exact swatch color requested by user
          800: '#093B4B',
          700: '#0C4A5E',
          600: '#0F5B73',
          500: '#1480A0',
        }
      }
    },
  },
  plugins: [],
}
