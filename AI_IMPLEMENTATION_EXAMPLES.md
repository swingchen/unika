# AI 功能实现示例代码

本文档提供具体的代码实现示例，展示如何在现有组件中集成 AI 功能。

---

## 1. Hero Section - AI 预测性健康分析

### 实现方案 A: 在监测卡片中添加 AI 预测卡片

```vue
<!-- src/components/home/HeroSection.vue -->
<template>
  <!-- ... 现有代码 ... -->
  
  <!-- 在监测数据卡片下方添加 AI 预测卡片 -->
  <div class="glass rounded-xl md:rounded-2xl p-4 md:p-5 shadow-xl shadow-primary-500/10 border border-white/30 animate-slide-up animation-delay-600 mt-4">
    <!-- AI 标识 -->
    <div class="flex items-center mb-3">
      <div class="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-600 rounded-lg flex items-center justify-center mr-2">
        <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
        </svg>
      </div>
      <span class="text-xs md:text-sm font-semibold text-neutral-900">AI Health Forecast</span>
      <span class="ml-2 px-2 py-0.5 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">Beta</span>
    </div>
    
    <!-- 预测内容 -->
    <div class="space-y-3">
      <!-- 血压趋势预测 -->
      <div>
        <div class="flex justify-between items-center mb-1.5">
          <span class="text-xs text-neutral-600">Blood Pressure (7-day forecast)</span>
          <span class="text-xs font-semibold text-green-600 flex items-center">
            <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
            </svg>
            Stable
          </span>
        </div>
        <div class="h-2 bg-neutral-200 rounded-full overflow-hidden">
          <div class="h-full bg-gradient-to-r from-green-400 via-green-500 to-green-600 rounded-full" style="width: 85%"></div>
        </div>
        <div class="text-xs text-neutral-500 mt-1">AI predicts: 118-125/75-82 range</div>
      </div>
      
      <!-- 风险评分 -->
      <div class="pt-3 border-t border-neutral-100">
        <div class="flex justify-between items-center">
          <span class="text-xs text-neutral-600">30-day Risk Score</span>
          <span class="text-xs font-bold text-green-600">Low (12%)</span>
        </div>
        <div class="text-xs text-neutral-500 mt-1">
          Based on 30-day patterns, AI indicates low risk of complications
        </div>
      </div>
    </div>
    
    <!-- 免责声明 -->
    <div class="mt-3 pt-3 border-t border-neutral-100">
      <p class="text-xs text-neutral-400 leading-tight">
        * AI predictions are for informational purposes only. Always consult your care team for medical decisions.
      </p>
    </div>
  </div>
</template>

<script setup>
// 可以添加 API 调用来获取真实的 AI 预测数据
import { ref, onMounted } from 'vue'

const aiPrediction = ref({
  bloodPressure: {
    trend: 'stable',
    forecast: '118-125/75-82',
    confidence: 85
  },
  riskScore: {
    value: 12,
    level: 'low',
    factors: ['stable_vitals', 'good_adherence', 'no_anomalies']
  }
})

// 模拟 API 调用
onMounted(async () => {
  // const response = await fetch('/api/ai/predictions')
  // aiPrediction.value = await response.json()
})
</script>
```

---

## 2. How It Works - 增强 AI 功能描述

### 更新 Step 3 的描述和功能列表

