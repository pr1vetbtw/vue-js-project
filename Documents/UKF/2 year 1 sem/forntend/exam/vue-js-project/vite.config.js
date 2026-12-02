import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  // './' makes the built site work on GitHub Pages under any repository name
  base: './',
  resolve: {
    alias: {
      // '@' means the src folder, e.g. '@/stores/habits'
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
