

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const root = dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [react()],

  base: '/',

  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        fi: resolve(root, 'fi/index.html'),
      },
    },
  },
})