```vue
<!-- src/components/home/HowItWorks.vue -->
<script setup>
const steps = [
  // ... step 1, 2 ...
  {
    title: 'AI-Powered Smart Alerts',
    description: 'Our advanced AI analyzes patterns across multiple vital signs, not just thresholds. Get intelligent, context-aware alerts that reduce false alarms by 60% and help your care team focus on what matters most.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>',
    iconBg: 'bg-gradient-to-br from-purple-100 to-blue-100',
    iconColor: 'text-purple-600',
    // 新增：AI 功能列表
    aiFeatures: [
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
  },
  // ... step 4 ...
]
</script>

<template>
  <!-- ... 现有代码 ... -->
  
  <!-- 在 Step 3 卡片中添加 AI 功能列表 -->
  <div 
    v-for="(step, index) in steps" 
    :key="index"
    class="card card-body flex flex-col h-full relative overflow-hidden group"
  >
    <!-- ... 现有图标和标题 ... -->
    
    <!-- 如果是 Step 3 (AI-Powered)，显示 AI 功能列表 -->
    <div v-if="step.aiFeatures" class="mt-4 space-y-2">
      <div 
        v-for="(feature, idx) in step.aiFeatures" 
        :key="idx"
        class="flex items-start space-x-2 p-2 bg-gradient-to-r from-purple-50/50 to-blue-50/50 rounded-lg"
      >
        <svg class="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
        </svg>
        <div class="flex-1">
          <div class="text-xs font-semibold text-neutral-900">{{ feature.title }}</div>
          <div class="text-xs text-neutral-600 mt-0.5">{{ feature.description }}</div>
        </div>
      </div>
    </div>
    
    <!-- ... 现有描述 ... -->
  </div>
</template>
```

---

## 3. Stats Section - 添加 AI 驱动的统计

### 新增 AI 统计卡片

```vue
<!-- src/components/home/StatsSection.vue -->
<script setup>
const stats = [
  // ... 现有统计 ...
  {
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>',
    value: '23%',
    label: 'High-Risk Patients',
    description: 'AI early detection enabled proactive intervention',
    aiPowered: true, // 标识这是 AI 驱动的统计
    aiDetails: {
      accuracy: '94%',
      interventionRate: '78%',
      preventedEvents: '1,200+'
    }
  }
]
</script>

<template>
  <!-- ... 现有代码 ... -->
  
  <!-- 在统计卡片中添加 AI 标识和详情 -->
  <div
    v-for="(stat, index) in stats"
    :key="index"
    class="text-center p-6 md:p-8 rounded-2xl bg-gradient-to-br from-neutral-50 to-white border border-neutral-200 hover:shadow-xl hover:border-primary-200 transition-all duration-300 group"
    :class="{ 'bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200': stat.aiPowered }"
  >
    <!-- AI 标识 -->
    <div v-if="stat.aiPowered" class="absolute top-3 right-3">
      <span class="px-2 py-1 bg-gradient-to-r from-purple-500 to-blue-600 text-white text-xs font-semibold rounded-full flex items-center">
        <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        </svg>
        AI-Powered
      </span>
    </div>
    
    <!-- ... 现有图标和数值 ... -->
    
    <!-- AI 详情（hover 时显示） -->
    <div v-if="stat.aiPowered && stat.aiDetails" class="mt-4 pt-4 border-t border-neutral-200 opacity-0 group-hover:opacity-100 transition-opacity">
      <div class="grid grid-cols-3 gap-2 text-xs">
        <div>
          <div class="font-semibold text-neutral-900">{{ stat.aiDetails.accuracy }}</div>
          <div class="text-neutral-500">Accuracy</div>
        </div>
        <div>
          <div class="font-semibold text-neutral-900">{{ stat.aiDetails.interventionRate }}</div>
          <div class="text-neutral-500">Intervention</div>
        </div>
        <div>
          <div class="font-semibold text-neutral-900">{{ stat.aiDetails.preventedEvents }}</div>
          <div class="text-neutral-500">Prevented</div>
        </div>
      </div>
    </div>
  </div>
</template>
```

---

## 4. Patients Page - AI 个性化健康建议

### 新增 AI Health Assistant Section

