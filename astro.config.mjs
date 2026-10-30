import { defineConfig } from 'astro/config';

// Versão de teste: GitHub Pages em /aquacenter. Para o domínio definitivo,
// basta SITE_URL=https://aquacentervilaguilherme.com.br BASE_PATH=/ e STAGING=false.
const site = process.env.SITE_URL ?? 'https://idesantos.github.io';
const base = (process.env.BASE_PATH ?? '/aquacenter').replace(/\/$/, '');

// URLs antigas do WordPress que mudaram de lugar.
const antigas = {
  '/horairos/': '/horarios/',
  '/estrela/': '/metodo/#estrela',
  '/tartaruguinha/': '/metodo/#tartaruguinha',
  '/polvo/': '/metodo/#polvo',
  '/peixe/': '/metodo/#peixe',
  '/leaomarinho/': '/metodo/#leaomarinho',
  '/tubarao/': '/metodo/#tubarao',
  '/golfinho/': '/metodo/#golfinho',
  '/freepass/': '/contato/',
};

export default defineConfig({
  site,
  base: base || '/',
  trailingSlash: 'always',
  redirects: Object.fromEntries(Object.entries(antigas).map(([de, para]) => [de, `${base}${para}`])),
  devToolbar: { enabled: false },
});
