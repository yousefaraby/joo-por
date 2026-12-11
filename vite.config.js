import { resolve } from 'node:path';
import { defineConfig, loadEnv, normalizePath } from 'vite';
import react from '@vitejs/plugin-react';
import { createContactApi } from './server/contact-api.js';

// Absolute site URL for the Open Graph / canonical tags in index.html.
// Set SITE_URL to use a custom domain; on Vercel it falls back to the project's production domain.
function siteUrl(env) {
  const url = env.SITE_URL
    || (env.VERCEL_PROJECT_PRODUCTION_URL && `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`)
    || '';
  return url.replace(/\/+$/, '');
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), ['DATABASE_URL', 'PORTFOLIO_DATA_DIR', 'SITE_URL', 'VERCEL_PROJECT_PRODUCTION_URL']);
  const site = siteUrl(env);
  const dataDirectory = normalizePath(resolve(env.PORTFOLIO_DATA_DIR || '.portfolio-data'));

  function mountContactApi(server, directory) {
    const contact = createContactApi({
      databaseUrl: env.DATABASE_URL,
      dataDir: env.PORTFOLIO_DATA_DIR || `.portfolio-data/${directory}`,
    });
    server.middlewares.use('/api', contact.api);
    server.httpServer?.once('close', () => {
      contact.close().catch(() => console.error('Could not close the portfolio database.'));
    });
  }

  return {
    plugins: [
      react(),
      {
        name: 'portfolio-site-url',
        transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', site),
      },
      {
        name: 'portfolio-contact-api',
        configureServer(server) { mountContactApi(server, 'dev'); },
        configurePreviewServer(server) { mountContactApi(server, 'preview'); },
      },
    ],
    server: {
      fs: {
        deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.portfolio-data/**', `${dataDirectory}/**`],
      },
    },
  };
});
