<!--
  资源中心页面
  白皮书、研究报告、合规文档
-->

<template>
  <AppLayout>
    <!-- Hero Section -->
    <section class="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-secondary-50 pt-24 pb-16">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-extrabold text-neutral-900 mb-6 leading-[1.1] tracking-[-0.02em]">
            Resource Center
            <span class="gradient-text block mt-1.5 md:mt-2 font-extrabold">Knowledge Hub</span>
          </h1>
          <p class="text-base md:text-lg lg:text-xl text-neutral-600 mb-8 leading-relaxed">
            Access comprehensive resources, research, and documentation to help you 
            understand and implement remote patient monitoring effectively.
          </p>
        </div>
      </div>
    </section>

    <!-- Resource Categories -->
    <section class="section bg-white">
      <div class="container-custom">
        <!-- Whitepapers -->
        <div class="mb-12">
          <div class="section-header">
            <h2 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-neutral-900 tracking-tight">
              Whitepapers & Research
            </h2>
            <p class="text-base md:text-lg text-neutral-600 mt-4 md:mt-5 max-w-3xl mx-auto leading-relaxed">
              In-depth research and analysis on remote patient monitoring, value-based care, and healthcare technology.
            </p>
          </div>

          <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <div
              v-for="(paper, index) in whitepapers"
              :key="index"
              class="card card-body hover:shadow-xl transition-all duration-300 group"
            >
              <div class="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                </svg>
              </div>
              <h3 class="text-lg md:text-xl font-display font-bold text-neutral-900 mb-2 group-hover:text-primary-600 transition-colors">
                {{ paper.title }}
              </h3>
              <p class="text-sm md:text-base text-neutral-600 mb-4 leading-relaxed">
                {{ paper.description }}
              </p>
              <div class="flex items-center justify-between mt-auto pt-4 border-t border-neutral-100">
                <span class="text-xs text-neutral-500">{{ paper.pages }} pages</span>
                <button class="text-primary-600 font-semibold text-sm flex items-center group-hover:gap-2 transition-all">
                  <span>Download PDF</span>
                  <svg class="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Compliance Documents -->
        <div class="mb-12">
          <div class="section-header">
            <h2 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-neutral-900 tracking-tight">
              Compliance & Security
            </h2>
            <p class="text-base md:text-lg text-neutral-600 mt-4 md:mt-5 max-w-3xl mx-auto leading-relaxed">
              Documentation on our security practices, compliance certifications, and regulatory adherence.
            </p>
          </div>

          <div class="grid md:grid-cols-2 gap-6">
            <div
              v-for="(doc, index) in complianceDocs"
              :key="index"
              class="card card-body hover:shadow-xl transition-all duration-300 group"
            >
              <div class="flex items-start justify-between mb-4">
                <div class="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                  </svg>
                </div>
                <span class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                  {{ doc.status }}
                </span>
              </div>
              <h3 class="text-lg md:text-xl font-display font-bold text-neutral-900 mb-2 group-hover:text-primary-600 transition-colors">
                {{ doc.title }}
              </h3>
              <p class="text-sm md:text-base text-neutral-600 mb-4 leading-relaxed">
                {{ doc.description }}
              </p>
              <button class="text-primary-600 font-semibold text-sm flex items-center group-hover:gap-2 transition-all">
                <span>View Document</span>
                <svg class="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Implementation Guides -->
        <div class="mb-12">
          <div class="section-header">
            <h2 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-neutral-900 tracking-tight">
              Implementation Guides
            </h2>
            <p class="text-base md:text-lg text-neutral-600 mt-4 md:mt-5 max-w-3xl mx-auto leading-relaxed">
              Step-by-step guides to help you successfully implement RPM and CCM programs in your practice.
            </p>
          </div>

          <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div
              v-for="(guide, index) in implementationGuides"
              :key="index"
              class="card card-body hover:shadow-xl transition-all duration-300 group"
            >
              <div class="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
                </svg>
              </div>
              <h3 class="text-lg md:text-xl font-display font-bold text-neutral-900 mb-2 group-hover:text-primary-600 transition-colors">
                {{ guide.title }}
              </h3>
              <p class="text-sm md:text-base text-neutral-600 mb-4 leading-relaxed">
                {{ guide.description }}
              </p>
              <button class="text-primary-600 font-semibold text-sm flex items-center group-hover:gap-2 transition-all">
                <span>Read Guide</span>
                <svg class="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Webinars & Videos -->
        <div>
          <div class="section-header">
            <h2 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-neutral-900 tracking-tight">
              Webinars & Training
            </h2>
            <p class="text-base md:text-lg text-neutral-600 mt-4 md:mt-5 max-w-3xl mx-auto leading-relaxed">
              Watch recorded webinars and training sessions to learn best practices and implementation strategies.
            </p>
          </div>

          <div class="grid md:grid-cols-2 gap-6">
            <div
              v-for="(webinar, index) in webinars"
              :key="index"
              class="card card-body hover:shadow-xl transition-all duration-300 group"
            >
              <div class="relative mb-4 bg-neutral-100 rounded-lg aspect-video flex items-center justify-center overflow-hidden">
                <svg class="w-16 h-16 text-neutral-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"/>
                </svg>
                <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-4">
                  <span class="text-white text-sm font-semibold">{{ webinar.duration }}</span>
                </div>
              </div>
              <h3 class="text-lg md:text-xl font-display font-bold text-neutral-900 mb-2 group-hover:text-primary-600 transition-colors">
                {{ webinar.title }}
              </h3>
              <p class="text-sm md:text-base text-neutral-600 mb-4 leading-relaxed">
                {{ webinar.description }}
              </p>
              <div class="flex items-center justify-between">
                <span class="text-xs text-neutral-500">{{ webinar.date }}</span>
                <button class="text-primary-600 font-semibold text-sm flex items-center group-hover:gap-2 transition-all">
                  <span>Watch Now</span>
                  <svg class="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <CTASection
      title="Need More Information?"
      description="Contact our team for additional resources, custom documentation, or implementation support."
      primaryCTA="Contact Us"
    />
  </AppLayout>
