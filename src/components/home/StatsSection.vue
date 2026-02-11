<!--
  统计数据展示区域
  参考 realfood.gov "State of Our Health" 风格
  展示关键临床结果和业务指标 - 数据驱动、简洁突出
-->

<template>
  <section class="section bg-gradient-to-br from-neutral-50 via-white to-neutral-50 relative overflow-hidden">
    <div class="container-custom relative z-10">
      <!-- 标题区域 - 参考 realfood.gov 的大标题风格 -->
      <div class="section-header mb-8 md:mb-12">
        <h2 class="text-hierarchy-2 font-display font-bold text-neutral-900 tracking-tight stagger-title">
          The State of Patient Care
        </h2>
        <p class="text-lg md:text-xl lg:text-2xl font-medium text-neutral-700 mt-4 md:mt-6 max-w-4xl mx-auto leading-relaxed stagger-paragraph">
          Remote patient monitoring is transforming healthcare.
          <span class="block mt-2 text-neutral-600 font-normal">The data is clear.</span>
        </p>
      </div>

      <!-- 统计数据展示 - 参考 realfood.gov 的大号数字风格 -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 lg:gap-12">
        <div
          v-for="(stat, index) in stats"
          :key="index"
          class="text-center stagger-card"
        >
          <!-- 大号数字 - 参考 realfood.gov 的醒目数字 -->
          <div 
            :ref="el => { if (el) statRefs[index] = el }"
            class="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-extrabold text-primary-600 mb-3 md:mb-4 tracking-tight leading-none"
            style="font-variant-numeric: tabular-nums;"
          >
            <span v-if="stat.numericValue" :data-target="stat.numericValue" class="inline-block">{{ stat.value }}</span>
            <span v-else class="inline-block">{{ stat.value }}</span>
          </div>

          <!-- 标签 - 更大更醒目 -->
          <div class="text-base md:text-lg lg:text-xl font-bold text-neutral-900 mb-2 md:mb-3 leading-tight">
            {{ stat.label }}
          </div>

          <!-- 描述 - 简洁明了 -->
          <div class="text-sm md:text-base text-neutral-600 leading-relaxed max-w-xs mx-auto">
            {{ stat.description }}
          </div>
        </div>
      </div>

      <!-- 补充说明 -->
      <div class="mt-12 md:mt-16 text-center">
        <p class="text-xs md:text-sm text-neutral-500 leading-relaxed">
          * Based on clinical studies and aggregate patient data from 2023-2025. 
          Individual results may vary.
        </p>
      </div>
    </div>
  </section>
</template>


<script setup>
import { ref, onMounted } from 'vue'
import { useScrollAnimation } from '@/composables/useScrollAnimation'
import { animateNumber } from '@/composables/useScrollAnimation'


/**
 * 统计数据配置
 * 参考 realfood.gov "State of Our Health" 的数据展示风格
 * 使用大号数字、简洁描述、数据驱动
 */
const stats = [
  {
    value: '38%',
    label: 'Reduction in Readmissions',
    description: 'Hospital readmission rates decreased with proactive monitoring',
    numericValue: 38
  },
  {
    value: '95%',
    label: 'Patient Adherence',
    description: 'Patients actively using monitoring devices daily',
    numericValue: 95
  },
  {
    value: '< 2 hrs',
    label: 'Average Response Time',
    description: 'To critical alerts and health anomalies',
    numericValue: null // 非数字，不应用动画
  },
  {
    value: '10,000+',
    label: 'Active Patients',
    description: 'Monitored across all care programs',
    numericValue: 10000
  }
]


/**
 * 滚动动画集成
 */
const { observeElement } = useScrollAnimation({
  threshold: 0.2,
  rootMargin: '0px 0px -100px 0px'
})

const statRefs = ref([])
const animatedStats = ref(new Set())


/**
 * 获取数字值（用于计数动画）
 */
const getNumberValue = (value) => {
  // 提取数字，处理百分比、逗号等
  const match = value.toString().match(/(\d{1,3}(?:,\d{3})*)/)
  if (match) {
    return parseInt(match[1].replace(/,/g, ''))
  }
  return null
}


/**
 * 初始化数字计数动画
 */
const initNumberAnimation = () => {
  stats.forEach((stat, index) => {
    if (!stat.numericValue) return

    const element = statRefs.value[index]
    if (!element) return

    // 使用 Intersection Observer 触发动画
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animatedStats.value.has(index)) {
            animatedStats.value.add(index)
            
            const span = element.querySelector('span[data-target]')
            if (span) {
              const target = parseInt(span.getAttribute('data-target'))
              const suffix = stat.value.replace(/[\d,]+/, '') // 保留 %、+ 等后缀
              
              animateNumber(target, 2000, (current) => {
                // 格式化数字（添加逗号）
                const formatted = current.toLocaleString()
                span.textContent = formatted + suffix
              })
            }
            
            observer.unobserve(element)
          }
        })
      },
      { threshold: 0.3 }
    )

    observer.observe(element)
  })
}


/**
 * 组件挂载时初始化
 */
onMounted(() => {
  // 延迟初始化，确保 DOM 已渲染
  setTimeout(() => {
    initNumberAnimation()
  }, 300)
})
</script>
