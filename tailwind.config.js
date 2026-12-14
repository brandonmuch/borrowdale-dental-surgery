/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx,js,jsx}', './components/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        dental: {
          50: '#F1F8FB',
          100: '#E3F0F5',
          200: '#C8E1EB',
          300: '#9CCBDD',
          500: '#24779A',
          600: '#176B91',
          700: '#155776',
          800: '#123F56',
          900: '#102F40'
        }
      },
      fontFamily: {
        sans: ['Manrope', 'Inter', 'Avenir Next', 'Segoe UI', 'Arial', 'sans-serif']
      }
    }
  },
  plugins: []
};
