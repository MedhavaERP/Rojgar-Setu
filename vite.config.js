import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run build` makes the website. `npm run build:single` makes one HTML file that opens by double-click.
export default defineConfig(({ mode }) => ({
  base: './',
  server: { host: '0.0.0.0', port: 5173, allowedHosts: true },
  plugins: [react(), { name: 'site-url', transformIndexHtml: (html) => html.replace('%SITE_URL%', process.env.SITE_URL || './') }, mode === 'single' && viteSingleFile()],
  // Link previews need the full address, which the deploy script passes in.
  define: { __SINGLE__: mode === 'single' },
  build: mode === 'single' ? { outDir: 'dist-single', copyPublicDir: false, assetsInlineLimit: 1e8 } : {},
}));
