import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    port: 3000,
    strictPort: false, // If port 3000 is taken, Vite will try the next available port
  },
})
