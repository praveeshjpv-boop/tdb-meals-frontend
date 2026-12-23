/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FAF6EE',
          100: '#F5EFE3',
        },
        surface: '#FFFDF9',
        sandalwood: {
          100: '#F2EAE0',
          200: '#DFD3C3',
          300: '#C8B8A2',
        },
        maroon: {
          50: '#F9EFF0',
          100: '#F0D8DB',
          600: '#8F2634',
          700: '#7A1F2B',
          800: '#5E1620',
          900: '#451018',
        },
        gold: {
          50: '#F6EED9',
          200: '#E5CFA0',
          500: '#B8862B',
          700: '#755110',
        },
        leaf: {
          50: '#EAF4EE',
          200: '#BBDAC7',
          700: '#1F5E3B',
        },
        kumkum: {
          50: '#FBEAEA',
          200: '#E9BEBE',
          700: '#9E2121',
        },
        ink: {
          900: '#241C18',
          700: '#42352E',
          600: '#5A4A42',
          500: '#6E615A',
        },
      },
      fontFamily: {
        display: [
          '"Lora"',
          '"Noto Sans Malayalam"',
          '"Noto Sans Tamil"',
          '"Noto Sans Devanagari"',
          'Georgia',
          'Cambria',
          'serif',
        ],
        sans: [
          '"Plus Jakarta Sans"',
          '"Noto Sans Malayalam"',
          '"Noto Sans Tamil"',
          '"Noto Sans Devanagari"',
          'system-ui',
          '-apple-system',
          'sans-serif',
        ],
      },
      boxShadow: {
        card: '0 1px 2px rgba(36, 28, 24, 0.05), 0 4px 12px rgba(36, 28, 24, 0.04)',
        elevated: '0 10px 30px rgba(36, 28, 24, 0.12)',
      },
    },
  },
  plugins: [],
};
