<!--
  Solutions 总览页面
  展示所有解决方案
-->

<template>
  <AppLayout>
    <!-- Hero Section -->
    <section class="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-secondary-50 pt-24 pb-16">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-extrabold text-neutral-900 mb-6 leading-[1.1] tracking-[-0.02em]">
            Comprehensive Healthcare
            <span class="gradient-text block mt-1.5 md:mt-2 font-extrabold">Solutions</span>
          </h1>
          <p class="text-base md:text-lg lg:text-xl text-neutral-600 mb-8 leading-relaxed">
            From remote patient monitoring to value-based care, we offer a complete suite 
            of solutions to transform your practice and improve patient outcomes.
          </p>
        </div>
      </div>
    </section>

    <!-- Solutions Grid -->
    <section class="section bg-white">
      <div class="container-custom">
        <div class="grid md:grid-cols-2 gap-8">
          <RouterLink
            v-for="(solution, index) in solutions"
            :key="index"
            :to="solution.path"
            class="card card-body group hover:scale-105 transition-all cursor-pointer"
          >
            <!-- Header -->
            <div class="flex items-start justify-between mb-4">
              <div 
                class="w-16 h-16 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform"
                :class="solution.iconBg"
              >
                <div v-html="solution.icon" :class="solution.iconColor" class="w-8 h-8"></div>
              </div>
              <span class="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-semibold">
                {{ solution.tag }}
              </span>
            </div>

            <!-- Title & Description -->
            <h3 class="text-xl md:text-2xl font-display font-bold text-neutral-900 mb-3 group-hover:text-primary-600 transition-colors">
              {{ solution.title }}
            </h3>
            <p class="text-sm md:text-base text-neutral-600 mb-6 leading-relaxed">
              {{ solution.description }}
            </p>

            <!-- Key Features -->
            <div class="space-y-2 mb-6">
              <div
                v-for="(feature, idx) in solution.features"
                :key="idx"
                class="flex items-center text-sm text-neutral-700"
              >
                <svg class="w-5 h-5 text-green-600 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                {{ feature }}
              </div>
            </div>

            <!-- Learn More -->
            <div class="flex items-center text-primary-600 font-semibold mt-auto group-hover:gap-2 transition-all">
              <span>Learn more</span>
              <svg class="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Comparison Table -->
    <section class="section bg-gradient-to-br from-neutral-50 to-white">
      <div class="container-custom">
        <div class="section-header">
          <h2 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-neutral-900 tracking-tight">
            Compare Solutions
          </h2>
          <p class="text-base md:text-lg text-neutral-600 mt-4 md:mt-5 leading-relaxed">
            Choose the right program for your practice and patient population.
          </p>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full bg-white rounded-2xl shadow-lg overflow-hidden">
            <thead class="bg-primary-600 text-white">
              <tr>
                <th class="px-6 py-4 text-left">Feature</th>
                <th class="px-6 py-4 text-center">RPM</th>
                <th class="px-6 py-4 text-center">CCM</th>
                <th class="px-6 py-4 text-center">CGM</th>
                <th class="px-6 py-4 text-center">VBC</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-neutral-200">
              <tr v-for="(row, index) in comparisonData" :key="index">
                <td class="px-6 py-4 font-medium text-neutral-900">{{ row.feature }}</td>
                <td class="px-6 py-4 text-center">
                  <span v-html="row.rpm"></span>
                </td>
                <td class="px-6 py-4 text-center">
                  <span v-html="row.ccm"></span>
                </td>
                <td class="px-6 py-4 text-center">
                  <span v-html="row.cgm"></span>
                </td>
                <td class="px-6 py-4 text-center">
                  <span v-html="row.vbc"></span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <CTASection
      title="Not Sure Which Solution Is Right for You?"
      description="Schedule a consultation with our team to discuss your specific needs and patient population."
      primaryCTA="Talk to an Expert"
    />
  </AppLayout>
</template>


<script setup>
import { RouterLink } from 'vue-router'
import AppLayout from '@/layouts/AppLayout.vue'
import CTASection from '@/components/common/CTASection.vue'


const solutions = [
  {
    title: 'Remote Patient Monitoring (RPM)',
    description: 'Monitor vital signs and health metrics in real-time with FDA-cleared devices and automated alerts.',
    tag: 'Most Popular',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    path: '/solutions/rpm',
    features: [
      'Blood pressure, glucose, weight, SpO2 monitoring',
      'Automated data transmission',
      'Real-time alerts for abnormal readings',
      '$150+ per patient/month reimbursement'
    ]
  },
  {
    title: 'Chronic Care Management (CCM)',
    description: 'Coordinated care for patients with multiple chronic conditions to improve quality of life.',
    tag: 'High Value',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>',
    iconBg: 'bg-red-100',
    iconColor: 'text-red-600',
    path: '/solutions/ccm',
    features: [
      'Care coordination for 2+ chronic conditions',
      'Personalized care plans',
      'Regular check-ins and medication management',
      '$100+ per patient/month reimbursement'
    ]
  },
  {
    title: 'Continuous Glucose Monitoring (CGM)',
    description: 'Real-time glucose tracking for diabetes management with intelligent alerts and insights.',
    tag: 'Specialized',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"/></svg>',
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
    path: '/solutions/cgm',
    features: [
      '24/7 glucose monitoring',
      'Hypo/hyperglycemia alerts',
      'Trend analysis and insights',
      'Integration with insulin pumps'
    ]
  },
  {
    title: 'Value-Based Care (VBC)',
    description: 'Data-driven solutions to support value-based care models and improve quality metrics.',
    tag: 'Strategic',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>',
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
    path: '/solutions/vbc',
    features: [
      'Quality measure tracking',
      'Risk stratification',
      'Population health analytics',
      'ACO/MSSP support'
    ]
  },
  {
    title: 'Advanced Primary Care (APCM)',
    description: 'Comprehensive care management for complex patient populations.',
    tag: 'Premium',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>',
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600',
    path: '/solutions/apcm',
    features: [
      'Enhanced care team coordination',
      'Complex condition management',
      'Social determinants of health support',
      'Comprehensive care plans'
    ]
  }
]


const checkIcon = '<svg class="w-5 h-5 text-green-600 inline-block" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>'
const minusIcon = '<span class="text-neutral-400">—</span>'


const comparisonData = [
  {
    feature: 'Remote Device Monitoring',
    rpm: checkIcon,
    ccm: minusIcon,
    cgm: checkIcon,
    vbc: checkIcon
  },
  {
    feature: 'Care Coordination',
    rpm: minusIcon,
    ccm: checkIcon,
    cgm: minusIcon,
    vbc: checkIcon
  },
  {
    feature: 'Real-time Alerts',
    rpm: checkIcon,
    ccm: minusIcon,
    cgm: checkIcon,
    vbc: checkIcon
  },
  {
    feature: 'Population Analytics',
    rpm: minusIcon,
    ccm: minusIcon,
    cgm: minusIcon,
    vbc: checkIcon
  },
  {
    feature: 'Medicare Reimbursement',
    rpm: checkIcon,
    ccm: checkIcon,
    cgm: checkIcon,
    vbc: checkIcon
  }
]
</script>
