<!--
  Solutions 网格展示组件
  展示所有解决方案的概览
-->

<template>
  <section class="section bg-gradient-to-br from-neutral-50 to-white relative overflow-hidden">
    <!-- 整体背景图片 - Comprehensive Care Solutions 主题：医疗技术/数据可视化 -->
    <div class="absolute inset-0 opacity-[0.08] pointer-events-none">
      <img 
        src="https://images.pexels.com/photos/3845721/pexels-photo-3845721.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1200&w=1920" 
        alt="Medical technology and solutions" 
        class="w-full h-full object-cover"
        loading="lazy"
      />
    </div>
    <!-- 渐变遮罩 - 确保文字清晰 -->
    <div class="absolute inset-0 bg-gradient-to-br from-white/60 via-white/40 to-white/60 pointer-events-none"></div>
    <div class="container-custom relative z-10">
      <!-- 标题 - 逐层展现 -->
      <div class="section-header">
        <h2 class="text-hierarchy-2 font-bold text-neutral-900 tracking-tight stagger-title">
          Comprehensive Care Solutions
        </h2>
        <p class="text-base md:text-lg lg:text-xl text-neutral-600 mt-4 md:mt-6 max-w-3xl mx-auto leading-relaxed stagger-paragraph">
          From remote patient monitoring to chronic care management, 
          we offer a full suite of solutions to transform your practice.
        </p>
      </div>

      <!-- Solutions 网格 -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              <RouterLink
                v-for="(solution, index) in solutions"
                :key="index"
                :to="solution.path"
                class="card card-body group cursor-pointer hover:scale-[1.02] hover:shadow-xl transition-all duration-300 border border-neutral-100 relative overflow-hidden stagger-card"
              >
          <!-- 背景装饰图片 - 微妙的医疗场景 -->
         
          <div class="relative z-10">
          <!-- 图标 -->
          <div 
            class="w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
            :class="solution.iconBg"
          >
            <div v-html="solution.icon" :class="solution.iconColor" class="w-6 h-6 md:w-7 md:h-7"></div>
          </div>

          <!-- 标题 -->
          <h3 class="text-lg md:text-xl font-bold text-neutral-900 mb-2 md:mb-3 group-hover:text-primary-600 transition-colors leading-tight">
            {{ solution.title }}
          </h3>

          <!-- 描述 -->
          <p class="text-sm md:text-base text-neutral-600 mb-4 line-clamp-3 leading-relaxed">
            {{ solution.description }}
          </p>

          <!-- 了解更多链接 -->
          <div class="flex items-center text-primary-600 font-semibold text-sm md:text-base group-hover:gap-2 transition-all mt-auto">
            <span>Learn more</span>
            <svg class="w-4 h-4 md:w-5 md:h-5 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
            </svg>
          </div>
          </div>
        </RouterLink>
      </div>

      <!-- CTA -->
      <div class="mt-10 md:mt-12 text-center">
        <RouterLink to="/solutions" class="btn btn-outline btn-lg border-2 hover:bg-primary-50/50">
          View All Solutions
        </RouterLink>
      </div>
    </div>
  </section>
</template>


<script setup>
import { RouterLink } from 'vue-router'


/**
 * Solutions 配置数据
 */
const solutions = [
  {
    title: 'Remote Patient Monitoring (RPM)',
    description: 'Monitor vital signs and health metrics in real-time. FDA-cleared devices, automated alerts, and seamless EHR integration.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    path: '/solutions/rpm'
  },
  {
    title: 'Chronic Care Management (CCM)',
    description: 'Coordinated care for patients with multiple chronic conditions. Reduce complications and improve quality of life.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>',
    iconBg: 'bg-red-100',
    iconColor: 'text-red-600',
    path: '/solutions/ccm'
  },
  {
    title: 'Continuous Glucose Monitoring (CGM)',
    description: 'Real-time glucose tracking for diabetes management. Prevent hypo/hyperglycemia with intelligent alerts.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"/></svg>',
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
    path: '/solutions/cgm'
  },
  {
    title: 'Value-Based Care (VBC)',
    description: 'Data-driven insights to support value-based care models. Improve quality metrics and achieve better outcomes.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>',
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
    path: '/solutions/vbc'
  },
  {
    title: 'Advanced Primary Care (APCM)',
    description: 'Comprehensive care management for complex patient populations. Enhance care team coordination.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>',
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600',
    path: '/solutions/apcm'
  },
  {
    title: 'Custom Solutions',
    description: 'Tailored programs designed for your specific practice needs. Contact us to learn more.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/></svg>',
    iconBg: 'bg-indigo-100',
    iconColor: 'text-indigo-600',
    path: '/request-demo'
  }
]
</script>
