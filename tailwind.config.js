/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#6C63FF',
          secondary: '#8B5CF6',
          accent: '#FF6B6B',
          success: '#22C55E',
          warning: '#F59E0B',
        },
      },
      borderRadius: {
        '20': '20px',
        'xl': '1rem',
        '2xl': '1.25rem',
        '3xl': '1.5rem',
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'Satoshi', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
