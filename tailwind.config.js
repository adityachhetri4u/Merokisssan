/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        leaf: {
          50: '#f2faf3',
          100: '#ddf3df',
          200: '#bee8c2',
          300: '#95d99d',
          400: '#62be6f',
          500: '#3e9f4d',
          600: '#2f7f3c',
          700: '#286532',
          800: '#24512b',
          900: '#1f4325'
        },
        earth: {
          100: '#f7f1e7',
          200: '#ebdfcb',
          300: '#ddc7a6',
          700: '#8a5a30'
        }
      }
    },
  },
  plugins: [],
};
