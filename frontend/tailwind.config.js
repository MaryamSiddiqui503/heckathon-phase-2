/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'light-blue': '#4682B4',      // Primary blue
        'half-white': '#F5F5DC',      // Background
        'light-brown': '#A0522D',     // Cards/borders
        'light-green': '#90EE90',     // Success/completed
      },
    },
  },
  plugins: [],
}