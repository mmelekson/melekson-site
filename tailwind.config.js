/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: '#7c2f24',
        'accent-light': '#9a4334',
        // Secondary text. Dark enough for AA on the paper background.
        muted: '#4a4038',
        warm: {
          50: '#f4efe6',
          100: '#e8e0d2',
          200: '#d8ccb8',
          300: '#c4b49a',
          400: '#a08b74',
          500: '#7d6a58',
          600: '#5c5046',
          700: '#3c342e',
          800: '#241f1b',
          900: '#14110e',
        }
      },
      fontFamily: {
        heading: ['"Instrument Serif"', 'Georgia', 'serif'],
        body: ['"Source Sans 3"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
