/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        // Couleurs du logo DMB
        'dmb-gold': {
          50: '#FFFBEB',
          100: '#FFF3C4',
          200: '#FFE68C',
          300: '#FFD654',
          400: '#FFC62B',
          500: '#F5B841', // Couleur principale du logo
          600: '#E5A841',
          700: '#D4981F',
          800: '#B8841A',
          900: '#8B6414',
        },
        'dmb-dark': {
          50: '#F5F5F5',
          100: '#E5E5E5',
          200: '#CCCCCC',
          300: '#999999',
          400: '#666666',
          500: '#404040',
          600: '#2D2D2D',
          700: '#1A1A1A', // Noir du logo
          800: '#0D0D0D',
          900: '#000000',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
