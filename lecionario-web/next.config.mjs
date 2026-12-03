import withPWAInit from 'next-pwa';
import { withSentryConfig } from '@sentry/nextjs';
import { buildCsp } from './csp.mjs';

const withPWA = withPWAInit({
  dest: 'public',
  register: false, // Registro manual via componente React
  skipWaiting: true,
  clientsClaim: true,
  disable: process.env.NODE_ENV === 'development',
  runtimeCaching: [
    {
      // Cache de páginas HTML - Network First (sempre tenta buscar o mais recente)
      urlPattern: ({ request }) => request.mode === 'navigate',
      handler: 'NetworkFirst',
      options: {
        cacheName: 'pages-cache',
        expiration: {
          maxEntries: 32,
          maxAgeSeconds: 24 * 60 * 60, // 24 horas
        },
      },
    },
    {
      // Cache de API LectServe - Cache First (dados mudam raramente)
      urlPattern: /^https:\/\/.*lectserve.*/i,
      handler: 'CacheFirst',
      options: {
        cacheName: 'lectserve-cache',
        expiration: {
          maxEntries: 100,
          maxAgeSeconds: 24 * 60 * 60, // 24 horas
        },
      },
    },
    {
      // Cache de fontes - Cache First
      urlPattern: /\.(?:woff|woff2|ttf|otf|eot)$/i,
      handler: 'CacheFirst',
      options: {
        cacheName: 'fonts-cache',
        expiration: {
          maxEntries: 20,
          maxAgeSeconds: 365 * 24 * 60 * 60, // 1 ano
        },
      },
    },
    {
      // Cache de imagens - Cache First
      urlPattern: /\.(?:jpg|jpeg|gif|png|svg|ico|webp)$/i,
      handler: 'CacheFirst',
      options: {
        cacheName: 'images-cache',
        expiration: {
          maxEntries: 64,
          maxAgeSeconds: 30 * 24 * 60 * 60, // 30 dias
        },
      },
    },
    {
      // Cache de devocionais diários - Stale While Revalidate (suporte offline PWA)
      urlPattern: /\/api\/devocional/i,
      handler: 'StaleWhileRevalidate',
      options: {
        cacheName: 'devocional-api-cache',
        expiration: {
          maxEntries: 90,
          maxAgeSeconds: 7 * 24 * 60 * 60, // 7 dias
        },
      },
    },
    {
      // Cache de assets estáticos (JS/CSS) - Stale While Revalidate
      urlPattern: /\.(?:js|css)$/i,
      handler: 'StaleWhileRevalidate',
      options: {
        cacheName: 'static-assets-cache',
        expiration: {
          maxEntries: 64,
          maxAgeSeconds: 7 * 24 * 60 * 60, // 7 dias
        },
      },
    },
  ],
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'standalone',
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Content-Security-Policy', value: buildCsp() },
        ],
      },
      {
        source: '/_next/static/(.*)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
};

export default withSentryConfig(withPWA(nextConfig), {
  // Upload de source maps em silêncio — evita logs verbosos no build do CI.
  silent: true,
  // Desabilita o Sentry CLI no build local (sem SENTRY_AUTH_TOKEN definido).
  // Em produção/CI, definir SENTRY_AUTH_TOKEN no ambiente do runner pra ativar.
  disableClientWebpackPlugin: !process.env.SENTRY_AUTH_TOKEN,
  disableServerWebpackPlugin: !process.env.SENTRY_AUTH_TOKEN,
});
