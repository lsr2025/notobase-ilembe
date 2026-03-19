/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-green': '#10b981', // For Green Tier (>90)
        'brand-amber': '#f59e0b', // For Amber Tier (70-90)
        'brand-red': '#ef4444',   // For Red Tier (<70)
      }
    },
  },
  plugins: [],
}
