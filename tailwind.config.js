/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#FAF7F0',
        canvasMuted: '#F4EFE6',
        canvasBorder: '#E2DBD0',
        deepNavy: '#111827',
        iitMaroon: '#801818',
        iitGold: '#C59B27',
      },
      fontFamily: {
        heading1: ['"Font 1"', '"Rozha One"', '"Noto Serif Devanagari"', 'serif'],
        heading2: ['"Font 2"', '"Yatra One"', '"Mukta"', '"Noto Sans Devanagari"', 'sans-serif'],
        matter: ['"Font 3"', '"Mukta"', '"Noto Sans Devanagari"', 'sans-serif'],
        amsAasmi: ['"AMS Aasmi"', '"Mukta"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

