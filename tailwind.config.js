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
        primary: {
          light: '#9F62ED',
          DEFAULT: '#9F62ED',
          dark: '#7D4ABC',
        },
        secondary: {
          light: '#E95BEC',
          DEFAULT: '#CA90ED',
          dark: '#9777C0',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        instrument: ['Instrument Sans', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

