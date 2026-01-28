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
        peloton: {
          red: '#ff3347',
          black: '#000000',
          'slate-dark': '#1a1a1a',
          'slate-medium': '#2d2d2d',
          'slate-light': '#404040',
        },
      },
    },
  },
  plugins: [],
}
