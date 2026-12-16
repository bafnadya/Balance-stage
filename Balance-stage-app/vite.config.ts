import path from 'path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import { inspectAttr } from 'kimi-plugin-inspect-react'

export default defineConfig({
  base: './',
  plugins: [
    inspectAttr(),
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/icon-192.png', 'icons/icon-512.png'],
      manifest: {
        name: 'Balance Stage — кабинет учителя',
        short_name: 'Balance Stage',
        description: 'Проверка работ, аналитика успеваемости и персональная практика.',
        theme_color: '#fcfbfa',
        background_color: '#fcfbfa',
        display: 'standalone',
        lang: 'ru',
        start_url: './',
        scope: './',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,woff2,png}'],
        cleanupOutdatedCaches: true,
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.mode === 'navigate',
            handler: 'NetworkOnly',
          },
        ],
      },
    }),
  ],
  server: { port: 3000, strictPort: true },
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
  // Каталог очищается перед сборкой; это исключает гонку очистки и генерации PWA.
  build: { emptyOutDir: true },
})
