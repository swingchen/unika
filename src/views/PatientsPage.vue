<!--
  For Patients 页面
  面向患者的完整内容页
-->

<template>
  <AppLayout>
    <!-- Hero Section -->
    <section class="relative overflow-hidden bg-gradient-to-br from-secondary-50 via-white to-primary-50 pt-24 pb-16">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-extrabold text-neutral-900 mb-6 leading-[1.1] tracking-[-0.02em]">
            Stay Connected with Your
            <span class="gradient-text block mt-1.5 md:mt-2 font-extrabold">Care Team from Home</span>
          </h1>
          <p class="text-base md:text-lg lg:text-xl text-neutral-600 mb-8 leading-relaxed">
            Monitor your health 24/7 with easy-to-use devices and get the support 
            you need to manage your condition—all from the comfort of home.
          </p>
          <RouterLink to="/request-demo" class="btn btn-secondary btn-lg">
            Talk to Your Doctor
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- How It Works for Patients -->
    <section class="section bg-white">
      <div class="container-custom">
        <div class="section-header">
          <h2 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-neutral-900 tracking-tight">
            How It Works
          </h2>
          <p class="text-base md:text-lg text-neutral-600 mt-4 md:mt-5 max-w-3xl mx-auto leading-relaxed">
            Getting started is simple. We'll guide you every step of the way.
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          <div
            v-for="(step, index) in patientSteps"
            :key="index"
            class="text-center"
          >
            <div class="w-20 h-20 mx-auto mb-4 bg-primary-100 rounded-full flex items-center justify-center">
              <span class="text-3xl font-bold text-primary-600">{{ index + 1 }}</span>
            </div>
            <h3 class="text-lg md:text-xl font-display font-bold text-neutral-900 mb-3">{{ step.title }}</h3>
            <p class="text-sm md:text-base text-neutral-600 leading-relaxed">{{ step.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Benefits for Patients -->
    <section class="section bg-gradient-to-br from-neutral-50 to-white">
      <div class="container-custom">
        <div class="section-header">
          <h2 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-neutral-900 tracking-tight">
            Benefits of Remote Monitoring
          </h2>
        </div>

        <div class="grid md:grid-cols-2 gap-6">
          <div
            v-for="(benefit, index) in patientBenefits"
            :key="index"
            class="flex items-start space-x-4 p-6 bg-white rounded-xl shadow-sm"
          >
            <div class="flex-shrink-0 w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <svg class="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
              </svg>
            </div>
            <div>
              <h4 class="font-semibold text-neutral-900 mb-2">{{ benefit.title }}</h4>
              <p class="text-neutral-600">{{ benefit.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Conditions We Monitor -->
    <section class="section bg-white">
      <div class="container-custom">
        <div class="section-header">
          <h2 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-neutral-900 tracking-tight">
            Conditions We Monitor
          </h2>
        </div>

        <div class="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
          <div
            v-for="(condition, index) in conditions"
            :key="index"
            class="p-4 bg-neutral-50 rounded-lg text-center hover:bg-primary-50 hover:border-primary-200 border border-transparent transition-all"
          >
            <div class="font-semibold text-neutral-900">{{ condition }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- AI Health Assistant Section - 新增 -->
    <section class="section bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      <div class="container-custom">
        <div class="section-header">
          <div class="flex items-center justify-center mb-4">
            <div class="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl flex items-center justify-center mr-3 shadow-lg">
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

        <!-- 加载状态 -->
        <div v-if="aiLoading" class="mt-10 grid md:grid-cols-2 gap-6">
          <div class="card card-body bg-gradient-to-br from-white to-primary-50/30 border-primary-200 animate-pulse">
            <div class="h-4 bg-neutral-200 rounded w-3/4 mb-4"></div>
            <div class="h-20 bg-neutral-200 rounded"></div>
          </div>
          <div class="card card-body bg-gradient-to-br from-white to-secondary-50/30 border-secondary-200 animate-pulse">
            <div class="h-4 bg-neutral-200 rounded w-3/4 mb-4"></div>
            <div class="h-20 bg-neutral-200 rounded"></div>
          </div>
        </div>

        <!-- AI 建议内容 -->
        <div v-else-if="aiRecommendations" class="mt-10 grid md:grid-cols-2 gap-6">
          <!-- Today's Recommendation -->
          <div class="card card-body bg-gradient-to-br from-white to-primary-50/30 border-primary-200 hover:shadow-xl transition-all duration-300">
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
                      in the morning ({{ aiRecommendations.today.measurementTime }}) for most accurate results.
                    </p>
                    <div class="text-xs text-neutral-500 mt-2 flex items-center">
                      <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
                      </svg>
                      Why: {{ aiRecommendations.today.reason }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Weekly Insights -->
          <div class="card card-body bg-gradient-to-br from-white to-secondary-50/30 border-secondary-200 hover:shadow-xl transition-all duration-300">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 bg-secondary-100 rounded-xl flex items-center justify-center mr-4">
                <svg class="w-6 h-6 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
                </svg>
              </div>
              <h3 class="text-lg md:text-xl font-display font-bold text-neutral-900">Weekly Insights</h3>
            </div>
            
            <div class="space-y-2">
              <div class="flex items-start space-x-2 p-2.5 bg-white rounded-lg border border-secondary-100">
                <svg class="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                </svg>
                <div class="text-sm text-neutral-700">
                  <span class="font-semibold">Medication adherence:</span> Excellent ({{ aiRecommendations.weekly.adherence }}%)
                </div>
              </div>
              
              <div class="flex items-start space-x-2 p-2.5 bg-white rounded-lg border border-secondary-100">
                <svg class="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M5.293 7.707a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd"/>
                </svg>
                <div class="text-sm text-neutral-700">
                  <span class="font-semibold">Blood pressure:</span> Trending {{ aiRecommendations.weekly.bloodPressureTrend }} - great progress!
                </div>
              </div>
              
              <div class="flex items-start space-x-2 p-2.5 bg-white rounded-lg border border-secondary-100">
                <svg class="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
                </svg>
                <div class="text-sm text-neutral-700">
                  <span class="font-semibold">Lifestyle tip:</span> {{ aiRecommendations.weekly.lifestyleTip }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 错误状态 -->
        <div v-else-if="aiError" class="mt-10 text-center">
          <div class="inline-flex items-center px-4 py-2 bg-red-50 text-red-700 rounded-lg border border-red-200">
            <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/>
            </svg>
            <span class="text-sm">Unable to load AI recommendations. Please try again later.</span>
          </div>
        </div>
        
        <!-- 免责声明 -->
        <div class="mt-8 text-center">
          <p class="text-xs text-neutral-500 leading-relaxed max-w-2xl mx-auto">
            * AI recommendations are personalized based on your health data but should not replace professional medical advice. 
            Always consult your care team for medical decisions.
          </p>
        </div>
      </div>
    </section>

    <!-- Getting Started with Your Devices - 患者教育内容 -->
    <section class="section bg-white">
      <div class="container-custom">
        <div class="section-header">
          <h2 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-neutral-900 tracking-tight">
            Getting Started with Your Devices
          </h2>
          <p class="text-base md:text-lg text-neutral-600 mt-4 md:mt-5 max-w-3xl mx-auto leading-relaxed">
            Learn how to use your monitoring devices correctly to ensure accurate readings and reliable data transmission.
          </p>
        </div>

        <!-- Device Guides Grid -->
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <div
            v-for="(guide, index) in deviceGuides"
            :key="index"
            class="card card-body hover:shadow-xl transition-all duration-300 group"
          >
            <!-- Device Icon -->
            <div class="w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                 :class="guide.iconBg">
              <div v-html="guide.icon" :class="guide.iconColor" class="w-8 h-8"></div>
            </div>

            <!-- Device Name -->
            <h3 class="text-lg md:text-xl font-display font-bold text-neutral-900 mb-3 group-hover:text-primary-600 transition-colors">
              {{ guide.name }}
            </h3>

            <!-- Quick Tips -->
            <ul class="space-y-2 mb-4">
              <li
                v-for="(tip, idx) in guide.tips"
                :key="idx"
                class="flex items-start text-sm text-neutral-600"
              >
                <svg class="w-4 h-4 text-primary-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                </svg>
                <span>{{ tip }}</span>
              </li>
            </ul>

            <!-- Video Link -->
            <div class="mt-auto pt-4 border-t border-neutral-100">
              <button class="text-primary-600 font-semibold text-sm flex items-center group-hover:gap-2 transition-all">
                <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"/>
                </svg>
                <span>Watch Video Guide</span>
              </button>
            </div>
          </div>
        </div>

        <!-- General Tips -->
        <div class="mt-10 md:mt-12">
          <div class="max-w-4xl mx-auto">
            <div class="card card-body bg-gradient-to-br from-primary-50 to-white border-primary-200">
              <h3 class="text-xl md:text-2xl font-display font-bold text-neutral-900 mb-4 flex items-center">
                <svg class="w-6 h-6 text-primary-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
                </svg>
                General Tips for Accurate Readings
              </h3>
              <div class="grid md:grid-cols-2 gap-4">
                <div
                  v-for="(tip, index) in generalTips"
                  :key="index"
                  class="flex items-start space-x-3"
                >
                  <div class="flex-shrink-0 w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center mt-0.5">
                    <span class="text-xs font-bold text-primary-600">{{ index + 1 }}</span>
                  </div>
                  <p class="text-sm md:text-base text-neutral-700 leading-relaxed">{{ tip }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Troubleshooting -->
        <div class="mt-10 md:mt-12">
          <div class="max-w-4xl mx-auto">
            <div class="section-header">
              <h3 class="text-2xl md:text-3xl font-display font-bold text-neutral-900 tracking-tight">
                Troubleshooting
              </h3>
              <p class="text-base text-neutral-600 mt-2 max-w-2xl mx-auto">
                Having issues with your device? Here are common solutions.
              </p>
            </div>

            <div class="mt-6 space-y-4">
              <div
                v-for="(issue, index) in troubleshooting"
                :key="index"
                class="card card-body bg-white"
              >
                <h4 class="font-semibold text-neutral-900 mb-2 flex items-center">
                  <svg class="w-5 h-5 text-yellow-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
                  </svg>
                  {{ issue.problem }}
                </h4>
                <p class="text-sm md:text-base text-neutral-600 leading-relaxed">{{ issue.solution }}</p>
              </div>
            </div>

            <!-- Support Contact -->
            <div class="mt-8 text-center">
              <p class="text-sm text-neutral-600 mb-4">
                Still need help? Our support team is available 24/7.
              </p>
              <div class="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="tel:+1-800-UNIKA-HP" class="btn btn-outline">
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                  </svg>
                  Call Support
                </a>
                <RouterLink to="/request-demo" class="btn btn-primary">
                  Contact Support
                </RouterLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQs for Patients -->
    <section class="section bg-gradient-to-br from-neutral-50 to-white">
      <div class="container-custom">
        <div class="section-header">
          <h2 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-neutral-900 tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div class="max-w-3xl mx-auto space-y-4">
          <div
            v-for="(faq, index) in faqs"
            :key="index"
            class="card card-body"
          >
            <h4 class="font-semibold text-neutral-900 mb-2">{{ faq.question }}</h4>
            <p class="text-neutral-600">{{ faq.answer }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <CTASection
      title="Ready to Take Control of Your Health?"
      description="Talk to your doctor about enrolling in remote patient monitoring today."
      primaryCTA="Learn More"
      :showSecondaryCTA="false"
    />
  </AppLayout>
</template>


<script setup>
import { RouterLink } from 'vue-router'
import { ref, onMounted } from 'vue'
import AppLayout from '@/layouts/AppLayout.vue'
import CTASection from '@/components/common/CTASection.vue'
import { useAI } from '@/composables/useAI'


const patientSteps = [
  {
    title: 'Enroll with Your Doctor',
    description: 'Your healthcare provider will determine if remote monitoring is right for you and enroll you in the program.'
  },
  {
    title: 'Receive Your Devices',
    description: 'We ship easy-to-use monitoring devices directly to your home with simple setup instructions.'
  },
  {
    title: 'Start Monitoring',
    description: 'Take daily readings (usually just a few minutes). Your data is automatically sent to your care team.'
  }
]


const patientBenefits = [
  {
    title: 'Stay Home, Stay Safe',
    description: 'Monitor your health from home and reduce unnecessary trips to the doctor or hospital.'
  },
  {
    title: 'Catch Problems Early',
    description: 'Your care team receives alerts if something is wrong, allowing for early intervention.'
  },
  {
    title: 'Easy to Use',
    description: 'Our devices are designed for all ages and tech comfort levels. No smartphones required.'
  },
  {
    title: 'Always Connected',
    description: 'Message your care team anytime and get support when you need it.'
  },
  {
    title: 'Better Health Outcomes',
    description: 'Patients using remote monitoring see improved health metrics and quality of life.'
  },
  {
    title: 'Peace of Mind',
    description: 'Know that your health is being monitored 24/7, giving you and your family confidence.'
  }
]


const conditions = [
  'Diabetes',
  'Hypertension',
  'Heart Failure',
  'COPD',
  'Asthma',
  'Atrial Fibrillation',
  'Chronic Kidney Disease',
  'Post-Surgical Recovery',
  'Obesity',
  'Sleep Apnea',
  'Arrhythmia',
  'And More'
]


/**
 * 设备使用指南配置
 */
const deviceGuides = [
  {
    name: 'Blood Pressure Monitor',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>',
    iconBg: 'bg-red-100',
    iconColor: 'text-red-600',
    tips: [
      'Rest for 5 minutes before measuring',
      'Sit with your back supported and feet flat on the floor',
      'Place cuff on bare arm at heart level',
      'Avoid caffeine and exercise 30 minutes before'
    ]
  },
  {
    name: 'Glucose Monitor',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"/></svg>',
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
    tips: [
      'Wash hands with warm water and dry thoroughly',
      'Use a fresh lancet for each test',
      'Apply blood to test strip immediately',
      'Record readings at the same times each day'
    ]
  },
  {
    name: 'Pulse Oximeter',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    tips: [
      'Remove nail polish if present',
      'Place finger fully into device',
      'Keep hand still during reading',
      'Wait for stable reading (usually 10-15 seconds)'
    ]
  },
  {
    name: 'Weight Scale',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"/></svg>',
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
    tips: [
      'Weigh yourself at the same time each day (morning recommended)',
      'Use the scale on a hard, flat surface',
      'Step on with bare feet',
      'Stand still until reading is complete'
    ]
  },
  {
    name: 'ECG Monitor',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>',
    iconBg: 'bg-yellow-100',
    iconColor: 'text-yellow-600',
    tips: [
      'Clean skin before placing electrodes',
      'Place device on a flat surface',
      'Keep still during recording',
      'Follow device-specific instructions'
    ]
  },
  {
    name: 'Spirometer',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',
    iconBg: 'bg-indigo-100',
    iconColor: 'text-indigo-600',
    tips: [
      'Sit upright with feet flat on floor',
      'Take a deep breath in',
      'Exhale as hard and fast as possible',
      'Repeat 3 times and record best result'
    ]
  }
]


/**
 * 通用使用技巧
 */
const generalTips = [
  'Take readings at the same time each day for consistency',
  'Avoid eating, drinking, or exercising 30 minutes before measurements',
  'Keep devices clean and stored in a safe, dry place',
  'Charge or replace batteries as needed to ensure reliable operation',
  'Contact support if you notice any device malfunctions or unusual readings',
  'Follow your care team\'s specific instructions for your condition'
]


/**
 * 故障排除指南
 */
const troubleshooting = [
  {
    problem: 'Device not transmitting data',
    solution: 'Check that the device is powered on and has cellular connectivity. If using Bluetooth, ensure it\'s enabled and paired. Restart the device and wait 5 minutes. If the issue persists, contact support.'
  },
  {
    problem: 'Inaccurate readings',
    solution: 'Ensure you\'re following the correct procedure for your device. Check that the device is properly calibrated. Make sure you\'re taking readings at the recommended times and conditions. If readings continue to seem incorrect, contact your care team.'
  },
  {
    problem: 'Device won\'t turn on',
    solution: 'Check battery level and replace if needed. Ensure the device is properly charged. Try unplugging and replugging if it\'s a plug-in device. If the device still won\'t turn on, contact support for a replacement.'
  },
  {
    problem: 'Error messages on device',
    solution: 'Refer to your device manual for specific error code meanings. Common issues include low battery, sensor errors, or connectivity problems. Try restarting the device. If error persists, contact support with the error code.'
  }
]


const faqs = [
  {
    question: 'Is remote patient monitoring covered by insurance?',
    answer: 'Yes! Medicare and most private insurance plans cover remote patient monitoring services. Your doctor\'s office will handle the billing.'
  },
  {
    question: 'Do I need a smartphone or computer?',
    answer: 'No. Our devices automatically transmit data over cellular networks. You don\'t need any technology beyond the monitoring device itself.'
  },
  {
    question: 'How often do I need to take readings?',
    answer: 'Most patients take readings once or twice daily, which typically takes less than 5 minutes. Your care team will provide specific instructions.'
  },
  {
    question: 'What happens if my readings are abnormal?',
    answer: 'Your care team is alerted immediately and will reach out to you to discuss next steps. This early intervention can prevent serious complications.'
  },
  {
    question: 'Is my health data secure?',
    answer: 'Absolutely. We use bank-level encryption and are fully HIPAA-compliant to protect your privacy and security.'
  }
]


/**
 * AI 功能集成
 * 获取个性化健康建议
 */
const { loading: aiLoading, error: aiError, getPersonalizedRecommendations } = useAI()
const aiRecommendations = ref(null)

/**
 * 组件挂载时获取 AI 建议
 */
onMounted(async () => {
  aiRecommendations.value = await getPersonalizedRecommendations('demo')
})
</script>
