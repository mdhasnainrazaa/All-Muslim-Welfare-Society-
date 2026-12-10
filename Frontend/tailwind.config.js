/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          deep: '#07694F',
          dark: '#054B39',
          forest: '#087B5D',
          emerald: '#064E3B',
          night: '#0B2119',
          light: '#EEF8F2',
          subtle: '#F4FAF6',
          mint: '#E7F6EF',
          mintBorder: '#34D399',
          gold: '#C6A45C',
          goldRich: '#B08738',
          goldLight: '#FFFAF0',
          goldHover: '#96723D',
          cream: '#FBFCF7',
          warmWhite: '#FFFFFF',
          darkText: '#10261D',
          ink: '#14372C',
          secondaryText: '#476356',
          border: '#DCE8E0',
          muted: '#557366'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
        devanagari: ['"Noto Sans Devanagari"', 'Inter', 'sans-serif'],
        urdu: ['"Noto Nastaliq Urdu"', '"Noto Sans Arabic"', 'serif'],
      },
      boxShadow: {
        'subtle': '0 1px 3px 0 rgba(16, 50, 36, 0.04), 0 1px 2px -1px rgba(16, 50, 36, 0.03)',
        'card': '0 12px 36px rgba(16, 50, 36, 0.055), 0 2px 8px rgba(16, 50, 36, 0.03)',
        'elevated': '0 24px 70px rgba(24, 65, 48, 0.095), 0 4px 16px rgba(13, 67, 50, 0.05)',
        'cta': '0 10px 25px rgba(7, 105, 79, 0.18)',
      }
    },
  },
  plugins: [],
}
