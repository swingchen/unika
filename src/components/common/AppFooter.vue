<!--
  应用底部组件
  包含导航链接、联系信息和版权声明
-->

<template>
  <footer class="bg-neutral-900 text-neutral-300">
    <!-- 主要内容区 -->
    <div class="container-custom py-12 md:py-16">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
        <!-- 品牌信息 -->
        <div class="space-y-4">
          <img 
            src="@/assets/logos/logo-v6-horizontal.svg" 
            alt="Unika Health" 
            class="h-10 brightness-0 invert"
          />
          <p class="text-sm text-neutral-400">
            Transforming healthcare through innovative remote patient monitoring solutions.
          </p>
          
          <!-- 社交媒体链接 (占位) -->
          <div class="flex space-x-4 pt-4">
            <a 
              href="#" 
              class="text-neutral-400 hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
            <a 
              href="#" 
              class="text-neutral-400 hover:text-white transition-colors"
              aria-label="Twitter"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
              </svg>
            </a>
          </div>
        </div>

        <!-- 产品链接 -->
        <div>
          <h3 class="text-base md:text-lg font-semibold text-white mb-4">Solutions</h3>
          <ul class="space-y-3">
            <li v-for="solution in solutions" :key="solution.path">
              <RouterLink 
                :to="solution.path" 
                class="text-sm text-neutral-400 hover:text-white transition-colors"
              >
                {{ solution.name }}
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- 公司链接 -->
        <div>
          <h3 class="text-base md:text-lg font-semibold text-white mb-4">Company</h3>
          <ul class="space-y-3">
            <li v-for="link in companyLinks" :key="link.path">
              <RouterLink 
                :to="link.path" 
                class="text-sm text-neutral-400 hover:text-white transition-colors"
              >
                {{ link.name }}
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- 联系信息 -->
        <div>
          <h3 class="text-base md:text-lg font-semibold text-white mb-4">Contact</h3>
          <ul class="space-y-3 text-sm text-neutral-400">
            <li class="flex items-start space-x-2">
              <svg class="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
              <a href="mailto:info@unika.health" class="hover:text-white transition-colors">
                info@unika.health
              </a>
            </li>
            <li class="flex items-start space-x-2">
              <svg class="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
              </svg>
              <a href="tel:+1-800-UNIKA-HP" class="hover:text-white transition-colors">
                +1 (800) UNIKA-HP
              </a>
            </li>
            <li class="flex items-start space-x-2">
              <svg class="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
              <span>San Francisco, CA</span>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- 底部版权信息 -->
    <div class="border-t border-neutral-800">
      <div class="container-custom py-6">
        <div class="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p class="text-sm text-neutral-500">
            &copy; {{ currentYear }} Unika Health. All rights reserved.
          </p>
          
          <div class="flex flex-wrap justify-center gap-4 md:gap-6">
            <RouterLink to="/resources" class="text-sm text-neutral-500 hover:text-white transition-colors">
              Resources
            </RouterLink>
            <RouterLink to="/case-studies" class="text-sm text-neutral-500 hover:text-white transition-colors">
              Case Studies
            </RouterLink>
            <RouterLink to="/integrations" class="text-sm text-neutral-500 hover:text-white transition-colors">
              Integrations
            </RouterLink>
            <RouterLink to="/devices" class="text-sm text-neutral-500 hover:text-white transition-colors">
              Devices
            </RouterLink>
            <RouterLink to="#" class="text-sm text-neutral-500 hover:text-white transition-colors">
              Privacy Policy
            </RouterLink>
            <RouterLink to="#" class="text-sm text-neutral-500 hover:text-white transition-colors">
              Terms of Service
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>


<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'


/**
 * Solutions 链接配置
 */
const solutions = [
  { name: 'Remote Patient Monitoring', path: '/solutions/rpm' },
  { name: 'Chronic Care Management', path: '/solutions/ccm' },
  { name: 'Continuous Glucose Monitoring', path: '/solutions/cgm' },
  { name: 'Value-Based Care', path: '/solutions/vbc' },
  { name: 'Advanced Primary Care', path: '/solutions/apcm' }
]


/**
 * 公司链接配置
 */
const companyLinks = [
  { name: 'About Us', path: '/about' },
  { name: 'For Providers', path: '/providers' },
  { name: 'For Patients', path: '/patients' },
  { name: 'Case Studies', path: '/case-studies' },
  { name: 'Resources', path: '/resources' },
  { name: 'Request a Demo', path: '/request-demo' }
]


/**
 * 当前年份 (动态计算)
 */
const currentYear = computed(() => new Date().getFullYear())
</script>
