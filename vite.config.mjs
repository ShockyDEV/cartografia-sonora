import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  // Relative paths in the build, so that it also works from a subfolder of
  // a server (a staging address, for instance) without touching anything.
  base: './',
  server: { port: 8090, strictPort: true },
  test: { include: ['tests/**/*.test.js'] },
})
