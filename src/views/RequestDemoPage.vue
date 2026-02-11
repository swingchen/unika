<!--
  Request Demo 页面
  联系/演示申请表单页
-->

<template>
  <AppLayout>
    <!-- Hero Section -->
    <section class="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-secondary-50 pt-24 pb-16">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-extrabold text-neutral-900 mb-6 leading-[1.1] tracking-[-0.02em]">
            Request a
            <span class="gradient-text font-extrabold">Personalized Demo</span>
          </h1>
          <p class="text-base md:text-lg lg:text-xl text-neutral-600 leading-relaxed">
            See how Unika Health can transform your practice. Schedule a demo with our team 
            and discover the power of remote patient monitoring.
          </p>
        </div>
      </div>
    </section>

    <!-- Form Section -->
    <section class="section bg-white">
      <div class="container-custom">
        <div class="grid lg:grid-cols-2 gap-12">
          <!-- Left: Form -->
          <div class="order-2 lg:order-1">
            <div class="card card-body max-w-2xl">
              <h2 class="text-xl md:text-2xl font-display font-bold text-neutral-900 mb-6">Tell Us About Your Practice</h2>

              <form @submit.prevent="handleSubmit" class="space-y-6">
                <!-- Name -->
                <div>
                  <label for="name" class="block text-sm font-semibold text-neutral-900 mb-2">
                    Full Name *
                  </label>
                  <input
                    id="name"
                    v-model="formData.name"
                    type="text"
                    required
                    class="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                    :class="{ 'border-red-500': errors.name }"
                    placeholder="Dr. John Smith"
                  />
                  <p v-if="errors.name" class="mt-1 text-sm text-red-600">{{ errors.name }}</p>
                </div>

                <!-- Email -->
                <div>
                  <label for="email" class="block text-sm font-semibold text-neutral-900 mb-2">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    v-model="formData.email"
                    type="email"
                    required
                    class="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                    :class="{ 'border-red-500': errors.email }"
                    placeholder="john.smith@example.com"
                  />
                  <p v-if="errors.email" class="mt-1 text-sm text-red-600">{{ errors.email }}</p>
                </div>

                <!-- Phone -->
                <div>
                  <label for="phone" class="block text-sm font-semibold text-neutral-900 mb-2">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    v-model="formData.phone"
                    type="tel"
                    class="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>

                <!-- Organization -->
                <div>
                  <label for="organization" class="block text-sm font-semibold text-neutral-900 mb-2">
                    Organization / Practice Name *
                  </label>
                  <input
                    id="organization"
                    v-model="formData.organization"
                    type="text"
                    required
                    class="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                    :class="{ 'border-red-500': errors.organization }"
                    placeholder="ABC Medical Group"
                  />
                  <p v-if="errors.organization" class="mt-1 text-sm text-red-600">{{ errors.organization }}</p>
                </div>

                <!-- Role -->
                <div>
                  <label for="role" class="block text-sm font-semibold text-neutral-900 mb-2">
                    Your Role
                  </label>
                  <select
                    id="role"
                    v-model="formData.role"
                    class="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  >
                    <option value="">Select your role</option>
                    <option value="physician">Physician</option>
                    <option value="nurse">Nurse / Care Coordinator</option>
                    <option value="admin">Practice Administrator</option>
                    <option value="it">IT / Technical Staff</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <!-- Practice Size -->
                <div>
                  <label for="practiceSize" class="block text-sm font-semibold text-neutral-900 mb-2">
                    Practice Size
                  </label>
                  <select
                    id="practiceSize"
                    v-model="formData.practiceSize"
                    class="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  >
                    <option value="">Select practice size</option>
                    <option value="1-5">1-5 providers</option>
                    <option value="6-20">6-20 providers</option>
                    <option value="21-50">21-50 providers</option>
                    <option value="50+">50+ providers</option>
                  </select>
                </div>

                <!-- Message -->
                <div>
                  <label for="message" class="block text-sm font-semibold text-neutral-900 mb-2">
                    How can we help you?
                  </label>
                  <textarea
                    id="message"
                    v-model="formData.message"
                    rows="4"
                    class="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none"
                    placeholder="Tell us about your needs and goals..."
                  ></textarea>
                </div>

                <!-- Submit Button -->
                <button
                  type="submit"
                  :disabled="isSubmitting"
                  class="w-full btn btn-primary btn-lg"
                  :class="{ 'opacity-50 cursor-not-allowed': isSubmitting }"
                >
                  <span v-if="!isSubmitting">Request Demo</span>
                  <span v-else>Submitting...</span>
                </button>

                <!-- Success Message -->
                <div v-if="submitSuccess" class="p-4 bg-green-100 border border-green-300 rounded-lg text-green-800">
                  <div class="flex items-start">
                    <svg class="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                    </svg>
                    <div>
                      <p class="font-semibold">Thank you for your interest!</p>
                      <p class="text-sm mt-1">Our team will contact you within 24 hours to schedule your personalized demo.</p>
                    </div>
                  </div>
                </div>

                <!-- Error Message -->
                <div v-if="submitError" class="p-4 bg-red-100 border border-red-300 rounded-lg text-red-800">
                  <div class="flex items-start">
                    <svg class="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/>
                    </svg>
                    <div>
                      <p class="font-semibold">Submission failed</p>
                      <p class="text-sm mt-1">{{ submitError }}</p>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>

          <!-- Right: Contact Info & Benefits -->
          <div class="order-1 lg:order-2 space-y-8">
            <!-- Contact Info -->
            <div class="card card-body bg-gradient-to-br from-primary-50 to-white">
              <h3 class="text-lg md:text-xl font-display font-bold text-neutral-900 mb-4">Prefer to Talk?</h3>
              <div class="space-y-4">
                <a href="tel:+1-800-UNIKA-HP" class="flex items-start space-x-3 text-neutral-700 hover:text-primary-600 transition-colors">
                  <svg class="w-6 h-6 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                  </svg>
                  <div>
                    <div class="font-semibold">Phone</div>
                    <div>+1 (800) UNIKA-HP</div>
                  </div>
                </a>

                <a href="mailto:info@unika.health" class="flex items-start space-x-3 text-neutral-700 hover:text-primary-600 transition-colors">
                  <svg class="w-6 h-6 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                  <div>
                    <div class="font-semibold">Email</div>
                    <div>info@unika.health</div>
                  </div>
                </a>
              </div>
            </div>

            <!-- What to Expect -->
            <div class="card card-body">
              <h3 class="text-lg md:text-xl font-display font-bold text-neutral-900 mb-4">What to Expect</h3>
              <ul class="space-y-3">
                <li class="flex items-start">
                  <svg class="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                  </svg>
                  <span class="text-neutral-700">30-minute personalized demo</span>
                </li>
                <li class="flex items-start">
                  <svg class="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                  </svg>
                  <span class="text-neutral-700">ROI analysis for your practice</span>
                </li>
                <li class="flex items-start">
                  <svg class="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                  </svg>
                  <span class="text-neutral-700">Answer all your questions</span>
                </li>
                <li class="flex items-start">
                  <svg class="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                  </svg>
                  <span class="text-neutral-700">No pressure, no obligation</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  </AppLayout>
