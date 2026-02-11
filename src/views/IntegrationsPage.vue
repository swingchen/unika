<!--
  EHR 集成页面
  展示 EHR 集成演示和 API 文档
-->

<template>
  <AppLayout>
    <!-- Hero Section -->
    <section class="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-secondary-50 pt-24 pb-16">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-extrabold text-neutral-900 mb-6 leading-[1.1] tracking-[-0.02em]">
            Seamless EHR
            <span class="gradient-text block mt-1.5 md:mt-2 font-extrabold">Integration</span>
          </h1>
          <p class="text-base md:text-lg lg:text-xl text-neutral-600 mb-8 leading-relaxed">
            Connect Unika Health with your existing EHR system for seamless data flow, 
            automated documentation, and streamlined workflows.
          </p>
        </div>
      </div>
    </section>

    <!-- Supported EHR Systems -->
    <section class="section bg-white">
      <div class="container-custom">
        <div class="section-header">
          <h2 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-neutral-900 tracking-tight">
            Supported EHR Systems
          </h2>
          <p class="text-base md:text-lg text-neutral-600 mt-4 md:mt-5 max-w-3xl mx-auto leading-relaxed">
            We integrate with all major EHR platforms to ensure seamless data exchange and workflow integration.
          </p>
        </div>

        <!-- EHR Grid -->
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          <div
            v-for="(ehr, index) in ehrSystems"
            :key="index"
            class="card card-body text-center hover:shadow-xl transition-all duration-300 group"
          >
            <!-- EHR Logo Placeholder -->
            <div class="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-neutral-100 to-neutral-50 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <div v-html="ehr.icon" class="w-10 h-10 text-neutral-600"></div>
            </div>

            <!-- EHR Name -->
            <h3 class="text-lg md:text-xl font-display font-bold text-neutral-900 mb-2 group-hover:text-primary-600 transition-colors">
              {{ ehr.name }}
            </h3>

            <!-- Integration Status -->
            <div class="flex items-center justify-center mb-3">
              <span class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold border border-green-200">
                {{ ehr.status }}
              </span>
            </div>

            <!-- Integration Details -->
            <ul class="space-y-2 text-sm text-neutral-600">
              <li class="flex items-center justify-center">
                <svg class="w-4 h-4 text-green-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                {{ ehr.integrationType }}
              </li>
              <li class="flex items-center justify-center">
                <svg class="w-4 h-4 text-green-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                {{ ehr.setupTime }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Integration Features -->
    <section class="section bg-gradient-to-br from-neutral-50 to-white">
      <div class="container-custom">
        <div class="section-header">
          <h2 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-neutral-900 tracking-tight">
            Integration Capabilities
          </h2>
          <p class="text-base md:text-lg text-neutral-600 mt-4 md:mt-5 max-w-3xl mx-auto leading-relaxed">
            Our integration supports bidirectional data flow, automated documentation, and real-time synchronization.
          </p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="(feature, index) in integrationFeatures"
            :key="index"
            class="card card-body hover:shadow-xl transition-all duration-300"
          >
            <div class="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center mb-4">
              <div v-html="feature.icon" class="w-6 h-6 text-primary-600"></div>
            </div>
            <h3 class="text-lg md:text-xl font-display font-bold text-neutral-900 mb-3">
              {{ feature.title }}
            </h3>
            <p class="text-sm md:text-base text-neutral-600 leading-relaxed">
              {{ feature.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Integration Process -->
    <section class="section bg-white">
      <div class="container-custom">
        <div class="section-header">
          <h2 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-neutral-900 tracking-tight">
            Integration Process
          </h2>
          <p class="text-base md:text-lg text-neutral-600 mt-4 md:mt-5 max-w-3xl mx-auto leading-relaxed">
            Our team handles the entire integration process—from initial setup to go-live support.
          </p>
        </div>

        <div class="max-w-4xl mx-auto">
          <div class="space-y-6">
            <div
              v-for="(step, index) in integrationSteps"
              :key="index"
              class="flex items-start space-x-4 p-6 bg-gradient-to-br from-neutral-50 to-white rounded-xl border border-neutral-200 hover:shadow-md transition-all"
            >
              <div class="flex-shrink-0 w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                {{ index + 1 }}
              </div>
              <div class="flex-1">
                <h4 class="font-semibold text-neutral-900 mb-2 text-base md:text-lg">{{ step.title }}</h4>
                <p class="text-sm md:text-base text-neutral-600 leading-relaxed">{{ step.description }}</p>
                <div v-if="step.duration" class="mt-2 text-xs text-neutral-500">
                  <svg class="w-4 h-4 inline-block mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  Typical duration: {{ step.duration }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- API Documentation -->
    <section class="section bg-gradient-to-br from-neutral-50 to-white">
      <div class="container-custom">
        <div class="section-header">
          <h2 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-neutral-900 tracking-tight">
            API Documentation
          </h2>
          <p class="text-base md:text-lg text-neutral-600 mt-4 md:mt-5 max-w-3xl mx-auto leading-relaxed">
            For custom integrations or advanced use cases, our RESTful API provides full programmatic access.
          </p>
        </div>

        <div class="max-w-4xl mx-auto">
          <div class="card card-body bg-white">
            <div class="grid md:grid-cols-2 gap-8">
              <div>
                <h3 class="font-semibold text-neutral-900 mb-4 flex items-center">
                  <svg class="w-5 h-5 text-primary-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>
                  </svg>
                  RESTful API
                </h3>
                <ul class="space-y-2 text-sm text-neutral-600">
                  <li class="flex items-start">
                    <span class="text-primary-600 mr-2">•</span>
                    <span>RESTful architecture with JSON responses</span>
                  </li>
                  <li class="flex items-start">
                    <span class="text-primary-600 mr-2">•</span>
                    <span>OAuth 2.0 authentication</span>
                  </li>
                  <li class="flex items-start">
                    <span class="text-primary-600 mr-2">•</span>
                    <span>Comprehensive API documentation</span>
                  </li>
                  <li class="flex items-start">
                    <span class="text-primary-600 mr-2">•</span>
                    <span>Sandbox environment for testing</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 class="font-semibold text-neutral-900 mb-4 flex items-center">
                  <svg class="w-5 h-5 text-primary-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                  </svg>
                  Integration Standards
                </h3>
                <ul class="space-y-2 text-sm text-neutral-600">
                  <li class="flex items-start">
                    <span class="text-primary-600 mr-2">•</span>
                    <span>HL7 FHIR R4 compliant</span>
                  </li>
                  <li class="flex items-start">
                    <span class="text-primary-600 mr-2">•</span>
                    <span>SMART on FHIR support</span>
                  </li>
                  <li class="flex items-start">
                    <span class="text-primary-600 mr-2">•</span>
                    <span>Webhook support for real-time events</span>
                  </li>
                  <li class="flex items-start">
                    <span class="text-primary-600 mr-2">•</span>
                    <span>HIPAA-compliant data transmission</span>
                  </li>
                </ul>
              </div>
            </div>

            <!-- API Documentation CTA -->
            <div class="mt-8 pt-8 border-t border-neutral-200">
              <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 class="font-semibold text-neutral-900 mb-1">Need API Access?</h4>
                  <p class="text-sm text-neutral-600">Contact our technical team for API credentials and documentation.</p>
                </div>
                <RouterLink to="/request-demo" class="btn btn-primary">
                  Request API Access
                </RouterLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <CTASection
      title="Ready to Integrate?"
      description="Schedule a consultation with our integration team to discuss your EHR integration needs."
      primaryCTA="Schedule Integration Consultation"
    />
  </AppLayout>
</template>


<script setup>
import { RouterLink } from 'vue-router'
import AppLayout from '@/layouts/AppLayout.vue'
import CTASection from '@/components/common/CTASection.vue'


/**
 * 支持的 EHR 系统配置
 */
const ehrSystems = [
  {
    name: 'Epic',
    status: 'Fully Integrated',
    integrationType: 'Native Integration',
    setupTime: '2-4 weeks',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>'
  },
  {
    name: 'Cerner',
    status: 'Fully Integrated',
    integrationType: 'Native Integration',
    setupTime: '2-4 weeks',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>'
  },
  {
    name: 'Athenahealth',
    status: 'Fully Integrated',
    integrationType: 'API Integration',
    setupTime: '2-3 weeks',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>'
  },
  {
    name: 'Allscripts',
    status: 'Fully Integrated',
    integrationType: 'API Integration',
    setupTime: '2-3 weeks',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>'
  },
  {
    name: 'eClinicalWorks',
    status: 'Fully Integrated',
    integrationType: 'API Integration',
    setupTime: '2-3 weeks',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>'
  },
  {
    name: 'NextGen',
    status: 'Fully Integrated',
    integrationType: 'API Integration',
    setupTime: '2-3 weeks',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>'
  },
  {
    name: 'Greenway Health',
    status: 'Fully Integrated',
    integrationType: 'API Integration',
    setupTime: '2-3 weeks',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>'
  },
  {
    name: 'Custom EHR',
    status: 'Available',
    integrationType: 'Custom Integration',
    setupTime: '4-6 weeks',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/></svg>'
  }
]


/**
 * 集成功能配置
 */
const integrationFeatures = [
  {
    title: 'Bidirectional Data Sync',
    description: 'Patient data flows both ways—from devices to EHR and from EHR to our platform for complete visibility.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"/></svg>'
  },
  {
    title: 'Automated Documentation',
    description: 'Vital signs and monitoring data automatically populate in patient charts—no manual entry required.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>'
  },
  {
    title: 'Real-Time Alerts',
    description: 'Critical alerts from our platform automatically appear in your EHR workflow for immediate attention.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>'
  },
  {
    title: 'Single Sign-On (SSO)',
    description: 'Providers can access our platform directly from their EHR using existing credentials.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>'
  },
  {
    title: 'Patient Context',
    description: 'View RPM data alongside other patient information in your EHR for comprehensive care decisions.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>'
  },
  {
    title: 'Audit Trail',
    description: 'Complete audit logs of all data exchanges for compliance and troubleshooting.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>'
  }
]


/**
 * 集成流程配置
 */
const integrationSteps = [
  {
    title: 'Initial Consultation',
    description: 'Our integration team meets with your IT team to understand your EHR setup, requirements, and workflow needs.',
    duration: '1-2 hours'
  },
  {
    title: 'Integration Planning',
    description: 'We create a detailed integration plan, including data mapping, workflow design, and testing strategy.',
    duration: '1 week'
  },
  {
    title: 'Development & Testing',
    description: 'Our team develops and tests the integration in a sandbox environment, working closely with your IT team.',
    duration: '1-2 weeks'
  },
  {
    title: 'User Acceptance Testing',
    description: 'Your team tests the integration in a staging environment to ensure it meets your requirements.',
    duration: '1 week'
  },
  {
    title: 'Go-Live & Support',
    description: 'We deploy the integration to production and provide ongoing support to ensure smooth operation.',
    duration: 'Ongoing'
  }
]
</script>
