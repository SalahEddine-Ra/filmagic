/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",  // Correct - uses class-based dark mode
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"  // Ensure this includes all your components
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