```vue
<!-- src/views/PatientsPage.vue -->
<template>
  <!-- ... 现有 sections ... -->
  
  <!-- 新增：AI Health Assistant Section -->
  <section class="section bg-gradient-to-br from-primary-50 via-white to-secondary-50">
    <div class="container-custom">
      <div class="section-header">
        <div class="flex items-center justify-center mb-4">
          <div class="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl flex items-center justify-center mr-3">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
            </svg>
          </div>
          <h2 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-neutral-900 tracking-tight">
            Your AI Health Assistant
          </h2>
        </div>
        <p class="text-base md:text-lg text-neutral-600 mt-4 md:mt-5 max-w-3xl mx-auto leading-relaxed">
          Get personalized health insights powered by AI, tailored to your unique health patterns and goals.
        </p>
      </div>

      <div class="grid md:grid-cols-2 gap-6 mt-10">
        <!-- Today's Recommendation -->
        <div class="card card-body bg-gradient-to-br from-white to-primary-50/30 border-primary-200">
          <div class="flex items-center mb-4">
            <div class="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mr-4">
              <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
              </svg>
            </div>
            <h3 class="text-lg md:text-xl font-display font-bold text-neutral-900">Today's Recommendation</h3>
          </div>
          
          <div class="space-y-3">
            <div class="p-3 bg-white rounded-lg border border-primary-100">
              <div class="flex items-start">
                <svg class="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
                </svg>
                <div>
                  <div class="font-semibold text-neutral-900 text-sm mb-1">Optimal Measurement Time</div>
                  <p class="text-sm text-neutral-600">
                    Based on your recent readings, AI suggests measuring your blood pressure 
                    in the morning (8-9 AM) for most accurate results.
                  </p>
                  <div class="text-xs text-neutral-500 mt-2 flex items-center">
                    <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
                    </svg>
                    Why: Your readings are typically 5-8 mmHg higher in the afternoon
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Weekly Insights -->
        <div class="card card-body bg-gradient-to-br from-white to-secondary-50/30 border-secondary-200">
          <div class="flex items-center mb-4">
            <div class="w-12 h-12 bg-secondary-100 rounded-xl flex items-center justify-center mr-4">
              <svg class="w-6 h-6 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
              </svg>
            </div>
            <h3 class="text-lg md:text-xl font-display font-bold text-neutral-900">Weekly Insights</h3>
          </div>
          
          <div class="space-y-2">
            <div class="flex items-start space-x-2 p-2 bg-white rounded-lg">
              <svg class="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
              </svg>
              <div class="text-sm text-neutral-700">
                <span class="font-semibold">Medication adherence:</span> Excellent (98%)
              </div>
            </div>
            
            <div class="flex items-start space-x-2 p-2 bg-white rounded-lg">
              <svg class="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M5.293 7.707a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd"/>
              </svg>
              <div class="text-sm text-neutral-700">
                <span class="font-semibold">Blood pressure:</span> Trending downward - great progress!
              </div>
            </div>
            
            <div class="flex items-start space-x-2 p-2 bg-white rounded-lg">
              <svg class="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
              </svg>
              <div class="text-sm text-neutral-700">
                <span class="font-semibold">Lifestyle tip:</span> Consider adding 10-min daily walks to improve heart health
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 免责声明 -->
      <div class="mt-8 text-center">
        <p class="text-xs text-neutral-500">
          * AI recommendations are personalized based on your health data but should not replace professional medical advice. 
          Always consult your care team for medical decisions.
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
// 可以添加 API 调用来获取真实的 AI 建议
import { ref, onMounted } from 'vue'

const aiRecommendations = ref({
  today: {
    measurementTime: '8-9 AM',
    reason: 'Your readings are typically 5-8 mmHg higher in the afternoon'
  },
  weekly: {
    adherence: 98,
    bloodPressureTrend: 'downward',
    lifestyleTip: 'Consider adding 10-min daily walks to improve heart health'
  }
})

onMounted(async () => {
  // const response = await fetch('/api/ai/recommendations')
  // aiRecommendations.value = await response.json()
})
</script>
```

---

## 5. Providers Page - AI 辅助临床决策

### 新增 AI Clinical Decision Support Section