</template>


<script setup>
import { ref, reactive } from 'vue'
import AppLayout from '@/layouts/AppLayout.vue'


/**
 * 表单数据
 */
const formData = reactive({
  name: '',
  email: '',
  phone: '',
  organization: '',
  role: '',
  practiceSize: '',
  message: ''
})


/**
 * 表单状态
 */
const isSubmitting = ref(false)
const submitSuccess = ref(false)
const submitError = ref(null)
const errors = reactive({})


/**
 * 表单校验
 */
const validateForm = () => {
  Object.keys(errors).forEach(key => delete errors[key])
  let isValid = true

  // 验证姓名
  if (!formData.name.trim()) {
    errors.name = 'Name is required'
    isValid = false
  }

  // 验证邮箱
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!formData.email.trim()) {
    errors.email = 'Email is required'
    isValid = false
  } else if (!emailRegex.test(formData.email)) {
    errors.email = 'Please enter a valid email address'
    isValid = false
  }

  // 验证组织
  if (!formData.organization.trim()) {
    errors.organization = 'Organization name is required'
    isValid = false
  }

  return isValid
}


/**
 * 表单提交处理
 * 从 .env 读取 API 端点,如果未配置则模拟提交
 */
const handleSubmit = async () => {
  // 重置状态
  submitSuccess.value = false
  submitError.value = null

  // 验证表单
  if (!validateForm()) {
    return
  }

  isSubmitting.value = true

  try {
    const apiEndpoint = import.meta.env.VITE_CONTACT_API

    if (apiEndpoint) {
      // 实际 API 调用
      const response = await fetch(apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      if (!response.ok) {
        throw new Error('Failed to submit form. Please try again.')
      }

      submitSuccess.value = true
      
      // 重置表单
      Object.keys(formData).forEach(key => {
        formData[key] = ''
      })
    } else {
      // Mock 模式 - 模拟延迟
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      console.log('Demo Request (Mock Mode):', formData)
      submitSuccess.value = true

      // 重置表单
      Object.keys(formData).forEach(key => {
        formData[key] = ''
      })
    }
  } catch (error) {
    console.error('Form submission error:', error)
    submitError.value = error.message || 'Something went wrong. Please try again or contact us directly.'
  } finally {
    isSubmitting.value = false
  }
}
</script>
