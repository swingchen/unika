<!--
  ROI 计算器页面
  输入患者数量，自动计算月收入/年收入
-->

<template>
  <AppLayout>
    <!-- Hero Section -->
    <section class="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-secondary-50 pt-24 pb-16">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-extrabold text-neutral-900 mb-6 leading-[1.1] tracking-[-0.02em]">
            ROI Calculator
            <span class="gradient-text block mt-1.5 md:mt-2 font-extrabold">for Your Practice</span>
          </h1>
          <p class="text-base md:text-lg lg:text-xl text-neutral-600 mb-8 leading-relaxed">
            Calculate the potential revenue and return on investment for implementing 
            remote patient monitoring in your practice.
          </p>
        </div>
      </div>
    </section>

    <!-- Calculator Section -->
    <section class="section bg-white">
      <div class="container-custom">
        <div class="max-w-5xl mx-auto">
          <div class="grid lg:grid-cols-2 gap-8 md:gap-12">
            <!-- Left: Input Form -->
            <div class="order-2 lg:order-1">
              <div class="card card-body">
                <h2 class="text-2xl md:text-3xl font-display font-bold text-neutral-900 mb-6">
                  Practice Information
                </h2>

                <form @submit.prevent="calculateROI" class="space-y-6">
                  <!-- Number of Patients -->
                  <div>
                    <label for="patients" class="block text-sm font-semibold text-neutral-900 mb-2">
                      Number of Eligible Patients *
                    </label>
                    <input
                      id="patients"
                      v-model.number="formData.patients"
                      type="number"
                      min="1"
                      required
                      class="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all text-lg"
                      placeholder="e.g., 200"
                    />
                    <p class="mt-2 text-xs text-neutral-500">
                      Typical practices enroll 50-500 patients in RPM programs
                    </p>
                  </div>

                  <!-- Program Selection -->
                  <div>
                    <label class="block text-sm font-semibold text-neutral-900 mb-3">
                      Select Programs *
                    </label>
                    <div class="space-y-3">
                      <label
                        v-for="program in programs"
                        :key="program.id"
                        class="flex items-start p-4 border-2 rounded-lg cursor-pointer transition-all hover:border-primary-300"
                        :class="selectedPrograms.includes(program.id) ? 'border-primary-500 bg-primary-50' : 'border-neutral-200'"
                      >
                        <input
                          type="checkbox"
                          :value="program.id"
                          v-model="selectedPrograms"
                          class="mt-1 mr-3 w-5 h-5 text-primary-600 border-neutral-300 rounded focus:ring-primary-500"
                        />
                        <div class="flex-1">
                          <div class="font-semibold text-neutral-900">{{ program.name }}</div>
                          <div class="text-sm text-neutral-600 mt-1">{{ program.description }}</div>
                          <div class="text-sm font-semibold text-primary-600 mt-2">
                            ${{ program.reimbursement }}/patient/month
                          </div>
                        </div>
                      </label>
                    </div>
                  </div>

                  <!-- Calculate Button -->
                  <button
                    type="submit"
                    class="w-full btn btn-primary btn-lg"
                    :disabled="!canCalculate"
                  >
                    Calculate ROI
                  </button>
                </form>
              </div>
            </div>

            <!-- Right: Results -->
            <div class="order-1 lg:order-2">
              <div class="card card-body bg-gradient-to-br from-primary-50 to-white sticky top-24">
                <h2 class="text-2xl md:text-3xl font-display font-bold text-neutral-900 mb-6">
                  Revenue Projection
                </h2>

                <!-- Loading State -->
                <div v-if="!hasCalculated" class="text-center py-12">
                  <div class="w-16 h-16 mx-auto mb-4 bg-primary-100 rounded-full flex items-center justify-center">
                    <svg class="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"/>
                    </svg>
                  </div>
                  <p class="text-neutral-600">Enter your practice information to see revenue projections</p>
                </div>

                <!-- Results -->
                <div v-else class="space-y-6">
                  <!-- Monthly Revenue -->
                  <div class="p-6 bg-white rounded-xl border-2 border-primary-200 shadow-lg">
                    <div class="text-sm font-semibold text-neutral-600 mb-2">Monthly Revenue</div>
                    <div class="text-4xl md:text-5xl font-bold text-primary-600 mb-2">
                      ${{ formatNumber(results.monthlyRevenue) }}
                    </div>
                    <div class="text-sm text-neutral-500">
                      Based on {{ formData.patients }} patients
                    </div>
                  </div>

                  <!-- Annual Revenue -->
                  <div class="p-6 bg-white rounded-xl border-2 border-green-200 shadow-lg">
                    <div class="text-sm font-semibold text-neutral-600 mb-2">Annual Revenue</div>
                    <div class="text-4xl md:text-5xl font-bold text-green-600 mb-2">
                      ${{ formatNumber(results.annualRevenue) }}
                    </div>
                    <div class="text-sm text-neutral-500">
                      Projected over 12 months
                    </div>
                  </div>

                  <!-- Breakdown by Program -->
                  <div class="pt-6 border-t border-neutral-200">
                    <h3 class="font-semibold text-neutral-900 mb-4">Revenue Breakdown</h3>
                    <div class="space-y-3">
                      <div
                        v-for="program in selectedProgramDetails"
                        :key="program.id"
                        class="flex items-center justify-between p-3 bg-neutral-50 rounded-lg"
                      >
                        <div>
                          <div class="font-semibold text-neutral-900 text-sm">{{ program.name }}</div>
                          <div class="text-xs text-neutral-500">{{ program.patients }} patients × ${{ program.reimbursement }}/mo</div>
                        </div>
                        <div class="text-lg font-bold text-primary-600">
                          ${{ formatNumber(program.monthlyRevenue) }}/mo
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Additional Benefits -->
                  <div class="pt-6 border-t border-neutral-200">
                    <h3 class="font-semibold text-neutral-900 mb-4">Additional Benefits</h3>
                    <ul class="space-y-2 text-sm text-neutral-600">
                      <li class="flex items-start">
                        <svg class="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                        </svg>
                        <span>Reduced hospital readmissions (save ~$5,000 per avoided readmission)</span>
                      </li>
                      <li class="flex items-start">
                        <svg class="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                        </svg>
                        <span>Improved quality metrics (HEDIS, STARS ratings)</span>
                      </li>
                      <li class="flex items-start">
                        <svg class="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                        </svg>
                        <span>Enhanced patient satisfaction and retention</span>
                      </li>
                    </ul>
                  </div>

                  <!-- CTA -->
                  <div class="pt-6 border-t border-neutral-200">
                    <RouterLink to="/request-demo" class="btn btn-primary w-full">
                      Schedule a Consultation
                    </RouterLink>
                    <p class="text-xs text-neutral-500 text-center mt-3">
                      Get a personalized ROI analysis for your practice
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Comparison Section -->
    <section class="section bg-gradient-to-br from-neutral-50 to-white">
      <div class="container-custom">
        <div class="section-header">
          <h2 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-neutral-900 tracking-tight">
            Cost Comparison
          </h2>
          <p class="text-base md:text-lg text-neutral-600 mt-4 md:mt-5 max-w-3xl mx-auto leading-relaxed">
            See how RPM compares to traditional care models in terms of cost and efficiency.
          </p>
        </div>

        <div class="max-w-4xl mx-auto">
          <div class="card card-body bg-white">
            <div class="overflow-x-auto">
              <table class="w-full">
                <thead>
                  <tr class="border-b-2 border-neutral-200">
                    <th class="px-4 py-4 text-left font-semibold text-neutral-900">Cost Factor</th>
                    <th class="px-4 py-4 text-center font-semibold text-neutral-900">Traditional Care</th>
                    <th class="px-4 py-4 text-center font-semibold text-primary-600">With RPM</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-neutral-100">
                  <tr>
                    <td class="px-4 py-4 font-medium text-neutral-900">Monthly monitoring cost</td>
                    <td class="px-4 py-4 text-center text-neutral-600">$0 (no monitoring)</td>
                    <td class="px-4 py-4 text-center font-semibold text-primary-600">$150+/patient (reimbursed)</td>
                  </tr>
                  <tr>
                    <td class="px-4 py-4 font-medium text-neutral-900">Hospital readmissions</td>
                    <td class="px-4 py-4 text-center text-neutral-600">~20% rate</td>
                    <td class="px-4 py-4 text-center font-semibold text-green-600">~12% rate (38% reduction)</td>
                  </tr>
                  <tr>
                    <td class="px-4 py-4 font-medium text-neutral-900">Emergency visits</td>
                    <td class="px-4 py-4 text-center text-neutral-600">High frequency</td>
                    <td class="px-4 py-4 text-center font-semibold text-green-600">Reduced by 30-40%</td>
                  </tr>
                  <tr>
                    <td class="px-4 py-4 font-medium text-neutral-900">Staff time for data collection</td>
                    <td class="px-4 py-4 text-center text-neutral-600">Manual entry required</td>
                    <td class="px-4 py-4 text-center font-semibold text-green-600">Automated (saves 2-3 hrs/day)</td>
                  </tr>
                  <tr>
                    <td class="px-4 py-4 font-medium text-neutral-900">Patient engagement</td>
                    <td class="px-4 py-4 text-center text-neutral-600">Low (office visits only)</td>
                    <td class="px-4 py-4 text-center font-semibold text-green-600">High (daily monitoring)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <CTASection
      title="Ready to See Your ROI?"
      description="Schedule a personalized consultation to get a detailed ROI analysis tailored to your practice."
      primaryCTA="Schedule Consultation"
    />
  </AppLayout>
