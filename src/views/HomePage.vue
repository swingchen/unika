<!--
  首页 - Landing Page
  视觉最强,转化核心
  全屏滚动设计：一次滚一屏
-->

<template>
  <AppLayout>
    <!-- 滚动进度指示器 - 参考 realfood.gov -->
    <div 
      class="scroll-progress" 
      :style="{ transform: `scaleX(${scrollProgress / 100})` }"
    ></div>
    
    <!-- 全屏滚动容器 -->
    <div class="fullpage-scroll-container">
      <!-- Hero 区域 -->
      <section class="fullpage-section">
        <HeroSection />
      </section>

      <!-- 统计数据 -->
      <section class="fullpage-section">
        <StatsSection />
      </section>

      <!-- Solutions 展示 -->
      <section class="fullpage-section">
        <SolutionsGrid />
      </section>

      <!-- How It Works -->
      <section class="fullpage-section">
        <HowItWorks />
      </section>

      <!-- AI-Powered Smart Alerts -->
      <section class="fullpage-section">
        <AISmartAlertsSection />
      </section>

      <!-- Benefits -->
      <section class="fullpage-section">
        <BenefitsSection />
      </section>

      <!-- Compliance & Security -->
      <section class="fullpage-section">
        <ComplianceSection />
      </section>

      <!-- Testimonials -->
      <section class="fullpage-section">
        <TestimonialsSection />
      </section>

      <!-- Final CTA -->
      <section class="fullpage-section">
        <CTASection />
      </section>
    </div>
  </AppLayout>
</template>


<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import AppLayout from '@/layouts/AppLayout.vue'
import HeroSection from '@/components/home/HeroSection.vue'
import StatsSection from '@/components/home/StatsSection.vue'
import SolutionsGrid from '@/components/home/SolutionsGrid.vue'
import HowItWorks from '@/components/home/HowItWorks.vue'
import AISmartAlertsSection from '@/components/home/AISmartAlertsSection.vue'
import BenefitsSection from '@/components/home/BenefitsSection.vue'
import ComplianceSection from '@/components/home/ComplianceSection.vue'
import TestimonialsSection from '@/components/home/TestimonialsSection.vue'
import CTASection from '@/components/common/CTASection.vue'
// import { useScrollAnimation } from '@/composables/useScrollAnimation' // 已禁用，使用 useSectionReveal
// import { useAutoStaggeredText } from '@/composables/useStaggeredText' // 已禁用，使用 useSectionReveal
// import { useAutoRealfoodAnimation } from '@/composables/useRealfoodAnimation' // 已禁用，使用 useSectionReveal
import { useSectionReveal } from '@/composables/useSectionReveal'


// 临时禁用滚动动画，避免冲突
// const { observeElements } = useScrollAnimation({
//   animationClass: 'fade-in-on-scroll',
//   threshold: 0.1,
//   rootMargin: '0px 0px -50px 0px'
// })


/**
 * Section 逐屏显示动画系统
 * 每一屏内容一开始隐藏，当 section 进入视口时，内容逐渐出现
 * 参考 realfood.gov 的逐屏内容出现效果
 * 注意：这个系统会覆盖其他动画系统，确保内容初始隐藏
 */
useSectionReveal({
  sectionSelector: '.fullpage-section',
  threshold: 0.2,                  // section 20% 进入视口时触发（更早触发）
  rootMargin: '0px 0px -100px 0px', // 提前触发
  staggerDelay: 120,                // 每个元素的延迟（增加延迟，确保顺序）
  animationDuration: 1000           // 动画持续时间
})


// 已禁用其他动画系统，只使用 useSectionReveal
// useAutoStaggeredText 和 useAutoRealfoodAnimation 会提前触发，导致内容顺序混乱
// 现在所有动画都由 useSectionReveal 统一管理，确保正确的出现顺序

/**
 * 滚动进度指示器
 * 参考 realfood.gov 的顶部进度条
 */
const scrollProgress = ref(0)

const updateScrollProgress = () => {
  const container = document.querySelector('.fullpage-scroll-container')
  if (!container) return

  const scrollTop = container.scrollTop
  const scrollHeight = container.scrollHeight - container.clientHeight
  const progress = (scrollTop / scrollHeight) * 100
  scrollProgress.value = Math.min(progress, 100)
}

/**
 * 组件挂载时初始化动画
 * 参考 realfood.gov 的文字动画和出现方式
 * 使用增强的 RealFood 动画系统
 */
onMounted(() => {
  // RealFood 动画系统会自动处理大部分动画
  // 这里只处理一些特殊的动画效果
  
  setTimeout(() => {
    // 1. 为卡片添加额外的交互反馈
    const cards = document.querySelectorAll('.fullpage-section .card')
    cards.forEach((card) => {
      // 添加 hover 效果
      card.addEventListener('mouseenter', () => {
        card.style.transition = 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
      })
    })
    
    // 2. 优化滚动体验 - 平滑滚动
    const container = document.querySelector('.fullpage-scroll-container')
    if (container) {
      // 使用平滑滚动
      container.style.scrollBehavior = 'smooth'
      
      // 优化滚动性能
      let ticking = false
      const optimizeScroll = () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            updateScrollProgress()
            ticking = false
          })
          ticking = true
        }
      }
      
      container.addEventListener('scroll', optimizeScroll, { passive: true })
    }
  }, 200)

  // 监听滚动进度
  const container = document.querySelector('.fullpage-scroll-container')
  if (container) {
    container.addEventListener('scroll', updateScrollProgress, { passive: true })
    updateScrollProgress()
  }
})

