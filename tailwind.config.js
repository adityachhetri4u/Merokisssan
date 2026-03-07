/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        leaf: {
          50: '#e8fcff',
          100: '#cbf8ff',
          200: '#95f0ff',
          300: '#5de7ff',
          400: '#21d8ff',
          500: '#00b9e9',
          600: '#0089b5',
          700: '#006b90',
          800: '#0b4f72',
          900: '#083755'
        },
        earth: {
          100: '#fff1df',
          200: '#ffd8ab',
          300: '#ffb96f',
          700: '#ff8c2b'
        }
      }
    },
  },
  plugins: [],
};
