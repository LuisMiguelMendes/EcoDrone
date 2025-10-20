/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'eco-dark': '#1B4332',
        'eco-medium': '#2D6A4F',
        'eco-light': '#95D5B2',
        'eco-bg': '#F0FFF4',
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
