<!--
  首页 Hero 区域
  视觉冲击力最强的转化核心区域
-->

<template>
  <section class="relative overflow-hidden h-full w-full min-h-screen">
    <!-- 背景图片层 - 确保覆盖整个section和视口 -->
    <div class="absolute top-0 left-0 right-0 bottom-0 w-full h-full min-h-screen overflow-hidden pointer-events-none z-0">
      <!-- 背景图片 - 确保覆盖整个视口 -->
      <div 
        class="absolute top-0 left-0 right-0 bottom-0 w-full h-full min-h-screen bg-cover bg-center bg-no-repeat"
        :style="backgroundImageStyle"
      ></div>
      <!-- 渐变遮罩层，确保文字可读性 - 使用更柔和的遮罩 -->
      <div class="absolute top-0 left-0 right-0 bottom-0 w-full h-full min-h-screen bg-gradient-to-br from-primary-50/80 via-white/70 to-secondary-50/80"></div>
      <!-- 额外的暗色遮罩，增强文字对比度 -->
      <div class="absolute top-0 left-0 right-0 bottom-0 w-full h-full min-h-screen bg-neutral-900/5"></div>
      <!-- 渐变圆形装饰 - 2026年设计趋势：更柔和的渐变光效 -->
      <div class="absolute top-0 right-0 w-96 h-96 md:w-[32rem] md:h-[32rem] bg-gradient-to-br from-primary-200/50 to-primary-300/30 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse-slow"></div>
      <div class="absolute bottom-0 left-0 w-96 h-96 md:w-[32rem] md:h-[32rem] bg-gradient-to-tr from-secondary-200/50 to-secondary-300/30 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse-slow animation-delay-400"></div>
      <!-- 额外的装饰光点 - 更精致的光效 -->
      <div class="absolute top-1/4 right-1/4 w-72 h-72 bg-gradient-to-br from-primary-100/40 to-primary-200/20 rounded-full mix-blend-multiply filter blur-2xl opacity-25"></div>
      <div class="absolute bottom-1/3 left-1/3 w-64 h-64 bg-gradient-to-tr from-secondary-100/40 to-secondary-200/20 rounded-full mix-blend-multiply filter blur-2xl opacity-20 animation-delay-600"></div>
    </div>

    <div class="container-custom relative z-10 py-6 md:py-8 lg:py-10 flex items-center min-h-screen">
      <div class="grid lg:grid-cols-2 gap-8 md:gap-10 lg:gap-12 items-center w-full">
        <!-- 左侧内容 -->
        <div class="space-y-4 md:space-y-5 lg:space-y-6 text-center lg:text-left">
          <!-- 标签 - 2026年设计趋势：更精致的玻璃态效果 -->
          <div class="inline-flex items-center px-5 py-2 bg-white/80 backdrop-blur-xl rounded-full shadow-lg shadow-neutral-900/5 border border-white/60 hover:bg-white/90 transition-all duration-300">
            <span class="w-2.5 h-2.5 bg-gradient-to-r from-green-400 to-green-500 rounded-full animate-pulse mr-3 shadow-sm shadow-green-500/50"></span>
            <span class="text-xs md:text-sm font-medium text-neutral-700 tracking-wide">
              HIPAA-Compliant Remote Patient Monitoring
            </span>
          </div>

          <!-- 主标题 - 参考 realfood.gov 的大标题风格，逐层展现 -->
          <h1 class="text-hierarchy-1 font-display font-extrabold text-neutral-900 text-balance stagger-title">
            Transform Patient Care with
            <span class="text-emphasis block mt-2 md:mt-3">Smart Monitoring</span>
          </h1>

          <!-- 副标题 - 参考 realfood.gov 的段落样式，逐层展现 -->
          <p class="text-base md:text-lg lg:text-xl text-neutral-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed mt-4 md:mt-6 stagger-paragraph">
            Empower your practice with clinically proven remote patient monitoring solutions. 
            Improve outcomes, reduce readmissions, and deliver exceptional care—anywhere.
          </p>

          <!-- CTA 按钮 - 2026年设计趋势：更流畅的微交互 -->
          <div class="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center lg:justify-start pt-1">
            <RouterLink to="/request-demo" class="btn btn-primary group shadow-xl shadow-primary-500/25 hover:shadow-2xl hover:shadow-primary-500/35">
              Request a Demo
              <svg class="w-4 h-4 ml-2 inline-block group-hover:translate-x-1.5 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </RouterLink>
            
            <RouterLink to="/solutions" class="btn btn-outline hover:bg-primary-50/80 hover:border-primary-700/80">
              Explore Solutions
            </RouterLink>
          </div>

          <!-- 信任指标 -->
          <div class="flex flex-wrap justify-center lg:justify-start gap-4 md:gap-6 pt-3 md:pt-4">
            <div class="text-center lg:text-left">
              <div class="text-xl md:text-2xl font-bold text-primary-600 mb-0.5">10K+</div>
              <div class="text-xs text-neutral-500 font-medium">Active Patients</div>
            </div>
            <div class="text-center lg:text-left">
              <div class="text-xl md:text-2xl font-bold text-primary-600 mb-0.5">500+</div>
              <div class="text-xs text-neutral-500 font-medium">Healthcare Providers</div>
            </div>
            <div class="text-center lg:text-left">
              <div class="text-xl md:text-2xl font-bold text-primary-600 mb-0.5">98%</div>
              <div class="text-xs text-neutral-500 font-medium">Patient Satisfaction</div>
            </div>
          </div>
        </div>

        <!-- 右侧视觉 -->
        <div class="relative lg:pl-6">
          <div class="space-y-3 md:space-y-4">
            <!-- 主要视觉卡片 - 2026年设计趋势：更精致的玻璃态和阴影 -->
            <div class="glass rounded-2xl md:rounded-3xl p-4 md:p-5 lg:p-6 shadow-2xl shadow-neutral-900/10 animate-float border border-white/60 hover:shadow-3xl hover:shadow-neutral-900/15 transition-all duration-500">
              <!-- 模拟监测数据仪表盘 -->
              <div class="space-y-3 md:space-y-4">
                <!-- 心率监测 -->
                <div class="flex items-center justify-between">
                  <div class="flex items-center space-x-2 md:space-x-3">
                    <div class="w-9 h-9 md:w-10 md:h-10 bg-red-50 rounded-lg md:rounded-xl flex items-center justify-center flex-shrink-0">
                      <svg class="w-4 h-4 md:w-5 md:h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd"/>
                      </svg>
                    </div>
                    <div>
                      <div class="text-xs text-neutral-500 font-medium mb-0.5">Heart Rate</div>
                      <div class="text-lg md:text-xl font-bold text-neutral-900">72 <span class="text-xs text-neutral-500 font-normal">bpm</span></div>
                    </div>
                  </div>
                  <div class="px-2 py-0.5 bg-green-50 text-green-700 rounded-full text-xs font-semibold border border-green-100">Normal</div>
                </div>

                <!-- 血压监测 -->
                <div class="flex items-center justify-between">
                  <div class="flex items-center space-x-2 md:space-x-3">
                    <div class="w-9 h-9 md:w-10 md:h-10 bg-blue-50 rounded-lg md:rounded-xl flex items-center justify-center flex-shrink-0">
                      <svg class="w-4 h-4 md:w-5 md:h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
                      </svg>
                    </div>
                    <div>
                      <div class="text-xs text-neutral-500 font-medium mb-0.5">Blood Pressure</div>
                      <div class="text-lg md:text-xl font-bold text-neutral-900">120/80</div>
                    </div>
                  </div>
                  <div class="px-2 py-0.5 bg-green-50 text-green-700 rounded-full text-xs font-semibold border border-green-100">Optimal</div>
                </div>

                <!-- 血糖监测 -->
                <div class="flex items-center justify-between">
                  <div class="flex items-center space-x-2 md:space-x-3">
                    <div class="w-9 h-9 md:w-10 md:h-10 bg-purple-50 rounded-lg md:rounded-xl flex items-center justify-center flex-shrink-0">
                      <svg class="w-4 h-4 md:w-5 md:h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"/>
                      </svg>
                    </div>
                    <div>
                      <div class="text-xs text-neutral-500 font-medium mb-0.5">Glucose Level</div>
                      <div class="text-lg md:text-xl font-bold text-neutral-900">95 <span class="text-xs text-neutral-500 font-normal">mg/dL</span></div>
                    </div>
                  </div>
                  <div class="px-2 py-0.5 bg-green-50 text-green-700 rounded-full text-xs font-semibold border border-green-100">Normal</div>
                </div>
              </div>

              <!-- 最后更新时间 -->
              <div class="mt-3 md:mt-4 pt-3 md:pt-4 border-t border-neutral-100 text-xs text-neutral-500 flex items-center">
                <span class="w-1.5 h-1.5 md:w-2 md:h-2 bg-green-500 rounded-full animate-pulse mr-2"></span>
                <span class="font-medium">Live monitoring</span>
                <span class="mx-1.5">•</span>
                <span>Updated just now</span>
              </div>
            </div>

            <!-- AI 健康预测卡片 - 2026年设计趋势：AI 驱动的智能洞察 -->
            <div class="glass rounded-xl md:rounded-2xl p-3 md:p-4 shadow-xl shadow-purple-500/15 border border-white/50 animate-slide-up animation-delay-400 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 bg-gradient-to-br from-purple-50/30 via-white/50 to-blue-50/30">
              <!-- AI 标识头部 -->
              <div class="flex items-center justify-between mb-2 md:mb-3">
                <div class="flex items-center">
                  <div class="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-purple-500 to-blue-600 rounded-lg flex items-center justify-center mr-2.5 shadow-md">
                    <svg class="w-4 h-4 md:w-5 md:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
                    </svg>
                  </div>
                  <div>
                    <div class="text-xs md:text-sm font-semibold text-neutral-900">AI Health Forecast</div>
                    <div class="text-xs text-neutral-500" v-if="!aiLoading && aiPrediction">
                      {{ aiPrediction.modelVersion }} • 85% confidence
                    </div>
                  </div>
                </div>
                <span class="px-2 py-0.5 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 rounded-full text-xs font-semibold border border-purple-200">Beta</span>
              </div>

              <!-- 加载状态 -->
              <div v-if="aiLoading" class="space-y-2">
                <div class="h-1.5 bg-neutral-200 rounded-full overflow-hidden animate-pulse">
                  <div class="h-full bg-gradient-to-r from-purple-400 to-blue-600 rounded-full" style="width: 60%"></div>
                </div>
                <div class="text-xs text-neutral-400">Analyzing health patterns...</div>
              </div>

              <!-- 预测内容 -->
              <div v-else-if="aiPrediction" class="space-y-2">
                <!-- 血压趋势预测 -->
                <div>
                  <div class="flex justify-between items-center mb-1">
                    <span class="text-xs text-neutral-600 font-medium">BP Forecast</span>
                    <span class="text-xs font-semibold flex items-center" :class="getTrendColor(aiPrediction.bloodPressure.trend)">
                      <svg class="w-2.5 h-2.5 mr-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" v-if="aiPrediction.bloodPressure.direction === 'down'">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
                      </svg>
                      <svg class="w-2.5 h-2.5 mr-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" v-else-if="aiPrediction.bloodPressure.direction === 'up'">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 17l5-5m0 0l-5-5m5 5H6"/>
                      </svg>
                      <span v-else class="w-2.5 h-2.5 mr-0.5 inline-block">—</span>
                      {{ capitalizeFirst(aiPrediction.bloodPressure.trend) }}
                    </span>
                  </div>
                  <div class="h-1.5 bg-neutral-200 rounded-full overflow-hidden">
                    <div 
                      class="h-full rounded-full transition-all duration-500" 
                      :class="getTrendGradient(aiPrediction.bloodPressure.trend)"
                      :style="{ width: `${aiPrediction.bloodPressure.confidence}%` }"
                    ></div>
                  </div>
                  <div class="text-xs text-neutral-500 mt-0.5">{{ aiPrediction.bloodPressure.forecast }}</div>
                </div>

                <!-- 风险评分 -->
                <div class="pt-2 border-t border-neutral-100">
                  <div class="flex justify-between items-center mb-1">
                    <span class="text-xs text-neutral-600 font-medium">Risk Score</span>
                    <span class="text-xs font-bold" :class="getRiskColor(aiPrediction.riskScore.level)">
                      {{ capitalizeFirst(aiPrediction.riskScore.level) }}
                    </span>
                  </div>
                  <div class="text-xs text-neutral-500 leading-snug line-clamp-2">
                    {{ aiPrediction.riskScore.message }}
                  </div>
                </div>
              </div>

              <!-- 错误状态 -->
              <div v-else-if="aiError" class="text-xs text-red-600">
                Unable to load AI prediction.
              </div>

              <!-- 免责声明 -->
              <div class="mt-2 pt-2 border-t border-neutral-100">
                <p class="text-xs text-neutral-400 leading-tight line-clamp-2">
                  * AI predictions are for informational purposes only.
                </p>
              </div>
            </div>

            <!-- Alert 通知卡片 - 2026年设计趋势：更精致的玻璃态效果 -->
            <div class="glass rounded-xl md:rounded-2xl p-3 md:p-4 shadow-xl shadow-green-500/15 border border-white/50 animate-slide-up animation-delay-600 hover:shadow-2xl hover:shadow-green-500/20 transition-all duration-500">
              <div class="flex items-start space-x-2 md:space-x-2.5">
                <div class="w-7 h-7 md:w-8 md:h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
                  <svg class="w-3.5 h-3.5 md:w-4 md:h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                  </svg>
                </div>
                <div class="flex-1 min-w-0">
                  <div class="font-semibold text-neutral-900 text-xs leading-tight">Alert Resolved</div>
                  <div class="text-xs text-neutral-600 mt-0.5 leading-snug">Patient vitals back to normal range</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>


