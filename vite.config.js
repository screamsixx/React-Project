import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  
  // 👇 AGREGA ESTE BLOQUE COMPLETO 👇
  server: {
    watch: {
      usePolling: true,
    },
  },
})