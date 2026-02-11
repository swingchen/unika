<!--
  Benefits 双栏展示组件
  分别展示 For Providers 和 For Patients 的价值
-->

<template>
  <section class="section bg-gradient-to-br from-neutral-50 to-white">
    <div class="container-custom">
      <!-- 标题 - 参考 realfood.gov 的标题样式，逐层展现 -->
      <div class="section-header">
        <h2 class="text-hierarchy-2 font-bold text-neutral-900 tracking-tight stagger-title">
          Benefits for Everyone
        </h2>
        <p class="text-base md:text-lg lg:text-xl text-neutral-600 mt-4 md:mt-6 max-w-3xl mx-auto leading-relaxed stagger-paragraph">
          Our platform delivers value to healthcare providers and patients alike, 
          creating a win-win ecosystem of care.
        </p>
      </div>

      <!-- 双栏布局 - 2026年设计趋势：添加视觉图片增强吸引力 -->
      <div class="grid lg:grid-cols-2 gap-8 md:gap-12">
        <!-- For Providers -->
        <div class="card card-body relative overflow-hidden group stagger-card">
          <!-- 背景图片 - 医疗团队协作场景 -->
          <div class="relative z-10">
          <div class="flex items-center mb-6">
            <div class="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mr-4">
              <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
              </svg>
            </div>
            <h3 class="text-xl md:text-2xl font-bold text-neutral-900">For Providers</h3>
          </div>

          <ul class="space-y-4">
            <li
              v-for="(benefit, index) in providerBenefits"
              :key="index"
              class="flex items-start"
            >
              <div class="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                <svg class="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
              </div>
              <div>
                <div class="font-semibold text-neutral-900 text-sm md:text-base">{{ benefit.title }}</div>
                <div class="text-xs md:text-sm text-neutral-600 mt-1 leading-relaxed">{{ benefit.description }}</div>
              </div>
            </li>
          </ul>

          <div class="mt-8">
            <RouterLink to="/providers" class="btn btn-primary w-full">
              Learn More for Providers
            </RouterLink>
          </div>
          </div>
        </div>

        <!-- For Patients -->
        <div class="card card-body relative overflow-hidden group stagger-card">
          <!-- 背景图片 - 患者在家使用设备场景 -->
         
          <div class="relative z-10">
          <div class="flex items-center mb-6">
            <div class="w-12 h-12 bg-secondary-100 rounded-xl flex items-center justify-center mr-4">
              <svg class="w-6 h-6 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/>
              </svg>
            </div>
            <h3 class="text-xl md:text-2xl font-bold text-neutral-900">For Patients</h3>
          </div>

          <ul class="space-y-4">
            <li
              v-for="(benefit, index) in patientBenefits"
              :key="index"
              class="flex items-start"
            >
              <div class="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                <svg class="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
              </div>
              <div>
                <div class="font-semibold text-neutral-900 text-sm md:text-base">{{ benefit.title }}</div>
                <div class="text-xs md:text-sm text-neutral-600 mt-1 leading-relaxed">{{ benefit.description }}</div>
              </div>
            </li>
          </ul>

          <div class="mt-8">
            <RouterLink to="/patients" class="btn btn-secondary w-full">
              Learn More for Patients
            </RouterLink>
          </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>


<script setup>
import { RouterLink } from 'vue-router'


/**
 * Provider Benefits 配置
 */
const providerBenefits = [
  {
    title: 'Increase Revenue',
    description: 'Generate new revenue streams through RPM, CCM, and other billable programs.'
  },
  {
    title: 'Reduce Hospital Readmissions',
    description: 'Early intervention prevents complications and reduces costly readmissions by up to 38%.'
  },
  {
    title: 'Improve Patient Outcomes',
    description: 'Data-driven insights enable proactive care and better clinical decisions.'
  },
  {
    title: 'Seamless EHR Integration',
    description: 'Automatic data sync with your existing EMR/EHR system—no duplicate entry.'
  },
  {
    title: 'Scalable & Easy to Use',
    description: 'Onboard unlimited patients with minimal training. Our team handles the heavy lifting.'
  },
  {
    title: 'Regulatory Compliance',
    description: 'HIPAA-compliant platform designed to support value-based care metrics.'
  }
]


/**
 * Patient Benefits 配置
 */
const patientBenefits = [
  {
    title: 'Stay Connected with Care Team',
    description: 'Direct messaging and video consultations from the comfort of home.'
  },
  {
    title: 'Monitor Health 24/7',
    description: 'Easy-to-use devices track vitals automatically—no complicated setup.'
  },
  {
    title: 'Prevent Health Crises',
    description: 'Early alerts help you and your doctor catch problems before they escalate.'
  },
  {
    title: 'Reduce Hospital Visits',
    description: 'Manage chronic conditions at home, reducing the need for ER trips and readmissions.'
  },
  {
    title: 'Personalized Care Plans',
    description: 'Tailored monitoring and support based on your unique health needs.'
  },
  {
    title: 'Peace of Mind',
    description: 'Know that your care team is watching over you, even when you\'re at home.'
  }
]
</script>
