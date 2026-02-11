<!--
  404 页面
  页面未找到错误页
-->

<template>
  <AppLayout>
    <section class="section min-h-screen flex items-center justify-center bg-gradient-to-br from-neutral-50 to-white">
      <div class="container-custom">
        <div class="max-w-2xl mx-auto text-center">
          <!-- 404 图标 -->
          <div class="mb-8">
            <svg class="w-32 h-32 mx-auto text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
          </div>

          <!-- 404 标题 -->
          <h1 class="text-6xl md:text-8xl font-bold text-neutral-900 mb-4">404</h1>
          
          <!-- 描述 -->
          <h2 class="text-2xl md:text-3xl font-bold text-neutral-900 mb-4">Page Not Found</h2>
          <p class="text-lg text-neutral-600 mb-8">
            The page you're looking for doesn't exist or has been moved.
          </p>

          <!-- 返回按钮 -->
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <RouterLink to="/" class="btn btn-primary btn-lg">
              <svg class="w-5 h-5 mr-2 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
              </svg>
              Go Home
            </RouterLink>

            <RouterLink to="/solutions" class="btn btn-outline btn-lg">
              Explore Solutions
            </RouterLink>
          </div>

          <!-- 快速链接 -->
          <div class="mt-12">
            <p class="text-sm text-neutral-600 mb-4">Popular pages:</p>
            <div class="flex flex-wrap gap-4 justify-center">
              <RouterLink
                v-for="link in quickLinks"
                :key="link.path"
                :to="link.path"
                class="text-primary-600 hover:text-primary-700 font-medium text-sm"
              >
                {{ link.name }}
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  </AppLayout>
</template>


<script setup>
import { RouterLink } from 'vue-router'
import AppLayout from '@/layouts/AppLayout.vue'


const quickLinks = [
  { name: 'For Providers', path: '/providers' },
  { name: 'For Patients', path: '/patients' },
  { name: 'Solutions', path: '/solutions' },
  { name: 'About Us', path: '/about' },
  { name: 'Request Demo', path: '/request-demo' }
]
</script>
