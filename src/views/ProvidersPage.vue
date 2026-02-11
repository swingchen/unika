<!--
  For Providers 页面
  面向医疗提供者的完整内容页
-->

<template>
  <AppLayout>
    <!-- Hero Section -->
    <section class="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-secondary-50 pt-24 pb-16">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-extrabold text-neutral-900 mb-6 leading-[1.1] tracking-[-0.02em]">
            Empower Your Practice with
            <span class="gradient-text block mt-1.5 md:mt-2 font-extrabold">Remote Patient Monitoring</span>
          </h1>
          <p class="text-base md:text-lg lg:text-xl text-neutral-600 mb-8 leading-relaxed">
            Increase revenue, improve patient outcomes, and reduce hospital readmissions 
            with our comprehensive RPM and CCM solutions.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <RouterLink to="/request-demo" class="btn btn-primary btn-lg">
              Schedule a Demo
            </RouterLink>
            <RouterLink to="/solutions" class="btn btn-outline btn-lg">
              View Solutions
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Key Benefits for Providers -->
    <section class="section bg-white">
      <div class="container-custom">
        <div class="section-header">
          <h2 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-neutral-900 tracking-tight">
            Why Healthcare Providers Choose Unika Health
          </h2>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div
            v-for="(benefit, index) in providerBenefits"
            :key="index"
            class="card card-body"
          >
            <div class="w-14 h-14 rounded-xl flex items-center justify-center mb-4"
                 :class="benefit.iconBg">
              <div v-html="benefit.icon" :class="benefit.iconColor" class="w-7 h-7"></div>
            </div>
            <h3 class="text-lg md:text-xl font-display font-bold text-neutral-900 mb-3">{{ benefit.title }}</h3>
            <p class="text-sm md:text-base text-neutral-600 leading-relaxed">{{ benefit.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Revenue Opportunities -->
    <section class="section bg-gradient-to-br from-neutral-50 to-white">
      <div class="container-custom">
        <div class="section-header">
          <h2 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-neutral-900 tracking-tight">
            New Revenue Streams
          </h2>
          <p class="text-base md:text-lg text-neutral-600 mt-4 md:mt-5 max-w-3xl mx-auto leading-relaxed">
            Generate sustainable revenue through billable RPM, CCM, and other programs 
            while delivering better care.
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          <div class="text-center p-8 bg-white rounded-2xl shadow-lg">
            <div class="text-5xl font-bold text-primary-600 mb-2">$150+</div>
            <div class="text-sm font-semibold text-neutral-900 mb-2">Per Patient/Month</div>
            <div class="text-sm text-neutral-600">Average RPM reimbursement</div>
          </div>
          <div class="text-center p-8 bg-white rounded-2xl shadow-lg">
            <div class="text-5xl font-bold text-primary-600 mb-2">$100+</div>
            <div class="text-sm font-semibold text-neutral-900 mb-2">Per Patient/Month</div>
            <div class="text-sm text-neutral-600">Average CCM reimbursement</div>
          </div>
          <div class="text-center p-8 bg-white rounded-2xl shadow-lg">
            <div class="text-5xl font-bold text-primary-600 mb-2">200+</div>
            <div class="text-sm font-semibold text-neutral-900 mb-2">Patients</div>
            <div class="text-sm text-neutral-600">Average practice capacity</div>
          </div>
        </div>

        <!-- Quick Links -->
        <div class="mt-10 flex flex-wrap justify-center gap-4">
          <RouterLink to="/roi-calculator" class="btn btn-primary">
            Calculate Your ROI
          </RouterLink>
          <RouterLink to="/case-studies" class="btn btn-outline">
            View Case Studies
          </RouterLink>
          <RouterLink to="/devices" class="btn btn-outline">
            View Devices
          </RouterLink>
          <RouterLink to="/integrations" class="btn btn-outline">
            EHR Integration
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Alert Management Section -->
    <section class="section bg-gradient-to-br from-neutral-50 to-white">
      <div class="container-custom">
        <div class="section-header">
          <h2 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-neutral-900 tracking-tight">
            Intelligent Alert Management
          </h2>
          <p class="text-base md:text-lg text-neutral-600 mt-4 md:mt-5 max-w-3xl mx-auto leading-relaxed">
            Our AI-powered alert system reduces false alarms by 60% and ensures your care team 
            focuses on patients who need immediate attention.
          </p>
        </div>

        <!-- Alert Levels -->
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div
            v-for="(level, index) in alertLevels"
            :key="index"
            class="card card-body text-center hover:shadow-xl transition-all duration-300"
            :class="level.bgClass"
          >
            <div class="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
                 :class="level.iconBg">
              <div v-html="level.icon" :class="level.iconColor" class="w-8 h-8"></div>
            </div>
            <h3 class="text-lg md:text-xl font-display font-bold text-neutral-900 mb-2">
              {{ level.name }}
            </h3>
            <p class="text-sm text-neutral-600 mb-3">{{ level.description }}</p>
            <div class="text-xs font-semibold" :class="level.badgeClass">
              {{ level.responseTime }}
            </div>
          </div>
        </div>

        <!-- Alert Workflow -->
        <div class="max-w-4xl mx-auto">
          <div class="card card-body bg-white">
            <h3 class="text-xl md:text-2xl font-display font-bold text-neutral-900 mb-6">
              Alert Processing Workflow
            </h3>
            <div class="space-y-4">
              <div
                v-for="(step, index) in alertWorkflow"
                :key="index"
                class="flex items-start space-x-4 p-4 bg-neutral-50 rounded-lg"
              >
                <div class="flex-shrink-0 w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
                  {{ index + 1 }}
                </div>
                <div class="flex-1">
                  <h4 class="font-semibold text-neutral-900 mb-1 text-sm md:text-base">{{ step.title }}</h4>
                  <p class="text-sm text-neutral-600 leading-relaxed">{{ step.description }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- AI Alert Benefits -->
        <div class="mt-10 max-w-4xl mx-auto">
          <div class="card card-body bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200">
            <div class="flex items-start space-x-4">
              <div class="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
                </svg>
              </div>
              <div class="flex-1">
                <h3 class="text-lg md:text-xl font-display font-bold text-neutral-900 mb-3">
                  How AI Reduces Alert Fatigue
                </h3>
                <p class="text-sm md:text-base text-neutral-700 leading-relaxed mb-4">
                  Traditional monitoring systems trigger alerts for any reading outside fixed thresholds, 
                  leading to alert fatigue. Our AI analyzes patterns across multiple vital signs, 
                  considers context (medication timing, daily routines), and learns from each patient's 
                  unique baseline—resulting in 60% fewer false alarms.
                </p>
                <ul class="space-y-2 text-sm text-neutral-700">
                  <li class="flex items-start">
                    <svg class="w-5 h-5 text-purple-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                    </svg>
                    <span><strong>Pattern Recognition:</strong> Identifies anomalies in multi-variable patterns, not just threshold breaches</span>
                  </li>
                  <li class="flex items-start">
                    <svg class="w-5 h-5 text-purple-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                    </svg>
                    <span><strong>Context Awareness:</strong> Considers time of day, medication timing, and activity levels</span>
                  </li>
                  <li class="flex items-start">
                    <svg class="w-5 h-5 text-purple-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                    </svg>
                    <span><strong>Personalized Baselines:</strong> Learns each patient's unique patterns to reduce false positives</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Implementation Process -->
    <section class="section bg-white">
      <div class="container-custom">
        <div class="section-header">
          <h2 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-neutral-900 tracking-tight">
            Seamless Implementation
          </h2>
          <p class="text-base md:text-lg text-neutral-600 mt-4 md:mt-5 max-w-3xl mx-auto leading-relaxed">
            We handle the heavy lifting so you can focus on patient care.
          </p>
        </div>

        <div class="max-w-3xl mx-auto space-y-6">
          <div
            v-for="(step, index) in implementationSteps"
            :key="index"
            class="flex items-start space-x-4 p-6 bg-neutral-50 rounded-xl"
          >
            <div class="flex-shrink-0 w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
              {{ index + 1 }}
            </div>
            <div class="flex-1">
              <h4 class="font-semibold text-neutral-900 mb-2">{{ step.title }}</h4>
              <p class="text-neutral-600">{{ step.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <CTASection
      title="Ready to Transform Your Practice?"
      description="Join hundreds of healthcare providers already using Unika Health to deliver exceptional patient care."
      primaryCTA="Schedule a Demo"
    />
  </AppLayout>
</template>


<script setup>
import { RouterLink } from 'vue-router'
import AppLayout from '@/layouts/AppLayout.vue'
import CTASection from '@/components/common/CTASection.vue'


const providerBenefits = [
  {
    title: 'Increase Revenue',
    description: 'Generate $150+ per patient/month through billable RPM and CCM programs with full reimbursement support.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600'
  },
  {
    title: 'Reduce Readmissions',
    description: 'Early intervention and continuous monitoring reduce hospital readmissions by up to 38%.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600'
  },
  {
    title: 'Improve Outcomes',
    description: 'Data-driven insights enable proactive interventions and better clinical decision-making.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>',
    iconBg: 'bg-red-100',
    iconColor: 'text-red-600'
  },
  {
    title: 'EHR Integration',
    description: 'Seamless integration with Epic, Cerner, Athenahealth, and other major EHR systems.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>',
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600'
  },
  {
    title: 'Dedicated Support',
    description: 'Clinical and technical support team available 24/7 to assist your practice and patients.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"/></svg>',
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600'
  },
  {
    title: 'Scalable Platform',
    description: 'Start with a few patients and scale to thousands. Our platform grows with your practice.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"/></svg>',
    iconBg: 'bg-indigo-100',
    iconColor: 'text-indigo-600'
  }
]


/**
 * 告警级别配置
 */
const alertLevels = [
  {
    name: 'Critical',
    description: 'Life-threatening conditions requiring immediate intervention',
    responseTime: '< 15 minutes',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>',
    iconBg: 'bg-red-100',
    iconColor: 'text-red-600',
    bgClass: 'border-2 border-red-200',
    badgeClass: 'text-red-700 bg-red-100 px-2 py-1 rounded-full'
  },
  {
    name: 'High',
    description: 'Significant deviations requiring prompt attention',
    responseTime: '< 2 hours',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>',
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600',
    bgClass: 'border-2 border-orange-200',
    badgeClass: 'text-orange-700 bg-orange-100 px-2 py-1 rounded-full'
  },
  {
    name: 'Medium',
    description: 'Moderate changes that need monitoring and follow-up',
    responseTime: '< 24 hours',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',
    iconBg: 'bg-yellow-100',
    iconColor: 'text-yellow-600',
    bgClass: 'border-2 border-yellow-200',
    badgeClass: 'text-yellow-700 bg-yellow-100 px-2 py-1 rounded-full'
  },
  {
    name: 'Low',
    description: 'Minor variations that are noted for trend tracking',
    responseTime: 'Next visit',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    bgClass: 'border-2 border-blue-200',
    badgeClass: 'text-blue-700 bg-blue-100 px-2 py-1 rounded-full'
  }
]


/**
 * 告警处理工作流
 */
const alertWorkflow = [
  {
    title: 'AI Analysis',
    description: 'Our AI analyzes patterns across multiple vital signs and patient context to determine alert priority and reduce false alarms.'
  },
  {
    title: 'Alert Notification',
    description: 'Alerts are sent to your care team via your preferred channel (EHR, email, SMS, or mobile app) based on severity level.'
  },
  {
    title: 'Clinical Review',
    description: 'Your clinical staff reviews the alert, patient history, and recent trends to determine the appropriate intervention.'
  },
  {
    title: 'Patient Contact',
    description: 'Care team contacts the patient (phone, video, or secure messaging) to assess the situation and provide guidance.'
  },
  {
    title: 'Intervention & Documentation',
    description: 'All interventions are automatically documented in your EHR, including medication adjustments, care plan changes, or referrals.'
  },
  {
    title: 'Follow-up Monitoring',
    description: 'The system continues monitoring to ensure the intervention was effective and tracks patient response over time.'
  }
]


const implementationSteps = [
  {
    title: 'Initial Consultation',
    description: 'We assess your practice needs and design a customized RPM/CCM program.'
  },
  {
    title: 'Staff Training',
    description: 'Comprehensive training for your clinical and administrative staff (typically 1-2 hours).'
  },
  {
    title: 'EHR Integration',
    description: 'Our team handles the technical integration with your existing EHR system.'
  },
  {
    title: 'Patient Enrollment',
    description: 'Begin enrolling eligible patients with our streamlined digital consent process.'
  },
  {
    title: 'Ongoing Support',
    description: '24/7 clinical and technical support, plus quarterly business reviews to optimize performance.'
  }
]
</script>