onUnmounted(() => {
  const container = document.querySelector('.fullpage-scroll-container')
  if (container) {
    container.removeEventListener('scroll', updateScrollProgress)
  }
})
</script>


<style scoped>
/**
 * 全屏滚动容器
 * 实现一次滚一屏的效果，参考 realfood.gov 设计模式
 * 使用 CSS scroll-snap 实现平滑的全屏滚动
 */
.fullpage-scroll-container {
  /* 启用垂直方向的滚动捕捉 */
  scroll-snap-type: y mandatory;
  /* 平滑滚动行为 */
  scroll-behavior: smooth;
  /* 容器高度固定为视口高度，但内容可以滚动 */
  height: 100vh;
  /* 启用垂直滚动 */
  overflow-y: scroll;
  /* 自定义滚动条样式 */
  scrollbar-width: thin;
  scrollbar-color: rgba(23, 117, 245, 0.3) transparent;
  /* 确保容器定位 */
  position: relative;
  /* 确保容器可以包含所有内容 */
  width: 100%;
}

/* Webkit浏览器滚动条样式（Chrome, Safari, Edge）- 更精致的样式 */
.fullpage-scroll-container::-webkit-scrollbar {
  width: 6px;
}

.fullpage-scroll-container::-webkit-scrollbar-track {
  background: transparent;
}

.fullpage-scroll-container::-webkit-scrollbar-thumb {
  background: linear-gradient(to bottom, 
    rgba(23, 117, 245, 0.4), 
    rgba(23, 117, 245, 0.6)
  );
  border-radius: 3px;
  transition: background 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.fullpage-scroll-container::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(to bottom, 
    rgba(23, 117, 245, 0.6), 
    rgba(23, 117, 245, 0.8)
  );
}

/**
 * 全屏section
 * 每个section占据整个视口高度
 * 优化滚动体验，更接近 realfood.gov
 */
.fullpage-section {
  /* 每个section占据全屏 - 固定高度 */
  min-height: 100vh;
  height: 100vh;
  /* 滚动捕捉对齐点 - 每次滚动对齐到section的起始位置 */
  scroll-snap-align: start;
  scroll-snap-stop: always;
  /* 相对定位，用于内部绝对定位元素 */
  position: relative;
  /* 隐藏水平滚动 */
  overflow-x: hidden;
  /* 移除内部滚动，让父容器处理滚动 */
  overflow-y: visible;
  /* 使用flex确保内容可以垂直居中 */
  display: flex;
  flex-direction: column;
  /* 平滑滚动 */
  scroll-behavior: smooth;
  /* 优化渲染性能 */
  will-change: transform;
  /* 确保section宽度 */
  width: 100%;
  /* 确保section不会被压缩 */
  flex-shrink: 0;
}

/**
 * 调整内部section组件的样式
 * 让section组件的内容能够正确显示在全屏中
 */
.fullpage-section :deep(.section) {
  /* 确保section占据全高 */
  min-height: 100vh;
  height: 100%;
  /* 使用flex确保内容可以垂直居中 */
  display: flex;
  flex-direction: column;
  justify-content: center;
  /* 全屏模式下使用更紧凑的padding */
  padding-top: 1.5rem;
  padding-bottom: 1.5rem;
  /* 隐藏水平滚动 */
  overflow-x: hidden;
  /* 移除内部滚动，让父容器处理 */
  overflow-y: visible;
  /* 确保内容可以完整显示 */
  box-sizing: border-box;
  /* 确保宽度 */
  width: 100%;
}

/**
 * Hero Section特殊处理
 * Hero Section有自己的padding，需要调整
 */
.fullpage-section:first-child :deep(section) {
  /* 确保Hero section占据全屏 */
  min-height: 100vh !important;
  height: 100vh !important;
  /* 确保背景覆盖整个区域 */
  position: relative;
  overflow: hidden;
  /* Hero Section内容垂直居中 */
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: stretch;
  /* 移除padding，由内部内容控制 */
  padding: 0 !important;
}

/**
 * Hero Section背景层优化
 * 确保背景图片和装饰元素覆盖整个视口
 */
.fullpage-section:first-child :deep(section > div:first-child) {
  /* 背景层覆盖整个section和视口 */
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 100%;
  min-height: 100vh;
  z-index: 0;
}

/**
 * Hero Section内容容器优化
 * 确保内容在背景之上正确显示
 */
.fullpage-section:first-child :deep(.container-custom) {
  position: relative;
  z-index: 10;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: stretch;
  /* 确保内容不会溢出 */
  overflow: visible;
  /* 优化padding，确保内容完整显示 */
  padding-top: 1rem;
  padding-bottom: 1rem;
}

