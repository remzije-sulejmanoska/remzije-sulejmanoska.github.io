/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F7F7F5',
        ink: '#1A1A2E',
        'ink-soft': '#4A4A5C',
        muted: '#6B6B7A',
        line: '#E2E2DE',
        cobalt: {
          DEFAULT: '#3454D1',
          dark: '#26409E'
        }
      },
      fontFamily: {
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
        sans: ['"Work Sans"', 'sans-serif']
      },
      maxWidth: {
        prose: '42rem'
      }
    }
  },
  plugins: []
};
