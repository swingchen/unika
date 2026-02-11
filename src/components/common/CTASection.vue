<!--
  CTA (Call-to-Action) 组件
  可复用的行动号召区域
-->

<template>
  <section class="section bg-gradient-to-br from-primary-600 to-secondary-600 text-white relative overflow-hidden">
    <!-- 背景装饰 -->
    <div class="absolute inset-0 overflow-hidden opacity-10">
      <div class="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      <div class="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
    </div>

    <div class="container-custom relative z-10">
      <div class="max-w-4xl mx-auto text-center">
        <!-- 标题 - 逐层展现 -->
        <h2 class="text-hierarchy-2 font-bold mb-5 md:mb-6 tracking-tight leading-[1.1] max-w-3xl mx-auto stagger-title">
          {{ title || 'Ready to Transform Patient Care?' }}
        </h2>

        <!-- 描述 - 逐层展现 -->
        <p class="text-base md:text-lg lg:text-xl text-white/90 mb-7 md:mb-8 max-w-2xl mx-auto leading-relaxed stagger-paragraph">
          {{ description || 'Schedule a personalized demo to see how Unika Health can help your practice deliver exceptional care and improve patient outcomes.' }}
        </p>

        <!-- CTA 按钮 - 按顺序出现 -->
        <div class="cta-actions flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
          <RouterLink
            to="/request-demo"
            class="px-6 md:px-7 py-2.5 md:py-3 bg-white text-primary-600 hover:bg-neutral-50 rounded-xl font-semibold text-sm md:text-base shadow-lg hover:shadow-xl transition-all duration-300 group"
          >
            {{ primaryCTA || 'Request a Demo' }}
            <svg class="w-4 h-4 ml-2 inline-block group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
            </svg>
          </RouterLink>

          <RouterLink
            v-if="showSecondaryCTA"
            :to="secondaryCTALink || '/solutions'"
            class="px-6 md:px-7 py-2.5 md:py-3 bg-transparent border-2 border-white text-white hover:bg-white/10 rounded-xl font-semibold text-sm md:text-base transition-all duration-300"
          >
            {{ secondaryCTA || 'Explore Solutions' }}
          </RouterLink>
        </div>

        <!-- 联系信息 - 按顺序出现 -->
        <div class="cta-contact mt-10 md:mt-12 flex flex-col sm:flex-row items-center justify-center gap-5 md:gap-6 text-white/80 text-sm md:text-base">
          <a href="tel:+1-800-UNIKA-HP" class="flex items-center hover:text-white transition-colors">
            <svg class="w-4 h-4 md:w-5 md:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
            </svg>
            +1 (800) UNIKA-HP
          </a>
          <span class="hidden sm:inline">•</span>
          <a href="mailto:info@unika.health" class="flex items-center hover:text-white transition-colors">
            <svg class="w-4 h-4 md:w-5 md:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
            info@unika.health
          </a>
        </div>
      </div>
    </div>
  </section>
</template>


<script setup>
import { RouterLink } from 'vue-router'


/**
 * 组件属性定义
 * 允许自定义 CTA 内容
 */
defineProps({
  title: {
    type: String,
    default: null
  },
  description: {
    type: String,
    default: null
  },
  primaryCTA: {
    type: String,
    default: null
  },
  secondaryCTA: {
    type: String,
    default: null
  },
  secondaryCTALink: {
    type: String,
    default: null
  },
  showSecondaryCTA: {
    type: Boolean,
    default: true
  }
})
</script>