</template>


<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import AppLayout from '@/layouts/AppLayout.vue'
import CTASection from '@/components/common/CTASection.vue'


/**
 * 表单数据
 */
const formData = ref({
  patients: 200
})


/**
 * 可用项目配置
 */
const programs = [
  {
    id: 'rpm',
    name: 'Remote Patient Monitoring (RPM)',
    description: 'Monitor vital signs and health metrics',
    reimbursement: 150
  },
  {
    id: 'ccm',
    name: 'Chronic Care Management (CCM)',
    description: 'Care coordination for chronic conditions',
    reimbursement: 100
  },
  {
    id: 'cgm',
    name: 'Continuous Glucose Monitoring (CGM)',
    description: 'Real-time glucose tracking',
    reimbursement: 120
  },
  {
    id: 'combined',
    name: 'RPM + CCM Combined',
    description: 'Both programs for maximum revenue',
    reimbursement: 250
  }
]


/**
 * 选中的项目
 */
const selectedPrograms = ref(['rpm'])


/**
 * 计算结果
 */
const results = ref({
  monthlyRevenue: 0,
  annualRevenue: 0
})


/**
 * 是否已计算
 */
const hasCalculated = ref(false)


/**
 * 是否可以计算
 */
const canCalculate = computed(() => {
  return formData.value.patients > 0 && selectedPrograms.value.length > 0
})


