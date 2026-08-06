/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#eef2f5',
          100: '#d4dfe8',
          200: '#a9bfd1',
          300: '#7d9fba',
          400: '#527fa3',
          500: '#455e75',
          600: '#3a5064',
          700: '#2f4252',
          800: '#243441',
          900: '#19262f',
        },
        accent: {
          50:  '#f5f0f3',
          100: '#e6d8e1',
          200: '#cdb1c3',
          300: '#b48aa5',
          400: '#9b6387',
          500: '#7d5a69',
          600: '#6a4d59',
          700: '#574049',
          800: '#443339',
          900: '#312629',
        },
        gold: {
          50:  '#fafaee',
          100: '#f2f1d2',
          200: '#e5e3a5',
          300: '#d8d578',
          400: '#cbc74b',
          500: '#bdb35d',
          600: '#a09a4f',
          700: '#837f41',
          800: '#666533',
          900: '#494b25',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Merriweather', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
