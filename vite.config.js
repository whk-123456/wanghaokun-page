import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' 让构建出的资源用相对路径，放到 GitHub Pages 的 /<仓库名>/ 子路径下也不会 404
export default defineConfig({
  plugins: [react()],
  base: './',
})
