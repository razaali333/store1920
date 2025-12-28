/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#faf7f2',
          100: '#f5efe5',
          200: '#e8dac6',
          300: '#d9c19f',
          400: '#c9a775',
          500: '#b8894e',
          600: '#a77342',
          700: '#8b5d39',
          800: '#714c33',
          900: '#5d3f2b',
        },
        dark: {
          50: '#f6f6f7',
          100: '#e1e3e5',
          200: '#c3c6cc',
          300: '#9ea3ab',
          400: '#7a8089',
          500: '#5f646e',
          600: '#4a4d56',
          700: '#3d4047',
          800: '#2d2f35',
          900: '#1a1b1f',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}
