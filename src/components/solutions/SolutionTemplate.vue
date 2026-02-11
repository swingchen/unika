<!--
  Solution 模板组件
  通用的 Solution 页面结构,可复用
-->

<template>
  <div>
    <!-- Hero Section -->
    <section class="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-secondary-50 pt-24 pb-16">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center">
          <!-- Icon -->
          <div class="w-20 h-20 mx-auto mb-6 rounded-2xl flex items-center justify-center"
               :class="iconBg">
            <div v-html="icon" :class="iconColor" class="w-10 h-10"></div>
          </div>

          <!-- Title -->
          <h1 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-extrabold text-neutral-900 mb-6 leading-[1.1] tracking-[-0.02em]">
            {{ title }}
          </h1>

          <!-- Description -->
          <p class="text-base md:text-lg lg:text-xl text-neutral-600 mb-8 leading-relaxed">
            {{ description }}
          </p>

          <!-- CTA Buttons -->
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <RouterLink to="/request-demo" class="btn btn-primary btn-lg">
              Get Started
            </RouterLink>
            <RouterLink to="/solutions" class="btn btn-outline btn-lg">
              View All Solutions
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Key Features -->
    <section v-if="features && features.length" class="section bg-white">
      <div class="container-custom">
        <div class="section-header">
          <h2 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-neutral-900 tracking-tight">Key Features</h2>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div
            v-for="(feature, index) in features"
            :key="index"
            class="card card-body"
          >
            <div class="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
              <div v-html="feature.icon" class="w-6 h-6 text-primary-600"></div>
            </div>
            <h3 class="text-lg md:text-xl font-display font-bold text-neutral-900 mb-3">{{ feature.title }}</h3>
            <p class="text-sm md:text-base text-neutral-600 leading-relaxed">{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- How It Works -->
    <section v-if="steps && steps.length" class="section bg-gradient-to-br from-neutral-50 to-white">
      <div class="container-custom">
        <div class="section-header">
          <h2 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-neutral-900 tracking-tight">How It Works</h2>
        </div>

        <div class="max-w-3xl mx-auto space-y-6">
          <div
            v-for="(step, index) in steps"
            :key="index"
            class="flex items-start space-x-4 p-6 bg-white rounded-xl shadow-sm"
          >
            <div class="flex-shrink-0 w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
              {{ index + 1 }}
            </div>
            <div class="flex-1">
              <h4 class="text-base md:text-lg font-display font-semibold text-neutral-900 mb-2">{{ step.title }}</h4>
              <p class="text-sm md:text-base text-neutral-600 leading-relaxed">{{ step.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Benefits -->
    <section v-if="benefits && benefits.length" class="section bg-white">
      <div class="container-custom">
        <div class="section-header">
          <h2 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-neutral-900 tracking-tight">Benefits</h2>
        </div>

        <div class="grid md:grid-cols-2 gap-6">
          <div
            v-for="(benefit, index) in benefits"
            :key="index"
            class="flex items-start space-x-4 p-6 bg-neutral-50 rounded-xl"
          >
            <div class="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-1">
              <svg class="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
              </svg>
            </div>
            <div>
              <h4 class="text-base md:text-lg font-display font-semibold text-neutral-900 mb-2">{{ benefit.title }}</h4>
              <p class="text-sm md:text-base text-neutral-600 leading-relaxed">{{ benefit.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Slot for custom content -->
    <slot />

    <!-- CTA -->
    <CTASection />
  </div>
</template>


<script setup>
import { RouterLink } from 'vue-router'
import CTASection from '@/components/common/CTASection.vue'


/**
 * 组件属性
 */
defineProps({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  icon: {
    type: String,
    required: true
  },
  iconBg: {
    type: String,
    default: 'bg-primary-100'
  },
  iconColor: {
    type: String,
    default: 'text-primary-600'
  },
  features: {
    type: Array,
    default: () => []
  },
  steps: {
    type: Array,
    default: () => []
  },
  benefits: {
    type: Array,
    default: () => []
  }
})
</script>
