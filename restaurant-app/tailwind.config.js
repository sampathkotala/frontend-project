/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  // Enable JIT mode for faster builds (default in Tailwind v3+)
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fff5f2',
          100: '#ffe5e0',
          200: '#ffd0c8',
          300: '#ffb0a3',
          400: '#ff8a75',
          500: '#FF6B35', // Main warm orange
          600: '#E63946', // Deep coral red
          700: '#C1121F', // Deep red
          800: '#9A0E17',
          900: '#7A0B12',
        },
        accent: {
          50: '#fffbf0',
          100: '#fff4d6',
          200: '#ffe8ad',
          300: '#ffd980',
          400: '#FFB627', // Warm amber
          500: '#FF9500',
          600: '#E68500',
        },
        warm: {
          50: '#faf9f7',
          100: '#f5f3f0',
          200: '#eae6e0',
          300: '#d4ccc0',
        }
      },
    },
  },
  plugins: [],
}

