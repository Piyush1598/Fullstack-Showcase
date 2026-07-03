/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#14181c',
        paper: '#f4f5f2',
        teal: '#1f6f5c',
        brass: '#c08a28',
        mist: '#dfe3de',
      },
      fontFamily: {
        display: ['"Zilla Slab"', 'ui-serif', 'Georgia', 'serif'],
        body: ['"Work Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