<script setup>
import { RouterLink } from 'vue-router'
import { computed, ref, onMounted } from 'vue'
import { useAI } from '@/composables/useAI'


/**
 * 背景图片配置
 * 
 * 使用可靠的免费图片源（Pexels/Pixabay）
 * 可以切换不同的背景图片主题：
 * - medicalTech: 医疗科技/远程监测主题（推荐）
 * - healthcare: 医疗保健/健康主题
 * - care: 医患关系/关怀主题
 * - device: 医疗设备/科技主题
 * - digital: 现代医疗/数字化主题
 */
const backgroundImageOptions = {
  // 医疗科技/远程监测主题（推荐）- 使用 Pexels 简化URL
  medicalTech: 'https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg',
  // 医疗保健/健康主题
  healthcare: 'https://images.pexels.com/photos/2280568/pexels-photo-2280568.jpeg',
  // 医患关系/关怀主题
  care: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg',
  // 医疗设备/科技主题
  device: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg',
  // 现代医疗/数字化主题
  digital: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg',
  // 备用选项1：使用 Pixabay
  alternative1: 'https://cdn.pixabay.com/photo/2017/10/31/19/05/medical-2906463_1280.jpg',
  // 备用选项2：使用 Unsplash Source API（更可靠）
  alternative2: 'https://source.unsplash.com/1920x1080/?medical,healthcare,technology'
}

