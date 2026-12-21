import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173,
    proxy: {
      '/books': 'http://127.0.0.1:8000',
      '/records': 'http://127.0.0.1:8000',
      '/borrow': 'http://127.0.0.1:8000',
      '/return': 'http://127.0.0.1:8000'
    }
  }
})