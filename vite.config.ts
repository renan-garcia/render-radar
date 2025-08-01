import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

export default defineConfig({
  plugins: [
    react(),
    dts({
      insertTypesEntry: true,
    }),
  ],
  build: {
    lib: {
      entry: {
        index: 'src/index.ts',
        'plugin/index': 'src/plugin/index.ts',
      },
      name: 'RenderRadar',
      formats: ['es'],
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'vite'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
          vite: 'vite',
        },
      },
    },
  },
})