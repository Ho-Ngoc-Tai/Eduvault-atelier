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
        primary: '#3c83f6',
        'background-light': '#f5f7f8',
        'card-border': '#e7ecf4',
      },
      fontFamily: {
        display: ['Manrope', 'sans-serif'],
      },
      boxShadow: {
        'hero-btn': '0 8px 24px rgba(60, 131, 246, 0.25)',
        'card': '0 2px 8px rgba(0, 0, 0, 0.04)',
        'card-hover': '0 8px 24px rgba(0, 0, 0, 0.08)',
      },
    },
  },
  plugins: [],
};
