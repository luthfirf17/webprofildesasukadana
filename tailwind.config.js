/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Coklat, Cream, Hijau
        primary: {
          50: '#faf7f2',
          100: '#f3ede0',
          200: '#e6d9c0',
          300: '#d5be99',
          400: '#c4a070',
          500: '#b8895a', // Coklat utama
          600: '#a67349',
          700: '#8a5c3e',
          800: '#714c37',
          900: '#5d4030',
          950: '#312118',
        },
        cream: {
          50: '#fefdfb',
          100: '#fdf9f3',
          200: '#faf3e6',
          300: '#f5e8d3', // Cream utama
          400: '#ecd5b3',
          500: '#e0be8c',
          600: '#d4a66a',
          700: '#c08a4d',
          800: '#a07140',
          900: '#835d38',
          950: '#462f1b',
        },
        forest: {
          50: '#f3f6f3',
          100: '#e3ebe2',
          200: '#c8d7c6',
          300: '#a3bca0',
          400: '#789b74',
          500: '#567d52', // Hijau utama
          600: '#436540',
          700: '#365135',
          800: '#2d422d',
          900: '#263726',
          950: '#121d13',
        },
        // Accent colors
        accent: {
          gold: '#d4a574',
          olive: '#8b9a6b',
          sage: '#a8b5a0',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Playfair Display', 'serif'],
        body: ['Nunito', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-pattern': "linear-gradient(135deg, rgba(86, 125, 82, 0.9) 0%, rgba(184, 137, 90, 0.8) 100%)",
        'card-gradient': "linear-gradient(180deg, rgba(245, 232, 211, 0.1) 0%, rgba(245, 232, 211, 0.3) 100%)",
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(49, 33, 24, 0.08)',
        'card': '0 8px 30px rgba(49, 33, 24, 0.12)',
        'elevated': '0 20px 50px rgba(49, 33, 24, 0.15)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
