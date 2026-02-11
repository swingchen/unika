<!--
  AI-Powered Smart Alerts Section
  独立展示 AI 智能警报功能的详细特性
-->

<template>
  <section class="section bg-gradient-to-br from-purple-50/20 via-white to-blue-50/20 relative overflow-hidden">
    <!-- 背景图片 - AI 智能分析主题：医疗数据分析和智能监测场景 -->
    <div class="absolute inset-0 opacity-[0.1] pointer-events-none">
      <img 
        src="https://images.pexels.com/photos/3845725/pexels-photo-3845725.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1200&w=1920" 
        alt="AI healthcare analytics and monitoring" 
        class="w-full h-full object-cover"
        style="object-position: center top;"
        loading="lazy"
      />
    </div>
    <!-- 渐变遮罩 - 确保文字清晰，同时保持 AI 主题的紫色调 -->
    <div class="absolute inset-0 bg-gradient-to-br from-purple-50/40 via-white/70 to-blue-50/40 pointer-events-none"></div>
    
    <div class="container-custom relative z-10">
      <!-- 标题区域 -->
      <div class="section-header">
        <div class="flex items-center justify-center mb-4">
          <div class="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center mr-3 md:mr-4 shadow-lg">
            <svg class="w-7 h-7 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
            </svg>
          </div>
          <div>
            <h2 class="text-hierarchy-2 font-display font-bold text-neutral-900 tracking-tight stagger-title">
              AI-Powered Smart Alerts
            </h2>
          </div>
        </div>
        <p class="text-base md:text-lg lg:text-xl text-neutral-600 mt-4 md:mt-6 max-w-3xl mx-auto leading-relaxed stagger-paragraph">
          Intelligent pattern recognition that goes beyond simple thresholds. 
          Our advanced AI analyzes multiple vital signs to deliver context-aware alerts that truly matter.
        </p>
      </div>

      <!-- AI 功能网格 -->
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-10 md:mt-12">
        <div
          v-for="(feature, idx) in aiFeatures"
          :key="idx"
          class="p-5 md:p-6 bg-white/80 backdrop-blur-sm rounded-xl border border-purple-100/50 hover:border-purple-200/70 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group stagger-card"
        >
          <!-- 图标 -->
          <div class="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-purple-100 to-blue-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <svg class="w-6 h-6 md:w-7 md:h-7 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
            </svg>
          </div>
          
          <!-- 标题 -->
          <h3 class="text-base md:text-lg font-display font-bold text-neutral-900 mb-2 group-hover:text-purple-600 transition-colors">
            {{ feature.title }}
          </h3>
          
          <!-- 描述 -->
          <p class="text-sm md:text-base text-neutral-600 leading-relaxed">
            {{ feature.description }}
          </p>
        </div>
      </div>

      <!-- 价值主张说明 -->
      <div class="mt-10 md:mt-12">
        <div class="max-w-4xl mx-auto">
          <div class="flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6 p-6 md:p-8 bg-white/60 backdrop-blur-sm rounded-xl border border-purple-100/50 shadow-sm stagger-card">
            <div class="flex-shrink-0 w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl flex items-center justify-center shadow-md">
              <svg class="w-6 h-6 md:w-7 md:h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
              </svg>
            </div>
            <div class="flex-1">
              <h3 class="text-lg md:text-xl font-display font-bold text-neutral-900 mb-3">
                Why AI Makes a Difference
              </h3>
              <p class="text-sm md:text-base text-neutral-600 leading-relaxed">
                Traditional monitoring systems rely on fixed thresholds, triggering alerts for any reading outside normal ranges. 
                Our AI analyzes patterns across multiple vital signs, considers context like medication timing and daily routines, 
                and learns from each patient's unique baseline. This means fewer false alarms, more accurate risk assessment, 
                and alerts that truly matter—helping your care team focus on patients who need immediate attention.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>


<script setup>
/**
 * AI 功能特性配置
 * 展示 AI 智能警报的核心技术特性
 */
const aiFeatures = [
  {
    title: 'Pattern-Based Detection',
    description: 'Identifies anomalies in multi-variable patterns, not just threshold breaches'
  },
  {
    title: 'Context-Aware Alerts',
    description: 'Considers time of day, medication timing, and activity levels'
  },
  {
    title: 'Predictive Intervention',
    description: 'Suggests optimal intervention timing before critical events'
  },
  {
    title: '60% Fewer False Alarms',
    description: 'Reduces unnecessary alerts through intelligent filtering'
  }
]
</script>
