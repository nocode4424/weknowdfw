/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'primary-blue': '#3B4A6B',
        'slate-blue': '#3B4A6B',
        'warm-beige': '#D8CAB8',
        'olive-green': '#5A7D6B',
        'copper-gold': '#C58C47',
        'cream': '#FAF8F2',
      },
    },
  },
  plugins: [],
};