/**
 * Hero Section网格布局优化
 * 确保两列布局在100vh内完整显示
 */
.fullpage-section:first-child :deep(.grid) {
  /* 减少gap，让内容更紧凑 */
  gap: 1.5rem;
}

@media (min-width: 1024px) {
  .fullpage-section:first-child :deep(.grid) {
    gap: 2rem;
  }
}

/**
 * 移动端Hero Section优化
 */
@media (max-width: 768px) {
  .fullpage-section:first-child :deep(.container-custom) {
    padding-top: 0.75rem;
    padding-bottom: 0.75rem;
  }
  
  .fullpage-section:first-child :deep(.grid) {
    gap: 1rem;
  }
}

/**
 * 调整section-header在全屏模式下的间距
 */
.fullpage-section :deep(.section-header) {
  margin-bottom: 1.5rem;
}

/**
 * Compliance Section特殊优化
 * 内容较多，需要更紧凑的布局
 * 注意：移除内部滚动，让父容器统一处理滚动
 */

/* 优化Compliance Section的间距 */
.fullpage-section :deep(.section-header.mb-4) {
  margin-bottom: 1rem !important;
}

.fullpage-section :deep(.section-header.mb-6) {
  margin-bottom: 1.5rem !important;
}

/**
 * 调整网格和卡片间距，让内容更紧凑
 */
.fullpage-section :deep(.grid) {
  gap: 1rem;
}

@media (min-width: 768px) {
  .fullpage-section :deep(.grid) {
    gap: 1.5rem;
  }
}

@media (min-width: 1024px) {
  .fullpage-section :deep(.grid) {
    gap: 2rem;
  }
}

/**
 * 调整容器内容，确保在全屏内完整显示
 */
.fullpage-section :deep(.container-custom) {
  /* 确保容器内容可以完整显示 */
  width: 100%;
  max-width: 100%;
}

/**
 * 移动端调整
 */
@media (max-width: 768px) {
  .fullpage-section {
    min-height: calc(100vh - 5rem);
    height: calc(100vh - 5rem);
  }
  
  .fullpage-section :deep(.section) {
    min-height: calc(100vh - 5rem);
    height: calc(100vh - 5rem);
    padding-top: 1rem;
    padding-bottom: 1rem;
  }
  
  .fullpage-section :deep(.section-header) {
    margin-bottom: 1rem;
  }
  
  /* 移动端字体稍微缩小，确保内容完整显示 */
  .fullpage-section :deep(h2) {
    font-size: 1.75rem !important;
    line-height: 1.2;
  }
  
  .fullpage-section :deep(h3) {
    font-size: 1.25rem !important;
  }
  
  /* 移动端减少卡片padding */
  .fullpage-section :deep(.card-body) {
    padding: 1rem;
  }
  
  /* 移动端减少网格间距 */
  .fullpage-section :deep(.grid) {
    gap: 0.75rem;
  }
}

/**
 * 中等屏幕调整
 */
@media (min-width: 769px) and (max-width: 1024px) {
  .fullpage-section :deep(.section) {
    padding-top: 1.5rem;
    padding-bottom: 1.5rem;
  }
  
  .fullpage-section :deep(.section-header) {
    margin-bottom: 1.5rem;
  }
  
  /* 中等屏幕字体调整 */
  .fullpage-section :deep(h2) {
    font-size: 2.5rem !important;
  }
}

/**
 * 大屏幕优化
 */
@media (min-width: 1920px) {
  .fullpage-section :deep(.section) {
    padding-top: 2.5rem;
    padding-bottom: 2.5rem;
  }
  
  .fullpage-section :deep(.section-header) {
    margin-bottom: 2.5rem;
  }
}

/**
 * 确保所有内容区域在全屏模式下正确显示
 * 调整可能溢出的元素
 */
.fullpage-section :deep(.container-custom) {
  /* 确保容器内容可以完整显示 */
  padding-left: 1rem;
  padding-right: 1rem;
}

@media (min-width: 640px) {
  .fullpage-section :deep(.container-custom) {
    padding-left: 2rem;
    padding-right: 2rem;
  }
}

/**
 * 调整可能过长的文本内容
 */
.fullpage-section :deep(p) {
  /* 确保段落文本不会过长 */
  max-width: 100%;
  word-wrap: break-word;
}

/**
 * 确保按钮和CTA元素可见
 */
.fullpage-section :deep(.btn) {
  /* 确保按钮不会被截断 */
  white-space: nowrap;
}

/**
 * 最后一个section允许自然高度
 * 确保CTA section的内容可以完整显示
 */
.fullpage-section:last-child {
  min-height: 100vh;
  height: auto;
  scroll-snap-align: end;
}

/**
 * 移动端滚动容器调整
 */
@media (max-width: 768px) {
  .fullpage-scroll-container {
    /* 移动端使用proximity，滚动更灵活 */
    scroll-snap-type: y proximity;
  }
}
</style>
