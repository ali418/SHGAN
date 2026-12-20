/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        nile: {
          DEFAULT: '#164473',
          dark: '#0F3052',
          light: '#245B93',
          50: '#EEF4FA',
        },
        plum: {
          DEFAULT: '#70405F',
          dark: '#522C45',
          50: '#F6EEF3',
        },
        earth: {
          DEFAULT: '#687C50',
          dark: '#4D5E3A',
          50: '#F1F5EC',
        },
        terracotta: {
          DEFAULT: '#B66B4F',
          dark: '#8F4E36',
          50: '#FAF1ED',
        },
        gold: {
          DEFAULT: '#D5AC57',
          dark: '#A88130',
          50: '#FBF6E9',
        },
        ivory: {
          DEFAULT: '#F5EFE4',
          light: '#FAF7F1',
          dark: '#E9DFCE',
        },
      },
      fontFamily: {
        arabic: ['"IBM Plex Sans Arabic"', 'Arial', 'sans-serif'],
        headingEn: ['"Montserrat"', 'Arial', 'sans-serif'],
        bodyEn: ['"Open Sans"', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
