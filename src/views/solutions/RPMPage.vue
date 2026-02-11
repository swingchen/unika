<!--
  Remote Patient Monitoring (RPM) Solution Page
-->

<template>
  <AppLayout>
    <SolutionTemplate
      title="Remote Patient Monitoring (RPM)"
      description="Monitor vital signs and health metrics in real-time with FDA-cleared devices, automated alerts, and seamless EHR integration."
      :icon="icon"
      iconBg="bg-blue-100"
      iconColor="text-blue-600"
      :features="features"
      :steps="steps"
      :benefits="benefits"
    >
      <!-- Custom content section -->
      <section class="section bg-gradient-to-br from-neutral-50 to-white">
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
              class="p-4 bg-white rounded-lg text-center border border-neutral-200 hover:border-primary-300 transition-colors"
            >
              {{ condition }}
            </div>
          </div>

          <!-- Device Information Link -->
          <div class="mt-10 text-center">
            <RouterLink to="/devices" class="btn btn-outline btn-lg">
              View Supported Devices
            </RouterLink>
          </div>
        </div>
      </section>

      <!-- Clinical Reports Section -->
      <section class="section bg-gradient-to-br from-neutral-50 to-white">
        <div class="container-custom">
          <div class="section-header">
            <h2 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-neutral-900 tracking-tight">
              Automated Clinical Reports
            </h2>
            <p class="text-base md:text-lg text-neutral-600 mt-4 md:mt-5 max-w-3xl mx-auto leading-relaxed">
              Comprehensive reports automatically generated from patient monitoring data, 
              ready for your EHR and clinical documentation.
            </p>
          </div>

          <div class="grid md:grid-cols-2 gap-8">
            <!-- Report Features -->
            <div class="space-y-6">
              <div
                v-for="(feature, index) in reportFeatures"
                :key="index"
                class="flex items-start space-x-4 p-5 bg-white rounded-xl shadow-sm hover:shadow-md transition-all"
              >
                <div class="flex-shrink-0 w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center">
                  <div v-html="feature.icon" class="w-6 h-6 text-primary-600"></div>
                </div>
                <div>
                  <h4 class="font-semibold text-neutral-900 mb-2 text-sm md:text-base">{{ feature.title }}</h4>
                  <p class="text-sm text-neutral-600 leading-relaxed">{{ feature.description }}</p>
                </div>
              </div>
            </div>

            <!-- Report Example -->
            <div class="card card-body bg-white">
              <h3 class="text-lg md:text-xl font-display font-bold text-neutral-900 mb-4">
                Report Contents
              </h3>
              <div class="space-y-3">
                <div
                  v-for="(item, index) in reportContents"
                  :key="index"
                  class="flex items-start space-x-3 p-3 bg-neutral-50 rounded-lg"
                >
                  <svg class="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                  </svg>
                  <span class="text-sm text-neutral-700">{{ item }}</span>
                </div>
              </div>

              <!-- Export Options -->
              <div class="mt-6 pt-6 border-t border-neutral-200">
                <h4 class="font-semibold text-neutral-900 mb-3 text-sm md:text-base">Export Formats</h4>
                <div class="flex flex-wrap gap-2">
                  <span class="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-semibold">PDF</span>
                  <span class="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-semibold">HL7 FHIR</span>
                  <span class="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-semibold">CSV</span>
                  <span class="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-semibold">EHR Direct</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Report Generation Info -->
          <div class="mt-10 max-w-4xl mx-auto">
            <div class="card card-body bg-gradient-to-br from-blue-50 to-primary-50 border-blue-200">
              <div class="flex items-start space-x-4">
                <div class="flex-shrink-0 w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                  <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                  </svg>
                </div>
                <div class="flex-1">
                  <h3 class="text-lg md:text-xl font-display font-bold text-neutral-900 mb-3">
                    Automatic Report Generation
                  </h3>
                  <p class="text-sm md:text-base text-neutral-700 leading-relaxed mb-4">
                    Reports are automatically generated on a monthly basis or can be created on-demand. 
                    All reports are formatted according to CMS guidelines and can be directly imported 
                    into your EHR system, eliminating manual documentation and saving your staff hours each week.
                  </p>
                  <ul class="space-y-2 text-sm text-neutral-700">
                    <li class="flex items-start">
                      <svg class="w-5 h-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                      </svg>
                      <span><strong>Monthly Reports:</strong> Automatically generated and sent to your EHR on the 1st of each month</span>
                    </li>
                    <li class="flex items-start">
                      <svg class="w-5 h-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                      </svg>
                      <span><strong>On-Demand Reports:</strong> Generate reports anytime for specific patients or date ranges</span>
                    </li>
                    <li class="flex items-start">
                      <svg class="w-5 h-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                      </svg>
                      <span><strong>EHR Integration:</strong> Reports automatically populate in patient charts—no manual entry required</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SolutionTemplate>
  </AppLayout>