// 选择要使用的背景图片（可以切换不同的选项）
const backgroundImage = backgroundImageOptions.medicalTech


/**
 * 背景图片样式
 * 根据配置生成背景图片的样式对象
 * 使用 object-fit 和优化参数确保图片显示效果
 */
const backgroundImageStyle = computed(() => {
  if (!backgroundImage) {
    return {}
  }
  
  return {
    backgroundImage: `url(${backgroundImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  }
})


/**
 * AI 功能集成
 * 使用 useAI composable 获取健康预测数据
 */
const { loading: aiLoading, error: aiError, getHealthPrediction } = useAI()
const aiPrediction = ref(null)

/**
 * 组件挂载时获取 AI 预测数据
 */
onMounted(async () => {
  // 获取 AI 健康预测（使用模拟数据，无需 API key）
  aiPrediction.value = await getHealthPrediction('demo')
})


/**
 * 辅助函数：获取趋势颜色
 * 根据趋势类型返回对应的颜色类
 * 
 * @param {string} trend - 趋势类型 ('stable' | 'increasing' | 'decreasing')
 * @returns {string} Tailwind CSS 颜色类
 */
const getTrendColor = (trend) => {
  const colorMap = {
    stable: 'text-green-600',
    increasing: 'text-yellow-600',
    decreasing: 'text-blue-600'
  }
  return colorMap[trend] || 'text-neutral-600'
}

/**
 * 辅助函数：获取趋势渐变
 * 根据趋势类型返回对应的渐变类
 * 
 * @param {string} trend - 趋势类型
 * @returns {string} Tailwind CSS 渐变类
 */
const getTrendGradient = (trend) => {
  const gradientMap = {
    stable: 'bg-gradient-to-r from-green-400 via-green-500 to-green-600',
    increasing: 'bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600',
    decreasing: 'bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600'
  }
  return gradientMap[trend] || 'bg-gradient-to-r from-neutral-400 to-neutral-600'
}

/**
 * 辅助函数：获取风险颜色
 * 根据风险等级返回对应的颜色类
 * 
 * @param {string} level - 风险等级 ('low' | 'medium' | 'high')
 * @returns {string} Tailwind CSS 颜色类
 */
const getRiskColor = (level) => {
  const colorMap = {
    low: 'text-green-600',
    medium: 'text-yellow-600',
    high: 'text-red-600'
  }
  return colorMap[level] || 'text-neutral-600'
}

/**
 * 辅助函数：首字母大写
 * 
 * @param {string} str - 字符串
 * @returns {string} 首字母大写的字符串
 */
const capitalizeFirst = (str) => {
  if (!str) return ''
  return str.charAt(0).toUpperCase() + str.slice(1)
}
</script>
