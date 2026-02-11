<!--
  应用布局组件
  包含 Header、主内容区和 Footer
-->

<template>
  <div class="app-layout">
    <!-- 顶部导航 -->
    <AppHeader />

    <!-- 主内容区 -->
    <main class="flex-1 relative w-full overflow-hidden">
      <slot />
    </main>

    <!-- 底部 -->
    <AppFooter />
  </div>
</template>


<script setup>
import AppHeader from '@/components/common/AppHeader.vue'
import AppFooter from '@/components/common/AppFooter.vue'
</script>


<style scoped>
.app-layout {
  @apply min-h-screen flex flex-col;
}
</style>
