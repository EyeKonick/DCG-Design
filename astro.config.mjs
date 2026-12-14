// @ts-check
import { defineConfig } from 'astro/config';

// Demo site: `site` stays on this reserved, never-resolving domain.
// At launch the seo-launch skill sets the client's real domain and adds @astrojs/sitemap.
export default defineConfig({
  site: 'https://example.invalid',
  output: 'static',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'always' },
  image: { responsiveStyles: false },
  devToolbar: { enabled: false },
});
