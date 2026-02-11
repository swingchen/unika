<!--
  Testimonials 展示组件
  客户评价和案例研究
-->

<template>
  <section class="section bg-gradient-to-br from-primary-50 via-white to-secondary-50">
    <div class="container-custom">
      <!-- 标题 - 逐层展现 -->
      <div class="section-header mb-3 md:mb-4">
        <h2 class="text-hierarchy-2 font-bold text-neutral-900 tracking-tight stagger-title">
          Trusted by Healthcare Providers
        </h2>
        <p class="text-base md:text-lg lg:text-xl text-neutral-600 mt-4 md:mt-6 max-w-3xl mx-auto leading-relaxed stagger-paragraph">
          Hear from providers and patients who have transformed their care delivery 
          with Unika Health.
        </p>
      </div>

      <!-- Testimonials 网格 -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
        <div
          v-for="(testimonial, index) in testimonials"
          :key="index"
          class="card card-body flex flex-col border border-neutral-100 hover:shadow-xl transition-all duration-300 p-3 md:p-4"
        >
          <!-- 星级评分 -->
          <div class="flex mb-2">
            <svg
              v-for="i in 5"
              :key="i"
              class="w-3 h-3 md:w-3.5 md:h-3.5 text-yellow-400 fill-current"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
          </div>

          <!-- 引用内容 -->
          <blockquote class="text-xs md:text-sm text-neutral-700 mb-3 flex-1 italic leading-snug line-clamp-3">
            "{{ testimonial.quote }}"
          </blockquote>

          <!-- 作者信息 -->
          <div class="flex items-center mt-auto">
            <div class="w-7 h-7 md:w-8 md:h-8 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-full flex items-center justify-center text-white font-bold text-xs mr-2 shadow-md">
              {{ testimonial.initials }}
            </div>
            <div class="min-w-0 flex-1">
              <div class="font-semibold text-neutral-900 text-xs truncate">{{ testimonial.name }}</div>
              <div class="text-xs text-neutral-600 truncate leading-tight">{{ testimonial.role }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 合作伙伴 Logo 墙 - 按顺序出现 -->
      <div class="partners-block mt-5 md:mt-6">
        <p class="text-center text-xs text-neutral-600 mb-3 leading-relaxed">
          Trusted by leading healthcare organizations
        </p>
        
        <!-- EHR Partners -->
        <div class="mb-4 md:mb-5">
          <h3 class="text-center text-xs font-semibold text-neutral-700 mb-2">EHR Integration Partners</h3>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-2.5 md:gap-3 items-center">
            <div
              v-for="(partner, index) in ehrPartners"
              :key="index"
              class="h-11 md:h-12 bg-white rounded-lg border border-neutral-200 flex items-center justify-center p-2 hover:border-primary-300 hover:shadow-sm transition-all group"
            >
              <div class="text-center">
                <div class="text-xs font-bold text-neutral-700 group-hover:text-primary-600 transition-colors">
                  {{ partner.name }}
                </div>
                <div class="text-xs text-neutral-500 mt-0.5 leading-tight">{{ partner.type }}</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Device Partners -->
        <div>
          <h3 class="text-center text-xs font-semibold text-neutral-700 mb-2">Device Partners</h3>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-2.5 md:gap-3 items-center">
            <div
              v-for="(partner, index) in devicePartners"
              :key="index"
              class="h-11 md:h-12 bg-white rounded-lg border border-neutral-200 flex items-center justify-center p-2 hover:border-primary-300 hover:shadow-sm transition-all group"
            >
              <div class="text-center">
                <div class="text-xs font-bold text-neutral-700 group-hover:text-primary-600 transition-colors">
                  {{ partner.name }}
                </div>
                <div class="text-xs text-neutral-500 mt-0.5 leading-tight">{{ partner.category }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>


<script setup>
/**
 * Testimonials 配置
 * 注意: 这些是占位内容,实际应使用真实客户评价
 */
const testimonials = [
  {
    quote: 'Unika Health has transformed how we deliver care to our chronic disease patients. The platform is intuitive, and our patients love the convenience.',
    name: 'Dr. Sarah Johnson',
    role: 'Chief Medical Officer, Community Health Center',
    initials: 'SJ'
  },
  {
    quote: 'We\'ve seen a 40% reduction in hospital readmissions since implementing RPM. The ROI was clear within the first quarter.',
    name: 'Michael Chen',
    role: 'Practice Administrator, Cardiology Associates',
    initials: 'MC'
  },
  {
    quote: 'The support team is incredible. They helped us onboard 200+ patients in the first month and were with us every step of the way.',
    name: 'Dr. Emily Rodriguez',
    role: 'Family Medicine Physician',
    initials: 'ER'
  },
  {
    quote: 'As a diabetes patient, having my glucose monitored 24/7 gives me peace of mind. My A1C has improved significantly.',
    name: 'Robert Williams',
    role: 'Patient, Type 2 Diabetes',
    initials: 'RW'
  },
  {
    quote: 'The EHR integration is seamless. No duplicate data entry, no headaches. It just works.',
    name: 'Jennifer Lee',
    role: 'Nurse Coordinator, Primary Care Group',
    initials: 'JL'
  },
  {
    quote: 'Finally, a remote monitoring solution that our elderly patients can actually use. The devices are simple and reliable.',
    name: 'Dr. David Martinez',
    role: 'Geriatric Care Specialist',
    initials: 'DM'
  }
]


/**
 * EHR 合作伙伴配置
 */
const ehrPartners = [
  { name: 'Epic', type: 'EHR System' },
  { name: 'Cerner', type: 'EHR System' },
  { name: 'Athenahealth', type: 'EHR System' },
  { name: 'Allscripts', type: 'EHR System' }
]


/**
 * 设备合作伙伴配置
 */
const devicePartners = [
  { name: 'Omron', category: 'Blood Pressure' },
  { name: 'OneTouch', category: 'Glucose' },
  { name: 'Withings', category: 'Weight Scale' },
  { name: 'Masimo', category: 'Pulse Oximeter' }
]
</script>
