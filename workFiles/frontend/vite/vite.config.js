import { defineConfig } from 'vite'
import path from 'node:path'

export default defineConfig({
  root: path.resolve(__dirname, '../srcs'),
  publicDir: path.resolve(__dirname, 'public'),

  build: {
    outDir: path.resolve(__dirname, '../dist'),
    emptyOutDir: true,
  },

  server: {
    port: 5173,
    proxy: {
      '/upload': {
        target: 'http://127.0.0.1:5000',
        changeOrigin: true,
        secure: false,
        // Optional: log every proxied request
        configure: (proxy) => {
          proxy.on('proxyReq', (proxyReq, req) => {
            console.log('[Vite Proxy] →', req.method, req.url)
          })
          proxy.on('proxyRes', (proxyRes, req) => {
            console.log('[Vite Proxy] ←', proxyRes.statusCode, req.url)
          })
          proxy.on('error', (err) => {
            console.error('[Vite Proxy Error]', err.message)
          })
        },
      },
    },
  },
})