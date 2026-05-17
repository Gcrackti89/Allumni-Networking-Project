/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'lpu-orange': '#f37021',
        'lpu-blue': '#0a2d5e',
      }
    },
  },
  plugins: [],
}
