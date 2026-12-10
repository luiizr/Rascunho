import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Em desenvolvimento, o Vite repassa /api/* para o Django local.
    // Assim o navegador vê um domínio só, igual em produção na Vercel.
    proxy: {
      '/api': 'http://127.0.0.1:8000',
    },
  },
})
