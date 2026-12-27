/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#05060f',
        ink: '#eef0ff',
        'ink-soft': '#c3c7e8',
        muted: '#959abf',
        line: '#272b52',
        cobalt: {
          DEFAULT: '#8b8cff',
          dark: '#5eead4'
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
