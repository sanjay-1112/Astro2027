import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api/ollama': {
        target: 'http://127.0.0.1:11434',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/ollama/, ''),
      },
      '/api/gemini-astro': {
        target: 'http://127.0.0.1:3001',
        changeOrigin: true,
      },
      '/api/health': {
        target: 'http://127.0.0.1:3001',
        changeOrigin: true,
      },
      '/api/track': {
        target: 'http://127.0.0.1:3001',
        changeOrigin: true,
      },
      '/api/stats': {
        target: 'http://127.0.0.1:3001',
        changeOrigin: true,
      },
      '/api/test-email': {
        target: 'http://127.0.0.1:3001',
        changeOrigin: true,
      },
      '/admin': {
        target: 'http://127.0.0.1:3001',
        changeOrigin: true,
      },
    },
  },
})
