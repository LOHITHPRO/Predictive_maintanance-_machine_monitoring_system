/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        industrial: {
          dark: '#0a0e27',
          darker: '#050811',
          blue: '#0066ff',
          'blue-light': '#3399ff',
          'blue-dark': '#0052cc',
        }
      }
    },
  },
  plugins: [],
}





