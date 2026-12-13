import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import fs from 'fs'
import path from 'path'

// Public base path: '/' (default, backend/Docker build) or e.g. '/archery/'
// for the static GitHub Pages build (see `npm run build:pages`)
const base = process.env.VITE_BASE_PATH || '/'

// Sport (VITE_SPORT): 'archery' (default) or 'darts'. Darts is a local mode
// build only (no backend: the backend's schema is archery's), so building it
// for the backend is refused. See src/sport/sport.ts.
const sport = process.env.VITE_SPORT || 'archery'
if (sport !== 'archery' && sport !== 'darts') {
  throw new Error(`VITE_SPORT must be 'archery' or 'darts', not '${sport}'`)
}
const isDarts = sport === 'darts'
if (isDarts && process.env.VITE_DATA_MODE !== 'local') {
  throw new Error('VITE_SPORT=darts needs VITE_DATA_MODE=local (darts has no backend)')
}

// What differs per sport in the PWA manifest and index.html. Archery's
// values are the historical ones (its index.html is not rewritten).
const branding = isDarts
  ? {
      name: 'Darts - Practice Tracker',
      shortName: 'Darts',
      description: 'Track your darts practice: free practice with an aim point, 501 and 301 with double-out, and stats.',
      themeColor: '#14532d',
    }
  : {
      name: 'AIrcherlog - Archery Score Tracker',
      shortName: 'AIrcherlog',
      description: 'Track your archery practice sessions with precision. Official World Archery target specifications.',
      themeColor: '#3b82f6',
    }

// Cache Storage is per origin too: darts' service worker caches get their own
// names (archery keeps workbox's defaults and its historical names)
const cacheName = (name: string) => (isDarts ? `aircherlog-darts-${name}` : name)

/** Darts: rewrite index.html's title, meta tags and icons (archery: no-op) */
function sportHtml(): Plugin {
  return {
    name: 'sport-html',
    transformIndexHtml: {
      // Before Vite adds the base path to the URLs
      order: 'pre',
      handler(html) {
        if (!isDarts) return html
        return html
          .replace(/<title>[^<]*<\/title>/, `<title>${branding.name}</title>`)
          .replace(/(<meta name="theme-color" content=")[^"]*"/, `$1${branding.themeColor}"`)
          .replace(/(<meta name="description" content=")[^"]*"/, `$1${branding.description}"`)
          .replace(/(<meta name="apple-mobile-web-app-title" content=")[^"]*"/, `$1${branding.shortName}"`)
          .replace(/<link rel="icon" [^>]*>/, '<link rel="icon" type="image/svg+xml" href="/favicon.svg" />')
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base,
  // Each sport has its own static files (icons) and output directory
  publicDir: isDarts ? 'public-darts' : 'public',
  define: {
    __SPORT__: JSON.stringify(sport),
  },
  resolve: {
    alias: {
      '@shared': path.resolve(__dirname, '../shared'),
    },
  },
  plugins: [
    react(),
    sportHtml(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['images/**/*', 'favicon.ico', 'favicon.svg'],

      manifest: {
        name: branding.name,
        short_name: branding.shortName,
        description: branding.description,
        theme_color: branding.themeColor,
        background_color: '#f8f9fa',
        display: 'standalone',
        orientation: 'portrait',
        scope: base,
        start_url: base,
        icons: [
          {
            src: `${base}icons/icon-72x72.png`,
            sizes: '72x72',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: `${base}icons/icon-96x96.png`,
            sizes: '96x96',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: `${base}icons/icon-128x128.png`,
            sizes: '128x128',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: `${base}icons/icon-144x144.png`,
            sizes: '144x144',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: `${base}icons/icon-152x152.png`,
            sizes: '152x152',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: `${base}icons/icon-192x192.png`,
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: `${base}icons/icon-384x384.png`,
            sizes: '384x384',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: `${base}icons/icon-512x512.png`,
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: `${base}icons/icon-512x512-maskable.png`,
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable'
          }
        ]
      },

      workbox: {
        // Darts: prefix workbox's own cache names (precache, runtime)
        ...(isDarts && { cacheId: 'aircherlog-darts' }),
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff,woff2}'],
        // Exclude large files and unnecessary assets from precaching
        globIgnores: ['**/node_modules/**', '**/dev-dist/**'],
        // The static About page (public/about/index.html) is precached and
        // served from the precache; never let the SPA fallback answer it
        navigateFallbackDenylist: [/\/about\/?(index\.html)?$/],
        // Maximum file size to precache (2MB)
        maximumFileSizeToCacheInBytes: 2 * 1024 * 1024,

        // Runtime caching strategies
        runtimeCaching: [
          {
            // API calls - Network first with fallback
            urlPattern: /^\/api\/.*/i,
            handler: 'NetworkFirst',
            options: {
              cacheName: cacheName('api-cache'),
              expiration: {
                maxEntries: 100,
                maxAgeSeconds: 60 * 60 * 24, // 24 hours
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
              networkTimeoutSeconds: 10,
            },
          },
          {
            // Profile pictures - Stale while revalidate
            urlPattern: /^\/api\/user\/profile\/picture.*/i,
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: cacheName('profile-pictures-cache'),
              expiration: {
                maxEntries: 50,
                maxAgeSeconds: 60 * 60 * 24 * 7, // 7 days
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
          {
            // Static images - Cache first
            urlPattern: /^\/images\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: cacheName('images-cache'),
              expiration: {
                maxEntries: 50,
                maxAgeSeconds: 60 * 60 * 24 * 30, // 30 days
              },
            },
          },
        ],

        // Skip waiting and claim clients immediately
        skipWaiting: true,
        clientsClaim: true,
      },

      devOptions: {
        enabled: false, // Disable SW in development for easier debugging
        type: 'module',
      },
    }),
  ],
  server: {
    host: '0.0.0.0',
    port: parseInt(process.env.PORT || '4000'),
    // Only configure HTTPS if certificates exist (dev environment)
    ...(fs.existsSync(path.resolve(__dirname, '../dev-tools/cert-management/key.pem')) && {
      https: {
        key: fs.readFileSync(path.resolve(__dirname, '../dev-tools/cert-management/key.pem')),
        cert: fs.readFileSync(path.resolve(__dirname, '../dev-tools/cert-management/cert.pem')),
      },
    }),
    proxy: {
      '/api': {
        target: process.env.VITE_API_URL || 'https://localhost:4001',
        changeOrigin: true,
        secure: false,
      },
    },
  },
  build: {
    outDir: isDarts ? 'dist-darts' : 'dist',
    sourcemap: process.env.NODE_ENV !== 'production',
    // Production optimizations
    target: 'es2020',
    minify: 'esbuild',
    cssMinify: true,
    // Code splitting configuration
    rollupOptions: {
      output: {
        // Manual chunks for better caching
        manualChunks: {
          // Vendor chunk for React and core libraries
          'react-vendor': ['react', 'react-dom'],
          // Styled components chunk
          'styled-components': ['styled-components'],
          // Utils chunk for smaller utilities
          utils: [
            './src/utils/scoring.ts',
            './src/utils/storage.ts',
            './src/utils/offlineStorage.ts',
          ],
        },
        // Naming strategy for better caching
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]',
      },
    },
    // Chunk size warnings
    chunkSizeWarningLimit: 1000,
  },
  esbuild: {
    sourcemap: process.env.NODE_ENV !== 'production',
    // Drop console logs in production
    drop: process.env.NODE_ENV === 'production' ? ['console', 'debugger'] : [],
  },
})
