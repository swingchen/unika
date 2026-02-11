<!--
  应用顶部导航栏
  响应式设计,支持移动端菜单
-->

<template>
  <header 
    class="sticky top-0 z-50 transition-all duration-500 header-glass"
    :class="{ 
      'header-scrolled': scrolled,
      'header-top': !scrolled
    }"
  >
    <!-- 背景渐变装饰 - 参考 realfood.gov 的精致背景 -->
    <div class="absolute inset-0 bg-gradient-to-r from-white/95 via-white/90 to-white/95 backdrop-blur-2xl border-b border-neutral-200/60"></div>
    <div class="absolute inset-0 bg-gradient-to-b from-primary-50/20 via-transparent to-transparent opacity-0 transition-opacity duration-500" :class="{ 'opacity-100': scrolled }"></div>
    
    <nav class="container-custom relative z-10">
      <div class="flex items-center justify-between h-16 md:h-18 lg:h-20">
        <!-- Logo - 2026年设计趋势：更精致的hover效果和微交互 -->
        <RouterLink to="/" class="flex items-center group relative">
          <div class="absolute inset-0 -inset-2 bg-primary-100/0 rounded-xl group-hover:bg-primary-100/20 transition-all duration-300 -z-10"></div>
          <img 
            :src="logoUrl" 
            alt="Unika Health" 
            class="h-9 md:h-11 lg:h-12 transition-all duration-300 group-hover:scale-105 group-hover:brightness-110"
          />
        </RouterLink>

        <!-- 桌面端导航 - 2026年设计趋势：更精致的交互效果和滑动指示器 -->
        <div class="hidden lg:flex items-center space-x-0.5">
          <RouterLink
            v-for="(item, index) in navItems"
            :key="item.path"
            :to="item.path"
            class="nav-link relative group px-4 py-2.5 rounded-xl transition-all duration-300"
            :class="{ 
              'nav-link-active': route.path === item.path || (item.path !== '/' && route.path.startsWith(item.path))
            }"
          >
            <span class="relative z-10 text-sm font-semibold transition-colors duration-300">
              {{ item.name }}
            </span>
            
            <!-- 背景高亮效果 -->
            <div class="absolute inset-0 bg-gradient-to-br from-primary-50/0 to-primary-100/0 rounded-xl transition-all duration-300 group-hover:from-primary-50/60 group-hover:to-primary-100/40"></div>
            
            <!-- 滑动指示器 - 参考 realfood.gov 的精致指示器 -->
            <div 
              class="absolute bottom-1 left-1/2 transform -translate-x-1/2 h-1 rounded-full bg-gradient-to-r from-primary-600 via-primary-500 to-secondary-500 transition-all duration-400 group-hover:w-2/3"
              :class="{ 
                'w-2/3': route.path === item.path || (item.path !== '/' && route.path.startsWith(item.path)),
                'w-0': !route.path.includes(item.path) && !route.path.startsWith(item.path)
              }"
              style="transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);"
            ></div>
            
            <!-- 微妙的发光效果 -->
            <div 
              class="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style="box-shadow: 0 0 20px rgba(23, 117, 245, 0.15);"
            ></div>
          </RouterLink>
        </div>

        <!-- 右侧 CTA - 2026年设计趋势：更精致的按钮样式和微交互 -->
        <div class="hidden lg:flex items-center space-x-3">
          <RouterLink 
            to="/request-demo" 
            class="btn btn-primary relative overflow-hidden group shadow-md shadow-primary-500/20 hover:shadow-xl hover:shadow-primary-500/30 transition-all duration-300"
          >
            <span class="relative z-10">Request a Demo</span>
            <!-- 按钮背景动画 -->
            <div class="absolute inset-0 bg-gradient-to-r from-primary-600 via-primary-500 to-secondary-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </RouterLink>
        </div>

        <!-- 移动端菜单按钮 - 2026年设计趋势：更精致的按钮样式和动画 -->
        <button
          @click="toggleMobileMenu"
          class="lg:hidden relative p-2.5 text-neutral-700 hover:text-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 rounded-xl transition-all duration-300 group"
          :class="{ 'text-primary-600': mobileMenuOpen }"
          aria-label="Toggle menu"
        >
          <!-- 背景高亮 -->
          <div class="absolute inset-0 bg-primary-50/0 rounded-xl group-hover:bg-primary-50/60 transition-all duration-300"></div>
          
          <!-- 图标容器 -->
          <div class="relative z-10 w-6 h-6 flex items-center justify-center">
            <svg 
              v-if="!mobileMenuOpen" 
              class="w-6 h-6 transition-all duration-300" 
              fill="none" 
              stroke="currentColor" 
              stroke-width="2.5"
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg 
              v-else 
              class="w-6 h-6 transition-all duration-300 rotate-90" 
              fill="none" 
              stroke="currentColor" 
              stroke-width="2.5"
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
        </button>
      </div>

      <!-- 移动端菜单 - 2026年设计趋势：更精致的玻璃态效果和动画 -->
      <Transition name="mobile-menu">
        <div 
          v-if="mobileMenuOpen" 
          class="lg:hidden relative py-6 border-t border-neutral-200/60"
        >
          <!-- 背景玻璃态效果 -->
          <div class="absolute inset-0 bg-white/98 backdrop-blur-2xl -z-10"></div>
          <div class="absolute inset-0 bg-gradient-to-b from-primary-50/30 via-transparent to-transparent -z-10"></div>
          
          <div class="relative z-10 flex flex-col space-y-1.5">
            <RouterLink
              v-for="(item, index) in navItems"
              :key="item.path"
              :to="item.path"
              @click="closeMobileMenu"
              class="nav-link-mobile relative group py-3.5 px-5 rounded-xl transition-all duration-300"
              :class="{ 
                'nav-link-mobile-active': route.path === item.path || (item.path !== '/' && route.path.startsWith(item.path))
              }"
              :style="{ animationDelay: `${index * 50}ms` }"
            >
              <span class="relative z-10 text-base font-semibold transition-colors duration-300">
                {{ item.name }}
              </span>
              
              <!-- 背景高亮 -->
              <div class="absolute inset-0 bg-gradient-to-r from-primary-50/0 to-primary-100/0 rounded-xl transition-all duration-300 group-hover:from-primary-50/80 group-hover:to-primary-100/60"></div>
              
              <!-- 左侧指示条 -->
              <div 
                class="absolute left-0 top-1/2 transform -translate-y-1/2 w-1 h-0 rounded-r-full bg-gradient-to-b from-primary-600 to-secondary-500 transition-all duration-300"
                :class="{ 
                  'h-8': route.path === item.path || (item.path !== '/' && route.path.startsWith(item.path)),
                  'h-0': !route.path.includes(item.path)
                }"
              ></div>
              
              <!-- 右侧箭头 -->
              <svg 
                class="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-primary-600 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-1"
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </RouterLink>
            
            <div class="pt-2 mt-2 border-t border-neutral-200/60">
              <RouterLink 
                to="/request-demo" 
                @click="closeMobileMenu"
                class="btn btn-primary w-full relative overflow-hidden group shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/35 transition-all duration-300"
              >
                <span class="relative z-10">Request a Demo</span>
                <div class="absolute inset-0 bg-gradient-to-r from-primary-600 via-primary-500 to-secondary-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </RouterLink>
            </div>
          </div>
        </div>
      </Transition>
    </nav>
  </header>
