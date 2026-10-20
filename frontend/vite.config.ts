import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const backendEnv = loadEnv(mode, fileURLToPath(new URL('../backend', import.meta.url)), '')
  const apiTarget = process.env.API_URL || backendEnv.API_URL || `http://localhost:${process.env.PORT || backendEnv.PORT || 5000}`
  return {
    plugins: [react()],
    server: {
      proxy: {
        '/api': apiTarget,
      },
    },
    resolve: { dedupe: ['react', 'react-dom'] },
  }
})
