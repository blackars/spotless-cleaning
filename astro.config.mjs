import { defineConfig } from 'astro/config';

// GitHub Pages: https://blackars.github.io/spotless-cleaning/
// Cuando se migre al dominio real, cambiar:
//   site: 'https://spotlesssolutioncleaning.com'
//   base: ''
export default defineConfig({
  site: 'https://blackars.github.io',
  base: '/spotless-cleaning',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: {
      prefixDefaultLocale: false
    }
  }
});
