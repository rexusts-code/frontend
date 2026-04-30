import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'https://automatic-engine-69jrq7r9vxr9h5645-8000.app.github.dev',
        changeOrigin: true,
      },
      '/storage': {
        target: 'https://automatic-engine-69jrq7r9vxr9h5645-8000.app.github.dev',
        changeOrigin: true,
      },
    },
  },
})
