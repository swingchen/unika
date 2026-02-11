<!--
  设备详情页
  展示支持的 FDA-cleared 设备清单
-->

<template>
  <AppLayout>
    <!-- Hero Section -->
    <section class="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-secondary-50 pt-24 pb-16">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-extrabold text-neutral-900 mb-6 leading-[1.1] tracking-[-0.02em]">
            FDA-Cleared
            <span class="gradient-text block mt-1.5 md:mt-2 font-extrabold">Monitoring Devices</span>
          </h1>
          <p class="text-base md:text-lg lg:text-xl text-neutral-600 mb-8 leading-relaxed">
            All devices are FDA-cleared, clinically validated, and designed for easy home use. 
            We handle device procurement, shipping, and setup—so you don't have to.
          </p>
        </div>
      </div>
    </section>

    <!-- Device Categories -->
    <section class="section bg-white">
      <div class="container-custom">
        <div class="section-header">
          <h2 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-neutral-900 tracking-tight">
            Device Categories
          </h2>
          <p class="text-base md:text-lg text-neutral-600 mt-4 md:mt-5 max-w-3xl mx-auto leading-relaxed">
            We support a comprehensive range of medical-grade devices for remote patient monitoring.
          </p>
        </div>

        <!-- Device Grid -->
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <div
            v-for="(category, index) in deviceCategories"
            :key="index"
            class="card card-body hover:shadow-xl transition-all duration-300 group"
          >
            <!-- Category Icon -->
            <div class="w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                 :class="category.iconBg">
              <div v-html="category.icon" :class="category.iconColor" class="w-8 h-8"></div>
            </div>

            <!-- Category Title -->
            <h3 class="text-xl md:text-2xl font-display font-bold text-neutral-900 mb-3 group-hover:text-primary-600 transition-colors">
              {{ category.name }}
            </h3>

            <!-- Category Description -->
            <p class="text-sm md:text-base text-neutral-600 mb-4 leading-relaxed">
              {{ category.description }}
            </p>

            <!-- Supported Devices List -->
            <ul class="space-y-2 mb-6">
              <li
                v-for="(device, idx) in category.devices"
                :key="idx"
                class="flex items-center text-sm text-neutral-700"
              >
                <svg class="w-4 h-4 text-green-600 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                {{ device }}
              </li>
            </ul>

            <!-- Learn More Link -->
            <RouterLink 
              :to="category.learnMorePath" 
              class="text-primary-600 font-semibold text-sm flex items-center group-hover:gap-2 transition-all"
            >
              <span>Learn more</span>
              <svg class="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Device Features -->
    <section class="section bg-gradient-to-br from-neutral-50 to-white">
      <div class="container-custom">
        <div class="section-header">
          <h2 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-neutral-900 tracking-tight">
            Why Our Devices?
          </h2>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="(feature, index) in deviceFeatures"
            :key="index"
            class="flex items-start space-x-4 p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all"
          >
            <div class="flex-shrink-0 w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center">
              <div v-html="feature.icon" class="w-6 h-6 text-primary-600"></div>
            </div>
            <div>
              <h4 class="font-semibold text-neutral-900 mb-2 text-sm md:text-base">{{ feature.title }}</h4>
              <p class="text-xs md:text-sm text-neutral-600 leading-relaxed">{{ feature.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Device Setup Process -->
    <section class="section bg-white">
      <div class="container-custom">
        <div class="section-header">
          <h2 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-neutral-900 tracking-tight">
            Simple Setup Process
          </h2>
          <p class="text-base md:text-lg text-neutral-600 mt-4 md:mt-5 max-w-3xl mx-auto leading-relaxed">
            We handle everything from device procurement to patient onboarding.
          </p>
        </div>

        <div class="max-w-4xl mx-auto">
          <div class="grid md:grid-cols-4 gap-6">
            <div
              v-for="(step, index) in setupSteps"
              :key="index"
              class="text-center"
            >
              <div class="relative mb-4">
                <!-- Step Number -->
                <div class="w-16 h-16 mx-auto bg-gradient-to-br from-primary-600 to-primary-700 rounded-full flex items-center justify-center shadow-lg shadow-primary-500/30">
                  <span class="text-2xl font-bold text-white">{{ index + 1 }}</span>
                </div>
                <!-- Connector Line (Desktop only) -->
                <div 
                  v-if="index < setupSteps.length - 1"
                  class="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-primary-300 to-primary-200"
                  style="width: calc(100% - 4rem); margin-left: 4rem;"
                ></div>
              </div>
              <h4 class="font-semibold text-neutral-900 mb-2 text-sm md:text-base">{{ step.title }}</h4>
              <p class="text-xs md:text-sm text-neutral-600 leading-relaxed">{{ step.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Device Compatibility -->
    <section class="section bg-gradient-to-br from-neutral-50 to-white">
      <div class="container-custom">
        <div class="section-header">
          <h2 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-neutral-900 tracking-tight">
            Device Compatibility
          </h2>
          <p class="text-base md:text-lg text-neutral-600 mt-4 md:mt-5 max-w-3xl mx-auto leading-relaxed">
            All devices automatically sync data to our secure cloud platform—no manual entry required.
          </p>
        </div>

        <div class="max-w-4xl mx-auto">
          <div class="card card-body bg-white">
            <div class="grid md:grid-cols-2 gap-8">
              <div>
                <h3 class="font-semibold text-neutral-900 mb-4 flex items-center">
                  <svg class="w-5 h-5 text-green-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                  </svg>
                  Automatic Data Transmission
                </h3>
                <ul class="space-y-2 text-sm text-neutral-600">
                  <li class="flex items-start">
                    <span class="text-primary-600 mr-2">•</span>
                    <span>Cellular connectivity (no Wi-Fi required)</span>
                  </li>
                  <li class="flex items-start">
                    <span class="text-primary-600 mr-2">•</span>
                    <span>Bluetooth-enabled devices</span>
                  </li>
                  <li class="flex items-start">
                    <span class="text-primary-600 mr-2">•</span>
                    <span>Real-time data sync</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 class="font-semibold text-neutral-900 mb-4 flex items-center">
                  <svg class="w-5 h-5 text-green-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                  </svg>
                  Patient-Friendly Design
                </h3>
                <ul class="space-y-2 text-sm text-neutral-600">
                  <li class="flex items-start">
                    <span class="text-primary-600 mr-2">•</span>
                    <span>Large, easy-to-read displays</span>
                  </li>
                  <li class="flex items-start">
                    <span class="text-primary-600 mr-2">•</span>
                    <span>One-button operation</span>
                  </li>
                  <li class="flex items-start">
                    <span class="text-primary-600 mr-2">•</span>
                    <span>Voice-guided instructions</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <CTASection
      title="Ready to Get Started?"
      description="Contact us to learn more about our device options and how we can support your practice."
      primaryCTA="Request Device Information"
    />
  </AppLayout>
</template>


<script setup>
import { RouterLink } from 'vue-router'
import AppLayout from '@/layouts/AppLayout.vue'
import CTASection from '@/components/common/CTASection.vue'


/**
 * 设备分类配置
 */
const deviceCategories = [
  {
    name: 'Blood Pressure Monitors',
    description: 'FDA-cleared automatic blood pressure monitors for accurate home monitoring.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>',
    iconBg: 'bg-red-100',
    iconColor: 'text-red-600',
    devices: [
      'Omron Series 10',
      'Withings BPM Connect',
      'iHealth BP7',
      'A&D Medical UA-767F'
    ],
    learnMorePath: '/solutions/rpm'
  },
  {
    name: 'Glucose Monitors',
    description: 'Connected glucometers for diabetes management with automatic data sync.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"/></svg>',
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
    devices: [
      'OneTouch Verio Flex',
      'FreeStyle Libre',
      'Contour Next One',
      'Accu-Chek Guide'
    ],
    learnMorePath: '/solutions/cgm'
  },
  {
    name: 'Pulse Oximeters',
    description: 'Finger pulse oximeters for SpO2 and heart rate monitoring.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    devices: [
      'Masimo MightySat',
      'Nonin Onyx Vantage',
      'iHealth Air',
      'Wellue O2Ring'
    ],
    learnMorePath: '/solutions/rpm'
  },
  {
    name: 'Weight Scales',
    description: 'Smart scales with body composition analysis for comprehensive health tracking.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"/></svg>',
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
    devices: [
      'Withings Body+',
      'iHealth Nexus',
      'Eufy Smart Scale',
      'QardioBase 2'
    ],
    learnMorePath: '/solutions/rpm'
  },
  {
    name: 'ECG Monitors',
    description: 'Portable ECG devices for heart rhythm monitoring and arrhythmia detection.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>',
    iconBg: 'bg-yellow-100',
    iconColor: 'text-yellow-600',
    devices: [
      'KardiaMobile 6L',
      'AliveCor KardiaMobile',
      'Apple Watch ECG',
      'Samsung Galaxy Watch ECG'
    ],
    learnMorePath: '/solutions/rpm'
  },
  {
    name: 'Spirometers',
    description: 'Digital spirometers for lung function monitoring in COPD and asthma patients.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',
    iconBg: 'bg-indigo-100',
    iconColor: 'text-indigo-600',
    devices: [
      'Propeller Health',
      'Cohero Health',
      'NuvoAir',
      'Vitalograph'
    ],
    learnMorePath: '/solutions/rpm'
  }
]


/**
 * 设备特性配置
 */
const deviceFeatures = [
  {
    title: 'FDA-Cleared',
    description: 'All devices are FDA-cleared and clinically validated for accuracy and safety.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>'
  },
  {
    title: 'Automatic Sync',
    description: 'Data automatically transmits to our secure cloud platform—no manual entry needed.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>'
  },
  {
    title: 'Easy to Use',
    description: 'Designed for all ages and tech comfort levels. Large displays and simple controls.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>'
  },
  {
    title: 'Cellular Connectivity',
    description: 'No Wi-Fi required. Devices use cellular networks for reliable data transmission.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0"/></svg>'
  },
  {
    title: 'Device Management',
    description: 'We handle device procurement, shipping, setup, and ongoing support.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>'
  },
  {
    title: '24/7 Support',
    description: 'Dedicated support team available to help patients with device setup and troubleshooting.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"/></svg>'
  }
]


/**
 * 设备设置流程
 */
const setupSteps = [
  {
    title: 'Device Selection',
    description: 'We recommend the right devices based on patient conditions and needs.'
  },
  {
    title: 'Device Shipping',
    description: 'Devices are shipped directly to patients\' homes with setup instructions.'
  },
  {
    title: 'Patient Onboarding',
    description: 'Our support team guides patients through device setup via phone or video call.'
  },
  {
    title: 'Automatic Monitoring',
    description: 'Devices automatically sync data to our platform—no patient action required.'
  }
]
</script>
