/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: {
    colors: { chai: { cream: '#f4e7ce', paper: '#fff8eb', brown: '#3b2418', orange: '#c96b32', sage: '#69765a', ink: '#211c18' } },
    fontFamily: { display: ['Bree Serif', 'serif'], sans: ['DM Sans', 'sans-serif'], hand: ['Kalam', 'cursive'] },
    boxShadow: { warm: '0 18px 50px rgba(59,36,24,.12)' }
  }},
  plugins: []
}