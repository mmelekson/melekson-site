/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: '#f0c27a',
        'accent-light': '#f6d7a8',
        // Secondary text on the night background. Light enough for AA.
        muted: '#cbbfae',
        warm: {
          50: '#101412',
          100: '#1a211d',
          200: '#2c3631',
          300: '#8d8478',
          400: '#b3a89a',
          500: '#cfc4b6',
          600: '#ddd4c8',
          700: '#e7dfd4',
          800: '#f3ece3',
          900: '#f8f4ee',
        }
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