</template>


<script setup>
import AppLayout from '@/layouts/AppLayout.vue'
import CTASection from '@/components/common/CTASection.vue'


/**
 * 白皮书配置
 */
const whitepapers = [
  {
    title: 'The ROI of Remote Patient Monitoring',
    description: 'Comprehensive analysis of revenue opportunities, cost savings, and clinical outcomes from RPM implementation.',
    pages: 24
  },
  {
    title: 'AI-Powered Healthcare: Reducing Alert Fatigue',
    description: 'How machine learning algorithms reduce false alarms by 60% while improving clinical decision-making.',
    pages: 18
  },
  {
    title: 'Value-Based Care Transformation Guide',
    description: 'Strategies for transitioning to value-based care models using RPM and CCM programs.',
    pages: 32
  },
  {
    title: 'Patient Engagement in Remote Monitoring',
    description: 'Best practices for keeping patients engaged and adherent to monitoring protocols.',
    pages: 20
  },
  {
    title: 'EHR Integration Best Practices',
    description: 'Technical guide for seamless integration of RPM data with major EHR systems.',
    pages: 16
  },
  {
    title: 'Compliance & Reimbursement Guide',
    description: 'Complete guide to CMS billing codes, documentation requirements, and compliance standards.',
    pages: 28
  }
]


/**
 * 合规文档配置
 */
const complianceDocs = [
  {
    title: 'HIPAA Compliance Statement',
    description: 'Detailed documentation of our HIPAA-compliant infrastructure, data encryption, and privacy safeguards.',
    status: 'Compliant'
  },
  {
    title: 'SOC 2 Type II Report',
    description: 'Independent audit report confirming our security, availability, and confidentiality controls.',
    status: 'Certified'
  },
  {
    title: 'Data Security Whitepaper',
    description: 'Comprehensive overview of our security architecture, encryption standards, and incident response procedures.',
    status: 'Available'
  },
  {
    title: 'Business Associate Agreement (BAA)',
    description: 'Standard BAA template for healthcare providers using our platform.',
    status: 'Template'
  }
]


/**
 * 实施指南配置
 */
const implementationGuides = [
  {
    title: 'RPM Implementation Checklist',
    description: 'Step-by-step checklist for implementing RPM in your practice, from planning to go-live.'
  },
  {
    title: 'Patient Enrollment Best Practices',
    description: 'Strategies for identifying eligible patients and successfully enrolling them in monitoring programs.'
  },
  {
    title: 'Staff Training Guide',
    description: 'Comprehensive training materials for clinical and administrative staff on using the platform.'
  },
  {
    title: 'Billing & Reimbursement Guide',
    description: 'Complete guide to CPT codes, documentation requirements, and billing workflows for RPM and CCM.'
  },
  {
    title: 'Device Setup & Management',
    description: 'Guide to device selection, patient onboarding, and ongoing device management.'
  },
  {
    title: 'Quality Metrics & Reporting',
    description: 'How to track and improve quality metrics (HEDIS, STARS) using RPM data.'
  }
]


/**
 * 网络研讨会配置
 */
const webinars = [
  {
    title: 'Getting Started with RPM: A Complete Guide',
    description: 'Learn the fundamentals of remote patient monitoring, from patient selection to revenue generation.',
    duration: '45 min',
    date: 'Recorded: Jan 2025'
  },
  {
    title: 'Maximizing Revenue with RPM and CCM',
    description: 'Expert strategies for optimizing reimbursement and generating sustainable revenue streams.',
    duration: '60 min',
    date: 'Recorded: Dec 2024'
  },
  {
    title: 'AI in Healthcare: Practical Applications',
    description: 'How AI-powered analytics improve patient outcomes and reduce clinical workload.',
    duration: '50 min',
    date: 'Recorded: Nov 2024'
  },
  {
    title: 'EHR Integration Deep Dive',
    description: 'Technical walkthrough of integrating RPM data with Epic, Cerner, and other EHR systems.',
    duration: '40 min',
    date: 'Recorded: Oct 2024'
  }
]
</script>