```vue
<!-- src/views/ProvidersPage.vue -->
<template>
  <!-- ... 现有 sections ... -->
  
  <!-- 新增：AI Clinical Decision Support Section -->
  <section class="section bg-white">
    <div class="container-custom">
      <div class="section-header">
        <div class="flex items-center justify-center mb-4">
          <div class="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl flex items-center justify-center mr-3">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
            </svg>
          </div>
          <h2 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-neutral-900 tracking-tight">
            AI-Powered Clinical Decision Support
          </h2>
        </div>
        <p class="text-base md:text-lg text-neutral-600 mt-4 md:mt-5 max-w-3xl mx-auto leading-relaxed">
          Make data-driven decisions faster with AI insights that help you prioritize care and optimize outcomes.
        </p>
      </div>

      <div class="grid md:grid-cols-3 gap-6 mt-10">
        <!-- Risk Stratification -->
        <div class="card card-body bg-gradient-to-br from-red-50 to-orange-50 border-red-200">
          <div class="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center mb-4">
            <svg class="w-7 h-7 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
            </svg>
          </div>
          <h3 class="text-lg md:text-xl font-display font-bold text-neutral-900 mb-3">Risk Stratification</h3>
          <p class="text-sm md:text-base text-neutral-600 leading-relaxed mb-4">
            AI automatically categorizes patients by risk level, helping you prioritize care and allocate resources efficiently.
          </p>
          <div class="space-y-2 pt-4 border-t border-red-200">
            <div class="flex items-center justify-between text-xs">
              <span class="text-neutral-600">30-day readmission risk</span>
              <span class="font-semibold text-red-600">94% accuracy</span>
            </div>
            <div class="flex items-center justify-between text-xs">
              <span class="text-neutral-600">Complication prediction</span>
              <span class="font-semibold text-red-600">Real-time</span>
            </div>
          </div>
        </div>

        <!-- Intervention Recommendations -->
        <div class="card card-body bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200">
          <div class="w-14 h-14 bg-yellow-100 rounded-xl flex items-center justify-center mb-4">
            <svg class="w-7 h-7 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/>
            </svg>
          </div>
          <h3 class="text-lg md:text-xl font-display font-bold text-neutral-900 mb-3">Intervention Recommendations</h3>
          <p class="text-sm md:text-base text-neutral-600 leading-relaxed mb-4">
            Get AI-suggested interventions based on patient patterns, clinical guidelines, and evidence-based care pathways.
          </p>
          <div class="space-y-2 pt-4 border-t border-yellow-200">
            <div class="flex items-center justify-between text-xs">
              <span class="text-neutral-600">Evidence-based</span>
              <span class="font-semibold text-yellow-600">✓ Verified</span>
            </div>
            <div class="flex items-center justify-between text-xs">
              <span class="text-neutral-600">Priority ranking</span>
              <span class="font-semibold text-yellow-600">Auto-sorted</span>
            </div>
          </div>
        </div>

        <!-- EHR Integration -->
        <div class="card card-body bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
          <div class="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
            <svg class="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
            </svg>
          </div>
          <h3 class="text-lg md:text-xl font-display font-bold text-neutral-900 mb-3">EHR Integration</h3>
          <p class="text-sm md:text-base text-neutral-600 leading-relaxed mb-4">
            Seamlessly sync AI insights with your existing EHR system. No workflow disruption, just enhanced decision-making.
          </p>
          <div class="space-y-2 pt-4 border-t border-blue-200">
            <div class="flex items-center justify-between text-xs">
              <span class="text-neutral-600">Epic, Cerner</span>
              <span class="font-semibold text-blue-600">✓ Compatible</span>
            </div>
            <div class="flex items-center justify-between text-xs">
              <span class="text-neutral-600">HL7 FHIR</span>
              <span class="font-semibold text-blue-600">R4 Standard</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
```

---

## 6. 全局 AI 功能标识样式

### 添加到 style.css

```css
/* src/style.css */

@layer components {
  /* AI 功能标识 */
  .ai-badge {
    @apply px-2 py-1 bg-gradient-to-r from-purple-500 to-blue-600 text-white text-xs font-semibold rounded-full flex items-center;
  }
  
  /* AI 卡片特殊样式 */
  .ai-card {
    @apply bg-gradient-to-br from-purple-50/50 via-white to-blue-50/50 border-purple-200;
  }
  
  /* AI 加载动画 */
  .ai-loading {
    @apply animate-pulse;
  }
  
  /* AI 预测趋势线 */
  .ai-trend-line {
    @apply bg-gradient-to-r from-green-400 via-green-500 to-green-600;
  }
}
```

