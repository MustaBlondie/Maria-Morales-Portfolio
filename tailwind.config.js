/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Backgrounds
        'bg-dark': '#111314',
        'bg-light': '#E4D6D6',

        // Textos principales
        'text-dark': '#F8B6BA',
        'text-light': '#111314',

        // Textos secundarios
        'text-secondary-dark': '#F6DCDE',
        'text-secondary-light': '#000000',

        // Bordes
        'border-dark': '#111314',
        'border-light': '#CC9DA0',

        // Botones Backgrounds y bordes
        'btn-bg-dark': '#F8B6BA',
        'btn-bg-light': '#111314',
        'btn-border-dark': '#F8B6BA',
        'btn-border-light': '#111314',

        // background rectangule hero image
        'bg-hero-recta': '#98585C',
      },
      fontFamily: {
        roboto: ['Roboto Slab', 'serif'],
        hand: ['Just Another Hand', 'cursive'],
      },
      screens: {
        900: '900px', //
      },
    },
  },
  plugins: [],
}
