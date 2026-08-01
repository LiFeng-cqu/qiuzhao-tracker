import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // 开发期将 /api 代理到后端，避免跨域
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
  build: {
    // 部署 GitHub Pages 时通过 --base=/<仓库名>/ 覆盖，此处保持默认
    chunkSizeWarningLimit: 1000,
  },
})
