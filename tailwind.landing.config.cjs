




  /** @type {import('tailwindcss').Config} */
  const defaultTheme = require('tailwindcss/defaultTheme');
module.exports = {
  content: [
    './src/pages/new-product-landing.astro',
    './src/layouts/Landing.astro',
    './src/components/landing/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}',
  ],
  theme: {
    extend: {
      colors: {
        'black': '#000000',
        'white': '#FFFFFF',
        'green': '#2B6F4A',
        'yellow': '#FDFBE5',
        'orange': '#D68C43'
      },
      fontFamily: {
        "sans": ['Open Sans', 'sans-serif'],
        "condensed": ['Encode Sans Condensed', 'serif']
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px'
      },
      backgroundImage: {
        'header': "url('../assets/gente-viendo-un-concierto-de-musica-en-la-naturaleza.jpg')",
        'cta': "url('../assets/grupo-de-chicas-pasandoselo-bien-en-un-concierto.jpg');"
      },

      
    },
  },
  plugins: [],
};  