<!--
  About 页面
  关于 Unika Health
-->

<template>
  <AppLayout>
    <!-- Hero Section -->
    <section class="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-secondary-50 pt-24 pb-16">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-extrabold text-neutral-900 mb-6 leading-[1.1] tracking-[-0.02em]">
            About
            <span class="gradient-text font-extrabold">Unika Health</span>
          </h1>
          <p class="text-base md:text-lg lg:text-xl text-neutral-600 leading-relaxed">
            We're on a mission to transform healthcare through innovative remote patient 
            monitoring technology that improves outcomes and empowers patients.
          </p>
        </div>
      </div>
    </section>

    <!-- Mission & Vision -->
    <section class="section bg-white">
      <div class="container-custom">
        <div class="grid lg:grid-cols-2 gap-12">
          <div class="card card-body bg-gradient-to-br from-primary-50 to-white">
            <div class="w-14 h-14 bg-primary-600 rounded-xl flex items-center justify-center mb-4">
              <svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
              </svg>
            </div>
            <h2 class="text-xl md:text-2xl font-display font-bold text-neutral-900 mb-4">Our Mission</h2>
            <p class="text-base md:text-lg text-neutral-700 leading-relaxed">
              To make high-quality healthcare accessible to everyone, everywhere—by bridging 
              the gap between patients and providers through innovative remote monitoring technology.
            </p>
          </div>

          <div class="card card-body bg-gradient-to-br from-secondary-50 to-white">
            <div class="w-14 h-14 bg-secondary-600 rounded-xl flex items-center justify-center mb-4">
              <svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
              </svg>
            </div>
            <h2 class="text-xl md:text-2xl font-display font-bold text-neutral-900 mb-4">Our Vision</h2>
            <p class="text-base md:text-lg text-neutral-700 leading-relaxed">
              A world where every patient receives proactive, personalized care—where technology 
              empowers healthcare providers to deliver better outcomes at lower costs.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Our Story -->
    <section class="section bg-gradient-to-br from-neutral-50 to-white">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto">
          <h2 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-neutral-900 mb-8 text-center tracking-tight">Our Story</h2>
          <div class="prose prose-lg max-w-none text-neutral-700 space-y-6">
            <p>
              Unika Health was founded by a team of healthcare professionals, technologists, 
              and patient advocates who saw firsthand the challenges of managing chronic conditions 
              and the gaps in traditional care delivery.
            </p>
            <p>
              We witnessed patients struggling to manage their health between office visits, 
              providers overwhelmed by administrative burdens, and a healthcare system that 
              often reacted to crises instead of preventing them.
            </p>
            <p>
              That's why we built Unika Health—a platform that combines FDA-cleared devices, 
              intelligent analytics, and compassionate care coordination to keep patients healthy 
              and providers informed. Our solution is designed by clinicians, for clinicians, 
              with patients at the center of everything we do.
            </p>
            <p>
              Today, we're proud to serve hundreds of healthcare providers and thousands of 
              patients across the country, reducing hospital readmissions, improving quality 
              metrics, and most importantly—helping people live healthier lives.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Core Values -->
    <section class="section bg-white">
      <div class="container-custom">
        <div class="section-header">
          <h2 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-neutral-900 tracking-tight">Our Core Values</h2>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div
            v-for="(value, index) in coreValues"
            :key="index"
            class="text-center p-8"
          >
            <div class="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
                 :class="value.bg">
              <div v-html="value.icon" :class="value.color" class="w-8 h-8"></div>
            </div>
            <h3 class="text-lg md:text-xl font-display font-bold text-neutral-900 mb-3">{{ value.title }}</h3>
            <p class="text-neutral-600">{{ value.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Team (Placeholder) -->
    <section class="section bg-gradient-to-br from-neutral-50 to-white">
      <div class="container-custom">
        <div class="section-header">
          <h2 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-neutral-900 tracking-tight">Leadership Team</h2>
          <p class="text-lg text-neutral-600 mt-4">
            Meet the healthcare innovators behind Unika Health.
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          <div
            v-for="i in 6"
            :key="i"
            class="text-center"
          >
            <div class="w-32 h-32 mx-auto mb-4 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-full"></div>
            <h4 class="font-bold text-neutral-900">Team Member {{ i }}</h4>
            <p class="text-sm text-neutral-600">Title / Role</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <CTASection
      title="Join Us in Transforming Healthcare"
      description="Partner with Unika Health to deliver exceptional patient care and improve outcomes."
    />
  </AppLayout>
</template>


<script setup>
import AppLayout from '@/layouts/AppLayout.vue'
import CTASection from '@/components/common/CTASection.vue'


const coreValues = [
  {
    title: 'Patient-Centered',
    description: 'Every decision we make starts with the question: how does this benefit patients?',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>',
    bg: 'bg-red-100',
    color: 'text-red-600'
  },
  {
    title: 'Clinical Excellence',
    description: 'We hold ourselves to the highest standards of clinical quality and evidence-based care.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>',
    bg: 'bg-blue-100',
    color: 'text-blue-600'
  },
  {
    title: 'Innovation',
    description: 'We embrace new technologies and approaches that improve patient care.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>',
    bg: 'bg-yellow-100',
    color: 'text-yellow-600'
  },
  {
    title: 'Integrity',
    description: 'We operate with transparency, honesty, and the highest ethical standards.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>',
    bg: 'bg-green-100',
    color: 'text-green-600'
  },
  {
    title: 'Collaboration',
    description: 'We partner with providers, patients, and industry leaders to achieve better outcomes.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>',
    bg: 'bg-purple-100',
    color: 'text-purple-600'
  },
  {
    title: 'Accessibility',
    description: 'We strive to make our solutions accessible and easy to use for everyone.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/></svg>',
    bg: 'bg-indigo-100',
    color: 'text-indigo-600'
  }
]
</script>
