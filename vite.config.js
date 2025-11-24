import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
    react()
  ],
  server: {
    proxy: {
      '/api': {
        target: '${import.meta.env.VITE_API_URL}', // your backend server
        changeOrigin: true,
        secure: false,
      },
    },
  },
})
