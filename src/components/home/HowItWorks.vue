<!--
  How It Works 流程展示组件
  展示 3-4 步核心流程
-->

<template>
  <section class="section bg-white">
    <div class="container-custom">
      <!-- 标题 - 参考 realfood.gov 的标题样式，逐层展现 -->
      <div class="section-header">
        <h2 class="text-hierarchy-2 font-bold text-neutral-900 tracking-tight stagger-title">
          How It Works
        </h2>
        <p class="text-base md:text-lg lg:text-xl text-neutral-600 mt-4 md:mt-6 max-w-3xl mx-auto leading-relaxed stagger-paragraph">
          Getting started with remote patient monitoring is simple. 
          Our streamlined process ensures seamless integration into your practice.
        </p>
      </div>

      <!-- 流程步骤 - 2026年设计趋势：更精致的卡片设计 -->
      <div class="relative mt-12 md:mt-16">
        <!-- 步骤网格 -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                <div
                  v-for="(step, index) in steps"
                  :key="index"
                  class="relative group stagger-card"
                >
                  <!-- 步骤卡片 - 2026年设计趋势：玻璃态卡片，统一高度 -->
                  <div class="relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-neutral-200/60 shadow-lg hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-500 hover:-translate-y-2 group-hover:border-primary-300/60 flex flex-col h-full">
              <!-- 步骤编号和图标组合 -->
              <div class="flex flex-col items-center mb-5 flex-shrink-0">
                <!-- 图标 -->
                <div class="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                  <div v-html="step.icon" class="w-6 h-6 md:w-7 md:h-7 text-primary-600"></div>
                </div>
                
                <!-- 步骤编号圆圈 -->
                <div class="relative inline-flex items-center justify-center">
                  <!-- 背景光晕 -->
                  <div class="absolute inset-0 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full animate-pulse-slow opacity-40 scale-125"></div>
                  <!-- 主圆圈 -->
                  <div class="relative z-10 w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-primary-600 to-primary-700 rounded-full flex items-center justify-center shadow-lg shadow-primary-500/30 group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-primary-500/40 transition-all duration-300">
                    <span class="text-lg md:text-xl font-bold text-white leading-none">{{ index + 1 }}</span>
                  </div>
                </div>
              </div>

              <!-- 内容 - 使用flex-1确保卡片高度一致 -->
              <div class="text-center flex-1 flex flex-col">
                <!-- 标题 -->
                <h3 class="text-lg md:text-xl font-display font-bold text-neutral-900 mb-3 leading-tight group-hover:text-primary-600 transition-colors duration-300">
                  {{ step.title }}
                </h3>

                <!-- 描述 -->
                <p class="text-sm md:text-base text-neutral-600 leading-relaxed flex-1">
                  {{ step.description }}
                </p>
              </div>

              <!-- 装饰性底部边框 -->
              <div class="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary-200 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-2xl"></div>
            </div>

          </div>
        </div>
      </div>

      <!-- CTA -->
      <div class="mt-12 md:mt-16 text-center">
        <RouterLink to="/request-demo" class="btn btn-primary btn-lg shadow-lg shadow-primary-500/20 hover:shadow-xl hover:shadow-primary-500/30">
          Start Your Journey Today
        </RouterLink>
      </div>
    </div>
  </section>
</template>


<script setup>
import { RouterLink } from 'vue-router'


/**
 * 流程步骤配置
 */
const steps = [
  {
    title: 'Patient Enrollment',
    description: 'Identify eligible patients and enroll them in the appropriate monitoring program with digital consent.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"/></svg>',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600'
  },
  {
    title: 'Device Setup & Data Collection',
    description: 'Ship FDA-cleared devices directly to patients. Automated data sync to our secure cloud platform.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>',
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600'
  },
  {
    title: 'Smart Alerts & Insights',
    description: 'AI-powered analytics detect anomalies and send real-time alerts to your care team when intervention is needed.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>',
    iconBg: 'bg-yellow-100',
    iconColor: 'text-yellow-600'
  },
  {
    title: 'Care Team Intervention',
    description: 'Your clinical staff reviews alerts, communicates with patients, and documents interventions—all from one platform.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>',
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600'
  }
]
</script>
