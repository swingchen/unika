import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'


/**
 * Vite 配置文件
 * 配置 Vue 3 + TailwindCSS v4 + 路径别名
 * 
 * @see https://vitejs.dev/config/
 */
export default defineConfig({
  plugins: [
    vue(),
    tailwindcss()
  ],
  
  // 路径别名配置
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  
  // 开发服务器配置
  server: {
    port: 3000,
    host: true,
    allowedHosts: [ "semiprecious-natasha-gemmier.ngrok-free.dev" ]
  },
  
  // 构建配置
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    // 优化配置
    rollupOptions: {
      output: {
        manualChunks: {
          'vue-vendor': ['vue', 'vue-router']
        }
      }
    }
  },
  
  // 测试配置
  test: {
    globals: true,
    environment: 'happy-dom',
    setupFiles: './src/tests/setup.js'
  }
})
