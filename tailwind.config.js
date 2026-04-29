/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#1E325A',
          80: 'rgba(30, 50, 90, 0.8)',
          60: 'rgba(30, 50, 90, 0.6)',
          10: 'rgba(30, 50, 90, 0.1)',
          5: 'rgba(30, 50, 90, 0.05)',
        }
      },
      fontFamily: {
        helvetica: ["Helvetica Regular", "sans-serif"],
      },
    },
  },
  plugins: [],
}
