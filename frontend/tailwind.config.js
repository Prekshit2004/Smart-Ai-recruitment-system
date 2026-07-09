/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f7ff',
          100: '#e0effe',
          200: '#bae2fd',
          300: '#7cc8fb',
          400: '#38a9f8',
          500: '#0c8de9',
          600: '#0270c9',
          700: '#0359a3',
          800: '#074c86',
          900: '#0c4070',
          950: '#08294a',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      boxShadow: {
        premium: '0 4px 20px -2px rgba(12, 141, 233, 0.05), 0 2px 10px -1px rgba(0, 0, 0, 0.03)',
        card: '0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px 0 rgba(0, 0, 0, 0.03)',
        active: '0 10px 25px -5px rgba(12, 141, 233, 0.1), 0 8px 10px -6px rgba(12, 141, 233, 0.05)',
      },
      borderRadius: {
        'card': '16px',
        'input': '10px',
      }
    },
  },
  plugins: [],
}