</template>


<script setup>
import { RouterLink } from 'vue-router'
import AppLayout from '@/layouts/AppLayout.vue'
import SolutionTemplate from '@/components/solutions/SolutionTemplate.vue'


const icon = '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>'


const features = [
  {
    title: 'FDA-Cleared Devices',
    description: 'Blood pressure monitors, glucometers, pulse oximeters, weight scales, and more—all clinically validated.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>'
  },
  {
    title: 'Automated Data Transmission',
    description: 'Readings automatically sync to the cloud—no manual entry required.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>'
  },
  {
    title: 'Real-Time Alerts',
    description: 'Intelligent alerts notify your care team when readings fall outside normal ranges.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>'
  },
  {
    title: 'EHR Integration',
    description: 'Seamless integration with Epic, Cerner, Athenahealth, and other major EHR systems.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>'
  },
  {
    title: 'Medicare Reimbursement',
    description: '$150+ per patient/month with CPT codes 99453, 99454, 99457, 99458.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>'
  },
  {
    title: 'Patient App',
    description: 'Mobile app for patients to view trends, message care team, and receive education.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>'
  }
]


const steps = [
  {
    title: 'Identify Eligible Patients',
    description: 'Review your patient list to identify those with chronic conditions eligible for RPM.'
  },
  {
    title: 'Enroll & Ship Devices',
    description: 'Obtain consent and ship FDA-cleared devices directly to patients\' homes.'
  },
  {
    title: 'Automatic Monitoring',
    description: 'Patients take daily readings that automatically sync to our HIPAA-compliant platform.'
  },
  {
    title: 'Receive Alerts',
    description: 'Your care team receives real-time alerts for abnormal readings requiring intervention.'
  },
  {
    title: 'Intervene & Document',
    description: 'Review data, communicate with patients, and document interventions—all from one platform.'
  }
]


const benefits = [
  {
    title: 'Increase Revenue',
    description: 'Generate $150+ per patient/month through Medicare RPM billing codes.'
  },
  {
    title: 'Reduce Readmissions',
    description: 'Early detection and intervention reduce hospital readmissions by up to 38%.'
  },
  {
    title: 'Improve Outcomes',
    description: 'Continuous monitoring leads to better disease control and quality metrics.'
  },
  {
    title: 'Save Staff Time',
    description: 'Automated workflows and alerts eliminate manual data collection.'
  },
  {
    title: 'Patient Satisfaction',
    description: '98% patient satisfaction with convenient at-home monitoring.'
  },
  {
    title: 'Scalable',
    description: 'Start small and scale to monitor hundreds or thousands of patients.'
  }
]


const conditions = [
  'Hypertension',
  'Diabetes',
  'Heart Failure',
  'COPD',
  'Asthma',
  'Atrial Fibrillation',
  'Chronic Kidney Disease',
  'Obesity',
  'Post-Surgical Recovery',
  'COVID-19 Recovery',
  'Sleep Apnea',
  'And More'
]


/**
 * 临床报告功能配置
 */
const reportFeatures = [
  {
    title: 'Vital Signs Summary',
    description: 'Comprehensive summary of all monitored vital signs with trends and patterns over time.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>'
  },
  {
    title: 'Alert History',
    description: 'Complete log of all alerts, interventions, and patient responses for clinical review.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>'
  },
  {
    title: 'Medication Adherence',
    description: 'Tracking of medication compliance and correlation with health outcomes.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/></svg>'
  },
  {
    title: 'Risk Assessment',
    description: 'AI-powered risk scores and predictive analytics for proactive care planning.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>'
  }
]


/**
 * 报告内容清单
 */
const reportContents = [
  'Patient demographics and enrollment information',
  'Monthly vital signs summary with trends',
  'Alert history and intervention log',
  'Medication adherence tracking',
  'Device usage and data transmission status',
  'Care plan compliance and outcomes',
  'Risk scores and predictive analytics',
  'Billing-ready documentation for CMS reimbursement',
  'Quality metrics (HEDIS, STARS)',
  'Provider notes and recommendations'
]
</script>