</template>


<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import logoUrl from '@/assets/logos/logo-v6-horizontal.svg'


/**
 * 导航菜单项配置
 */
const navItems = [
  { name: 'Providers', path: '/providers' },
  { name: 'Patients', path: '/patients' },
  { name: 'Solutions', path: '/solutions' },
  { name: 'About', path: '/about' }
]


/**
 * 响应式状态
 */
const mobileMenuOpen = ref(false)
const scrolled = ref(false)
const route = useRoute()


/**
 * 切换移动端菜单
 */
const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
  
  // 防止背景滚动
  if (mobileMenuOpen.value) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
}


/**
 * 关闭移动端菜单
 */
const closeMobileMenu = () => {
  mobileMenuOpen.value = false
  document.body.style.overflow = ''
}


/**
 * 滚动事件处理
 * 检测页面滚动以添加阴影效果和背景变化
 * 参考 realfood.gov 的精致滚动效果
 */
const handleScroll = () => {
  // 使用更平滑的阈值，实现渐进式变化
  const scrollY = window.scrollY || document.documentElement.scrollTop
  scrolled.value = scrollY > 20
}


/**
 * 生命周期钩子
 */
onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})


onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  document.body.style.overflow = ''
})
</script>


<style scoped>
/**
 * Header 样式优化
 * 参考 realfood.gov 的精致设计
 */

/* Header 基础样式 - 精致的玻璃态效果 */
.header-glass {
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  border-bottom: 1px solid rgba(226, 232, 240, 0.6);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

/* Header 顶部状态 - 更透明 */
.header-top {
  background: rgba(255, 255, 255, 0.75);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03);
}

/* Header 滚动后状态 - 更实心，更强阴影 */
.header-scrolled {
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.05);
  border-bottom-color: rgba(226, 232, 240, 0.8);
}

/* 导航链接样式 - 精致的交互效果 */
.nav-link {
  color: #475569;
  font-weight: 600;
  font-size: 0.9375rem;
  letter-spacing: -0.01em;
}

.nav-link span {
  color: inherit;
}

.nav-link:hover span {
  color: #1775f5;
}

.nav-link-active span {
  color: #1775f5;
  font-weight: 700;
}

/* 移动端导航链接样式 */
.nav-link-mobile {
  color: #475569;
  font-weight: 600;
}

.nav-link-mobile span {
  color: inherit;
}

.nav-link-mobile:hover span,
.nav-link-mobile-active span {
  color: #1775f5;
}

.nav-link-mobile-active {
  background: linear-gradient(to right, rgba(23, 117, 245, 0.08), rgba(34, 197, 94, 0.05));
}

/* 移动端菜单过渡动画 - 2026年设计趋势：更流畅的动画 */
.mobile-menu-enter-active {
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.mobile-menu-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 1, 1);
}

.mobile-menu-enter-from {
  opacity: 0;
  transform: translateY(-10px);
  max-height: 0;
}

.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-10px);
  max-height: 0;
}

.mobile-menu-enter-to,
.mobile-menu-leave-from {
  opacity: 1;
  transform: translateY(0);
  max-height: 500px;
}

/* 导航链接进入动画 */
.nav-link-mobile {
  opacity: 0;
  transform: translateX(-10px);
  animation: navLinkSlideIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes navLinkSlideIn {
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* 响应式高度调整 */
@media (max-width: 1023px) {
  .header-glass {
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
  }
}

/* 优化滚动性能 */
.header-glass {
  will-change: background-color, box-shadow, border-color;
}

/* 微妙的背景动画 */
@keyframes headerShimmer {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}

.header-glass::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.3),
    transparent
  );
  background-size: 200% 100%;
  opacity: 0;
  transition: opacity 0.3s ease;
  pointer-events: none;
}

.header-scrolled::before {
  opacity: 0.5;
  animation: headerShimmer 3s ease-in-out infinite;
}
</style>
