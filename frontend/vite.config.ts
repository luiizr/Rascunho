import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Em desenvolvimento, o Vite repassa /api/* para o Django local.
    // Assim o navegador vê um domínio só, igual em produção na Vercel.
    proxy: {
      // changeOrigin: false mantém o Host original (localhost:5173). Assim o
      // Django vê a mesma origem do navegador e a conferência de CSRF passa,
      // como acontece em produção, onde front e API ficam no mesmo domínio.
      '/api': { target: 'http://127.0.0.1:8000', changeOrigin: false },
    },
  },
})
