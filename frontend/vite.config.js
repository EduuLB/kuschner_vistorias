import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
  server: {
    // Em desenvolvimento, repassa a API e as imagens do laudo para o backend Express.
    proxy: {
      '/api': 'http://localhost:3000',
      '/laudo': 'http://localhost:3000',
    },
  },
})
