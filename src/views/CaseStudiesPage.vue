<!--
  案例研究页面
  展示真实客户的成功故事
-->

<template>
  <AppLayout>
    <!-- Hero Section -->
    <section class="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-secondary-50 pt-24 pb-16">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-extrabold text-neutral-900 mb-6 leading-[1.1] tracking-[-0.02em]">
            Success Stories
            <span class="gradient-text block mt-1.5 md:mt-2 font-extrabold">from Real Practices</span>
          </h1>
          <p class="text-base md:text-lg lg:text-xl text-neutral-600 mb-8 leading-relaxed">
            See how healthcare providers are transforming patient care and increasing revenue 
            with Unika Health's remote patient monitoring solutions.
          </p>
        </div>
      </div>
    </section>

    <!-- Case Studies Grid -->
    <section class="section bg-white">
      <div class="container-custom">
        <div class="grid md:grid-cols-2 gap-8 md:gap-12">
          <div
            v-for="(study, index) in caseStudies"
            :key="index"
            class="card card-body hover:shadow-xl transition-all duration-300 group"
          >
            <!-- Practice Info -->
            <div class="flex items-start justify-between mb-6">
              <div>
                <h3 class="text-xl md:text-2xl font-display font-bold text-neutral-900 mb-2 group-hover:text-primary-600 transition-colors">
                  {{ study.practiceName }}
                </h3>
                <p class="text-sm text-neutral-600">{{ study.practiceType }}</p>
              </div>
              <div class="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-semibold">
                {{ study.program }}
              </div>
            </div>

            <!-- Challenge -->
            <div class="mb-6">
              <h4 class="font-semibold text-neutral-900 mb-2 flex items-center text-sm md:text-base">
                <svg class="w-5 h-5 text-orange-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
                </svg>
                Challenge
              </h4>
              <p class="text-sm md:text-base text-neutral-600 leading-relaxed">{{ study.challenge }}</p>
            </div>

            <!-- Solution -->
            <div class="mb-6">
              <h4 class="font-semibold text-neutral-900 mb-2 flex items-center text-sm md:text-base">
                <svg class="w-5 h-5 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
                </svg>
                Solution
              </h4>
              <p class="text-sm md:text-base text-neutral-600 leading-relaxed">{{ study.solution }}</p>
            </div>

            <!-- Results -->
            <div class="border-t border-neutral-200 pt-6">
              <h4 class="font-semibold text-neutral-900 mb-4 flex items-center text-sm md:text-base">
                <svg class="w-5 h-5 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
                </svg>
                Results
              </h4>
              <div class="grid grid-cols-2 gap-4">
                <div
                  v-for="(result, idx) in study.results"
                  :key="idx"
                  class="p-3 bg-gradient-to-br from-green-50 to-primary-50 rounded-lg"
                >
                  <div class="text-2xl md:text-3xl font-bold text-primary-600 mb-1">{{ result.value }}</div>
                  <div class="text-xs md:text-sm text-neutral-600">{{ result.label }}</div>
                </div>
              </div>
            </div>

            <!-- Quote -->
            <div class="mt-6 pt-6 border-t border-neutral-200">
              <blockquote class="text-sm md:text-base text-neutral-700 italic leading-relaxed">
                "{{ study.quote }}"
              </blockquote>
              <div class="mt-4 flex items-center">
                <div class="w-10 h-10 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-full flex items-center justify-center text-white font-bold text-sm mr-3">
                  {{ study.contact.initials }}
                </div>
                <div>
                  <div class="font-semibold text-neutral-900 text-sm">{{ study.contact.name }}</div>
                  <div class="text-xs text-neutral-600">{{ study.contact.role }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Statistics Summary -->
    <section class="section bg-gradient-to-br from-neutral-50 to-white">
      <div class="container-custom">
        <div class="section-header">
          <h2 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-neutral-900 tracking-tight">
            Aggregate Results
          </h2>
          <p class="text-base md:text-lg text-neutral-600 mt-4 md:mt-5 max-w-3xl mx-auto leading-relaxed">
            Combined outcomes from practices using Unika Health across all programs.
          </p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="(stat, index) in aggregateStats"
            :key="index"
            class="text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all"
          >
            <div class="text-4xl md:text-5xl font-bold text-primary-600 mb-2">{{ stat.value }}</div>
            <div class="text-sm md:text-base font-semibold text-neutral-900 mb-1">{{ stat.label }}</div>
            <div class="text-xs text-neutral-600">{{ stat.description }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Related Resources -->
    <section class="section bg-white">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto">
          <div class="card card-body bg-gradient-to-br from-primary-50 to-white border-primary-200">
            <h3 class="text-xl md:text-2xl font-display font-bold text-neutral-900 mb-4">
              Explore More Resources
            </h3>
            <div class="grid md:grid-cols-2 gap-4">
              <RouterLink to="/resources" class="flex items-center p-4 bg-white rounded-lg hover:shadow-md transition-all group">
                <svg class="w-8 h-8 text-primary-600 mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                </svg>
                <div>
                  <div class="font-semibold text-neutral-900 group-hover:text-primary-600 transition-colors">Resource Center</div>
                  <div class="text-sm text-neutral-600">Whitepapers, guides, and documentation</div>
                </div>
              </RouterLink>
              <RouterLink to="/roi-calculator" class="flex items-center p-4 bg-white rounded-lg hover:shadow-md transition-all group">
                <svg class="w-8 h-8 text-primary-600 mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"/>
                </svg>
                <div>
                  <div class="font-semibold text-neutral-900 group-hover:text-primary-600 transition-colors">ROI Calculator</div>
                  <div class="text-sm text-neutral-600">Calculate your practice's potential revenue</div>
                </div>
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <CTASection
      title="Ready to Write Your Success Story?"
      description="Join hundreds of practices already transforming patient care with Unika Health."
      primaryCTA="Schedule a Demo"
    />
  </AppLayout>
</template>


<script setup>
import { RouterLink } from 'vue-router'
import AppLayout from '@/layouts/AppLayout.vue'
import CTASection from '@/components/common/CTASection.vue'


/**
 * 案例研究配置
 */
const caseStudies = [
  {
    practiceName: 'Riverside Family Medicine',
    practiceType: 'Primary Care Practice',
    program: 'RPM + CCM',
    challenge: 'High readmission rates (22%) for patients with heart failure and diabetes. Limited ability to monitor patients between visits, leading to late interventions and emergency department visits.',
    solution: 'Implemented comprehensive RPM program monitoring 180 patients with blood pressure, glucose, and weight tracking. Combined with CCM for care coordination, resulting in proactive interventions.',
    results: [
      { value: '42%', label: 'Reduction in Readmissions' },
      { value: '$180K', label: 'Annual Revenue' },
      { value: '95%', label: 'Patient Adherence' },
      { value: '4.8/5', label: 'Satisfaction Score' }
    ],
    quote: 'Unika Health transformed how we care for our chronic disease patients. The early alerts have prevented multiple hospitalizations, and the revenue stream has been a game-changer for our practice.',
    contact: {
      name: 'Dr. Sarah Johnson',
      role: 'Medical Director',
      initials: 'SJ'
    }
  },
  {
    practiceName: 'Metro Cardiology Group',
    practiceType: 'Cardiology Specialty',
    program: 'RPM',
    challenge: 'Managing 300+ heart failure patients with frequent hospital readmissions. Needed better visibility into patient status between appointments to prevent complications.',
    solution: 'Deployed RPM monitoring for all heart failure patients, tracking daily weight, blood pressure, and symptoms. AI-powered alerts enabled early intervention before conditions worsened.',
    results: [
      { value: '38%', label: 'Readmission Reduction' },
      { value: '$270K', label: 'Annual Revenue' },
      { value: '92%', label: 'Patient Engagement' },
      { value: '<1hr', label: 'Avg Response Time' }
    ],
    quote: 'The AI alerts are incredibly accurate. We\'ve reduced unnecessary office visits while catching critical issues earlier. Our patients love the convenience, and we love the outcomes.',
    contact: {
      name: 'Dr. Michael Chen',
      role: 'Chief of Cardiology',
      initials: 'MC'
    }
  },
  {
    practiceName: 'Community Health Network',
    practiceType: 'FQHC (Federally Qualified Health Center)',
    program: 'CCM',
    challenge: 'Serving a high-risk patient population with multiple chronic conditions. Limited resources for care coordination, leading to poor outcomes and high costs.',
    solution: 'Implemented CCM program for 250 patients with 2+ chronic conditions. Care coordinators provide monthly check-ins, medication management, and care plan coordination.',
    results: [
      { value: '35%', label: 'ED Visit Reduction' },
      { value: '$150K', label: 'Annual Revenue' },
      { value: '88%', label: 'Care Plan Adherence' },
      { value: '4.6/5', label: 'Patient Rating' }
    ],
    quote: 'CCM has been transformative for our patient population. We\'re providing better care while generating sustainable revenue that supports our mission.',
    contact: {
      name: 'Maria Rodriguez',
      role: 'Executive Director',
      initials: 'MR'
    }
  },
  {
    practiceName: 'Diabetes Care Center',
    practiceType: 'Endocrinology Specialty',
    program: 'CGM',
    challenge: 'Managing 200+ diabetes patients with poor glucose control. Needed real-time monitoring to prevent complications and improve outcomes.',
    solution: 'Integrated continuous glucose monitoring with AI-powered alerts for hypo/hyperglycemia. Patients receive personalized recommendations based on glucose patterns.',
    results: [
      { value: '28%', label: 'HbA1c Improvement' },
      { value: '$144K', label: 'Annual Revenue' },
      { value: '96%', label: 'Device Compliance' },
      { value: '45%', label: 'Hypo Events Reduced' }
    ],
    quote: 'The CGM integration has revolutionized our diabetes management. Patients are more engaged, and we\'re seeing dramatic improvements in glucose control.',
    contact: {
      name: 'Dr. Emily Thompson',
      role: 'Endocrinologist',
      initials: 'ET'
    }
  }
]


/**
 * 聚合统计数据
 */
const aggregateStats = [
  {
    value: '500+',
    label: 'Practices',
    description: 'Using Unika Health'
  },
  {
    value: '50K+',
    label: 'Patients',
    description: 'Actively monitored'
  },
  {
    value: '38%',
    label: 'Avg Readmission Reduction',
    description: 'Across all programs'
  },
  {
    value: '$15M+',
    label: 'Annual Revenue Generated',
    description: 'For our partners'
  }
]
</script>
