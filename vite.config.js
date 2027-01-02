import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const resumePath = path.join(__dirname, 'public', 'resume.pdf');
const hasValidResume =
  fs.existsSync(resumePath) && fs.statSync(resumePath).size > 0;

export default defineConfig({
  base: '/AS-portfolio/',
  define: {
    __HAS_RESUME__: JSON.stringify(hasValidResume),
  },
  server: {
    allowedHosts: ['as-portfolio-main-b16649f.kuberns.cloud'],
  },
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        skipWaiting: true,
        clientsClaim: true,
        cleanupOutdatedCaches: true,
        navigateFallbackDenylist: [/\.pdf$/i, /\.vcf$/i, /robots\.txt$/, /sitemap\.xml$/],
        globIgnores: ['**/CinematicWorld3D-*.js', '**/three-*.js'],
        runtimeCaching: [
          {
            urlPattern: /\/assets\/(CinematicWorld3D|three)-.*\.js$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'as-3d-engine',
              expiration: { maxEntries: 6, maxAgeSeconds: 60 * 60 * 24 * 30 },
            },
          },
        ],
      },
      includeAssets: ['profile.jpg'],
      manifest: {
        name: 'Shaik Abdul Sammed — Portfolio',
        short_name: 'AS-Portfolio',
        description:
          'B.Tech CSE student at RGUKT RK Valley building backend, security, and ML systems.',
        start_url: '/AS-portfolio/',
        scope: '/AS-portfolio/',
        theme_color: '#0A0B0D',
        background_color: '#0A0B0D',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
      },
    }),
  ],
});
