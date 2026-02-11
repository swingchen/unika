<!--
  Unika Health - 根组件
  管理应用布局和路由视图
-->

<template>
  <div id="app" class="min-h-screen flex flex-col">
    <!-- 路由视图 -->
    <RouterView v-slot="{ Component }">
      <Transition name="page" mode="out-in">
        <component :is="Component" />
      </Transition>
    </RouterView>
  </div>
</template>


<script setup>
import { onMounted } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import { useLenis } from '@/composables/useLenis'

const route = useRoute()

// 仅非首页启用 Lenis；首页在 .fullpage-scroll-container 内滚动，启用 Lenis 会抢滚轮导致只剩首屏
useLenis({
  duration: 1.2,
  smoothWheel: true,
  touchMultiplier: 2,
  enabled: () => route.path !== '/'
})

/**
 * 组件挂载后执行
 * 可用于初始化全局配置、分析工具等
 */
onMounted(() => {
  // 检测用户偏好的颜色方案 (深色模式支持 - 可选)
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches

  // 如果需要支持深色模式,可以在这里设置
  // document.documentElement.classList.toggle('dark', prefersDark)
})
</script>


<style scoped>
/**
 * 页面过渡动画
 * 为路由切换添加淡入淡出效果
 */
.page-enter-active,
.page-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