---

## 7. API 集成示例

### 创建 AI 服务 composable

```javascript
// src/composables/useAI.js
import { ref } from 'vue'

/**
 * AI 功能服务 Composable
 * 提供统一的 AI API 调用接口
 */
export function useAI() {
  const loading = ref(false)
  const error = ref(null)

  /**
   * 获取 AI 健康预测
   * @param {string} patientId - 患者 ID
   * @returns {Promise<Object>} 预测数据
   */
  const getHealthPrediction = async (patientId) => {
    loading.value = true
    error.value = null
    
    try {
      const response = await fetch(`/api/ai/predictions/${patientId}`, {
        headers: {
          'Authorization': `Bearer ${getAuthToken()}`,
          'Content-Type': 'application/json'
        }
      })
      
      if (!response.ok) {
        throw new Error('Failed to fetch AI prediction')
      }
      
      const data = await response.json()
      return data
    } catch (err) {
      error.value = err.message
      console.error('AI prediction error:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  /**
   * 获取 AI 个性化建议
   * @param {string} patientId - 患者 ID
   * @returns {Promise<Object>} 建议数据
   */
  const getPersonalizedRecommendations = async (patientId) => {
    loading.value = true
    error.value = null
    
    try {
      const response = await fetch(`/api/ai/recommendations/${patientId}`, {
        headers: {
          'Authorization': `Bearer ${getAuthToken()}`,
          'Content-Type': 'application/json'
        }
      })
      
      if (!response.ok) {
        throw new Error('Failed to fetch AI recommendations')
      }
      
      const data = await response.json()
      return data
    } catch (err) {
      error.value = err.message
      console.error('AI recommendations error:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  /**
   * 获取 AI 风险评分
   * @param {string} patientId - 患者 ID
   * @returns {Promise<Object>} 风险评分数据
   */
  const getRiskScore = async (patientId) => {
    loading.value = true
    error.value = null
    
    try {
      const response = await fetch(`/api/ai/risk-score/${patientId}`, {
        headers: {
          'Authorization': `Bearer ${getAuthToken()}`,
          'Content-Type': 'application/json'
        }
      })
      
      if (!response.ok) {
        throw new Error('Failed to fetch AI risk score')
      }
      
      const data = await response.json()
      return data
    } catch (err) {
      error.value = err.message
      console.error('AI risk score error:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  return {
    loading,
    error,
    getHealthPrediction,
    getPersonalizedRecommendations,
    getRiskScore
  }
}

// 辅助函数
function getAuthToken() {
  // 从 localStorage 或 Vuex store 获取 token
  return localStorage.getItem('auth_token') || ''
}
```

---

## 8. 使用示例

### 在组件中使用 AI 服务

```vue
<script setup>
import { ref, onMounted } from 'vue'
import { useAI } from '@/composables/useAI'

const { loading, error, getHealthPrediction, getPersonalizedRecommendations } = useAI()

const prediction = ref(null)
const recommendations = ref(null)

onMounted(async () => {
  // 获取预测数据
  prediction.value = await getHealthPrediction('patient-123')
  
  // 获取建议数据
  recommendations.value = await getPersonalizedRecommendations('patient-123')
})
</script>

<template>
  <div v-if="loading">Loading AI insights...</div>
  <div v-else-if="error" class="text-red-600">{{ error }}</div>
  <div v-else>
    <!-- 显示 AI 数据 -->
  </div>
</template>
```

---

## 📝 注意事项

1. **API 端点**: 需要后端实现相应的 AI API 端点
2. **认证**: 确保所有 AI API 调用都包含适当的认证
3. **错误处理**: 实现优雅的错误处理和降级方案
4. **性能**: 考虑缓存 AI 结果，避免频繁 API 调用
5. **隐私**: 确保符合 HIPAA 要求，不泄露患者敏感信息
6. **可访问性**: AI 功能应该有清晰的说明和免责声明

---

**下一步**: 
1. 选择 AI 服务提供商（OpenAI / Anthropic / 自建）
2. 设计后端 API 架构
3. 实现前端组件
4. 进行用户测试
