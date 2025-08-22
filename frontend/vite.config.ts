// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Add this proxy configuration
    proxy: {
      // String shorthand for simple cases: '/api' -> 'http://localhost:3000/api'
      '/api': {
        target: 'http://localhost:3000', // Your NestJS server
        changeOrigin: true,
        // Rewrite the path: '/api/health' -> '/health'
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
})