import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { renderRadarVitePlugin } from '../src/plugin'

export default defineConfig({
  plugins: [
    react(),
    renderRadarVitePlugin({
      enabled: true,
    }),
  ],
})