/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Tajawal', 'system-ui', 'sans-serif'],
      },
      colors: {
        olive: {
          50: '#f5f7f2',
          100: '#e8ede1',
          200: '#d2ddc5',
          300: '#adc29c',
          400: '#86a474',
          500: '#668457',
          600: '#4d6941',
          700: '#3d5335',
          800: '#33442e',
          900: '#2c3a28'
        },
        sand: {
          50: '#fdfbf7',
          100: '#f7f0e4',
          200: '#ead9bd',
          300: '#d8bd91',
          400: '#c89f67',
          500: '#b8874a',
          600: '#9d6d3d',
          700: '#7e5334',
          800: '#69442f',
          900: '#583a2b'
        }
      },
      boxShadow: {
        soft: '0 20px 60px rgba(51, 68, 46, 0.12)'
      }
    }
  },
  plugins: []
};
