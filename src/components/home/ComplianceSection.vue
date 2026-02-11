<!--
  Compliance & Security 展示组件
  展示 HIPAA / SOC2 / ISO 等合规认证
-->

<template>
  <section class="section bg-gradient-to-br from-neutral-50 via-white to-neutral-50 relative overflow-hidden">
    <!-- 背景装饰图片 - Security & Compliance 主题：安全合规场景 -->
    <div class="absolute inset-0 opacity-[0.15] pointer-events-none">
      <img 
        src="https://images.pexels.com/photos/3845723/pexels-photo-3845723.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1200&w=1920" 
        alt="Security and compliance" 
        class="w-full h-full object-cover"
        style="object-position: center top;"
        loading="lazy"
      />
    </div>
    <!-- 渐变遮罩 - 确保文字清晰，同时保持专业感 -->
    <div class="absolute inset-0 bg-gradient-to-br from-white/75 via-white/65 to-white/75 pointer-events-none"></div>
    <div class="container-custom relative z-10">
      <!-- 标题 - 逐层展现 -->
      <div class="section-header mb-5 md:mb-6">
        <h2 class="text-hierarchy-2 font-bold text-neutral-900 tracking-tight stagger-title">
          Security & Compliance You Can Trust
        </h2>
        <p class="text-base md:text-lg lg:text-xl text-neutral-600 mt-4 md:mt-6 max-w-3xl mx-auto leading-relaxed stagger-paragraph">
          We take data security seriously. Our platform is designed to meet the highest 
          standards of healthcare compliance and patient privacy.
        </p>
      </div>

      <!-- 认证徽章 -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-6 md:mb-8">
        <div
          v-for="(cert, index) in certifications"
          :key="index"
          class="flex flex-col items-center justify-center p-3 md:p-4 bg-neutral-50 rounded-xl border border-neutral-200 hover:border-primary-300 hover:shadow-md transition-all group"
        >
          <div class="w-10 h-10 md:w-12 md:h-12 mb-2 flex items-center justify-center">
            <div v-html="cert.icon" class="w-full h-full text-primary-600 group-hover:scale-110 transition-transform"></div>
          </div>
          <div class="font-bold text-neutral-900 text-center text-xs md:text-sm">{{ cert.name }}</div>
          <div class="text-xs text-neutral-600 text-center mt-1 leading-snug line-clamp-1">{{ cert.status }}</div>
        </div>
      </div>

      <!-- 安全特性 - 增加间距，让内容更舒适 -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
        <div
          v-for="(feature, index) in securityFeatures"
          :key="index"
          class="flex items-start space-x-3 p-3 md:p-4 bg-gradient-to-br from-neutral-50 to-white rounded-xl border border-neutral-200 hover:border-primary-200 hover:shadow-md transition-all"
        >
          <div class="flex-shrink-0 w-8 h-8 md:w-9 md:h-9 bg-primary-50 rounded-lg flex items-center justify-center">
            <div v-html="feature.icon" class="w-4 h-4 md:w-5 md:h-5 text-primary-600"></div>
          </div>
          <div class="flex-1 min-w-0">
            <h4 class="font-semibold text-neutral-900 mb-1 text-xs md:text-sm leading-tight">{{ feature.title }}</h4>
            <p class="text-xs md:text-sm text-neutral-600 leading-snug line-clamp-2">{{ feature.description }}</p>
          </div>
        </div>
      </div>

      <!-- CTA -->
      <div class="cta-block mt-8 md:mt-10 text-center">
        <p class="text-xs md:text-sm text-neutral-600 mb-3 leading-relaxed">
          Want to learn more about our security practices?
        </p>
        <RouterLink to="/request-demo" class="btn btn-outline border-2 hover:bg-primary-50/50">
          Request Security Documentation
        </RouterLink>
      </div>
    </div>
  </section>
</template>


<script setup>
import { RouterLink } from 'vue-router'


/**
 * 合规认证配置
 * 注意: 如果未确认的认证,请使用 "Designed to support" 或 "Available upon request"
 */
const certifications = [
  {
    name: 'HIPAA',
    status: 'Compliant',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>'
  },
  {
    name: 'SOC 2 Type II',
    status: 'Certified',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>'
  },
  {
    name: 'ISO 27001',
    status: 'Designed to support',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>'
  },
  {
    name: 'NIST',
    status: 'Framework compliant',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>'
  }
]


/**
 * 安全特性配置
 */
const securityFeatures = [
  {
    title: 'End-to-End Encryption',
    description: 'All patient data is encrypted in transit and at rest using AES-256 encryption.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>'
  },
  {
    title: 'Role-Based Access Control',
    description: 'Granular permissions ensure staff only access data they need.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>'
  },
  {
    title: 'Audit Logs',
    description: 'Complete audit trails of all system access and data changes.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>'
  },
  {
    title: 'Multi-Factor Authentication',
    description: 'Additional security layer for all user accounts.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4"/></svg>'
  },
  {
    title: 'Regular Security Audits',
    description: 'Third-party penetration testing and vulnerability assessments.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>'
  },
  {
    title: 'Disaster Recovery',
    description: 'Automated backups and 99.9% uptime SLA guarantee.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"/></svg>'
  }
]
</script>
