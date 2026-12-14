// @ts-check
import { defineConfig } from 'astro/config';

// Publicado no repositório Eliassena06.github.io, servido na raiz do domínio.
// Se publicar num repositório com outro nome, defina também `base: '/nome-do-repo'`.
export default defineConfig({
  site: 'https://eliassena06.github.io',
  compressHTML: true,
});