/**
 * 选中项目的详细信息
 */
const selectedProgramDetails = computed(() => {
  return selectedPrograms.value.map(programId => {
    const program = programs.find(p => p.id === programId)
    if (!program) return null
    
    // 如果是组合项目，平均分配患者
    const patientsPerProgram = programId === 'combined' 
      ? Math.floor(formData.value.patients / 2)
      : formData.value.patients
    
    return {
      ...program,
      patients: patientsPerProgram,
      monthlyRevenue: patientsPerProgram * program.reimbursement
    }
  }).filter(Boolean)
})


/**
 * 计算 ROI
 */
const calculateROI = () => {
  if (!canCalculate.value) return

  // 计算月收入
  let monthlyRevenue = 0
  
  selectedPrograms.value.forEach(programId => {
    const program = programs.find(p => p.id === programId)
    if (!program) return
    
    if (programId === 'combined') {
      // 组合项目：患者平均分配到 RPM 和 CCM
      const patientsPerProgram = Math.floor(formData.value.patients / 2)
      monthlyRevenue += patientsPerProgram * 150 // RPM
      monthlyRevenue += patientsPerProgram * 100 // CCM
    } else {
      monthlyRevenue += formData.value.patients * program.reimbursement
    }
  })

  results.value = {
    monthlyRevenue,
    annualRevenue: monthlyRevenue * 12
  }

  hasCalculated.value = true

  // 滚动到结果区域
  setTimeout(() => {
    const resultsElement = document.querySelector('.sticky')
    if (resultsElement) {
      resultsElement.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, 100)
}


/**
 * 格式化数字（添加千位分隔符）
 */
const formatNumber = (num) => {
  return num.toLocaleString('en-US')
}
</script>
