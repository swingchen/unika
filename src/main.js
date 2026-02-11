/**
 * Unika Health - 应用入口文件
 * 初始化 Vue 应用、路由和全局配置
 */

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './style.css'
import { textAnimation } from './directives/textAnimation'


/**
 * 创建并挂载 Vue 应用实例
 */
const app = createApp(App)

// 使用路由
app.use(router)

// 注册全局指令
app.directive('text-animate', textAnimation)

// 挂载应用
app.mount('#app')


/**
 * 开发环境提示
 */
if (import.meta.env.DEV) {
  console.log('🏥 Unika Health - Development Mode')
  console.log('📍 Environment:', import.meta.env.MODE)
  console.log('🔗 API Endpoint:', import.meta.env.VITE_CONTACT_API || 'Mock Mode')
}
