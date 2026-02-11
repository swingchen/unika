/**
 * Vue Router 配置
 * 定义应用的所有路由和页面结构
 */

import { createRouter, createWebHistory } from 'vue-router'


/**
 * 路由配置
 * 使用 history 模式,支持刷新不 404
 */
const routes = [
  // 首页
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/HomePage.vue'),
    meta: {
      title: 'Unika Health - Remote Patient Monitoring & Management',
      description: 'Transform patient care with advanced remote patient monitoring (RPM) solutions. HIPAA-compliant, clinically proven, designed for modern healthcare providers.'
    }
  },

  // For Providers
  {
    path: '/providers',
    name: 'Providers',
    component: () => import('@/views/ProvidersPage.vue'),
    meta: {
      title: 'For Healthcare Providers | Unika Health',
      description: 'Empower your practice with comprehensive RPM solutions. Improve patient outcomes, reduce hospital readmissions, and increase revenue.'
    }
  },

  // For Patients
  {
    path: '/patients',
    name: 'Patients',
    component: () => import('@/views/PatientsPage.vue'),
    meta: {
      title: 'For Patients | Unika Health',
      description: 'Stay connected with your care team. Monitor your health from home with easy-to-use devices and personalized support.'
    }
  },

  // Solutions 总览
  {
    path: '/solutions',
    name: 'Solutions',
    component: () => import('@/views/SolutionsPage.vue'),
    meta: {
      title: 'Healthcare Solutions | Unika Health',
      description: 'Comprehensive remote patient monitoring solutions: RPM, CCM, CGM, VBC, and APCM programs.'
    }
  },

  // Solutions 子页面 - RPM
  {
    path: '/solutions/rpm',
    name: 'SolutionRPM',
    component: () => import('@/views/solutions/RPMPage.vue'),
    meta: {
      title: 'Remote Patient Monitoring (RPM) | Unika Health',
      description: 'Advanced RPM solutions for chronic disease management. Monitor vitals, detect issues early, and improve patient outcomes.'
    }
  },

  // Solutions 子页面 - CCM
  {
    path: '/solutions/ccm',
    name: 'SolutionCCM',
    component: () => import('@/views/solutions/CCMPage.vue'),
    meta: {
      title: 'Chronic Care Management (CCM) | Unika Health',
      description: 'Comprehensive care coordination for patients with multiple chronic conditions.'
    }
  },

  // Solutions 子页面 - CGM
  {
    path: '/solutions/cgm',
    name: 'SolutionCGM',
    component: () => import('@/views/solutions/CGMPage.vue'),
    meta: {
      title: 'Continuous Glucose Monitoring (CGM) | Unika Health',
      description: 'Real-time glucose monitoring and diabetes management solutions.'
    }
  },

  // Solutions 子页面 - VBC
  {
    path: '/solutions/vbc',
    name: 'SolutionVBC',
    component: () => import('@/views/solutions/VBCPage.vue'),
    meta: {
      title: 'Value-Based Care (VBC) | Unika Health',
      description: 'Data-driven solutions to support value-based care models and improve quality metrics.'
    }
  },

  // Solutions 子页面 - APCM
  {
    path: '/solutions/apcm',
    name: 'SolutionAPCM',
    component: () => import('@/views/solutions/APCMPage.vue'),
    meta: {
      title: 'Advanced Primary Care Management (APCM) | Unika Health',
      description: 'Comprehensive primary care management for complex patient populations.'
    }
  },

  // Devices
  {
    path: '/devices',
    name: 'Devices',
    component: () => import('@/views/DevicesPage.vue'),
    meta: {
      title: 'FDA-Cleared Monitoring Devices | Unika Health',
      description: 'Explore our comprehensive range of FDA-cleared medical devices for remote patient monitoring. All devices are clinically validated and designed for easy home use.'
    }
  },

  // Integrations
  {
    path: '/integrations',
    name: 'Integrations',
    component: () => import('@/views/IntegrationsPage.vue'),
    meta: {
      title: 'EHR Integration | Unika Health',
      description: 'Seamless integration with Epic, Cerner, Athenahealth, and other major EHR systems. Connect Unika Health with your existing workflow.'
    }
  },

  // ROI Calculator
  {
    path: '/roi-calculator',
    name: 'ROICalculator',
    component: () => import('@/views/ROICalculatorPage.vue'),
    meta: {
      title: 'ROI Calculator | Unika Health',
      description: 'Calculate the potential revenue and return on investment for implementing remote patient monitoring in your practice.'
    }
  },

  // Case Studies
  {
    path: '/case-studies',
    name: 'CaseStudies',
    component: () => import('@/views/CaseStudiesPage.vue'),
    meta: {
      title: 'Case Studies | Unika Health',
      description: 'Real success stories from healthcare providers using Unika Health to transform patient care and increase revenue.'
    }
  },

  // Resources
  {
    path: '/resources',
    name: 'Resources',
    component: () => import('@/views/ResourcesPage.vue'),
    meta: {
      title: 'Resource Center | Unika Health',
      description: 'Access whitepapers, research, compliance documentation, and implementation guides for remote patient monitoring.'
    }
  },

  // About
  {
    path: '/about',
    name: 'About',
    component: () => import('@/views/AboutPage.vue'),
    meta: {
      title: 'About Us | Unika Health',
      description: 'Learn about Unika Health\'s mission to transform healthcare through innovative remote patient monitoring technology.'
    }
  },

  // Contact / Request Demo
  {
    path: '/request-demo',
    name: 'RequestDemo',
    component: () => import('@/views/RequestDemoPage.vue'),
    meta: {
      title: 'Request a Demo | Unika Health',
      description: 'Schedule a personalized demo of our remote patient monitoring platform. See how Unika Health can transform your practice.'
    }
  },

  // Contact 别名
  {
    path: '/contact',
    redirect: '/request-demo'
  },

  // 404 页面
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFoundPage.vue'),
    meta: {
      title: 'Page Not Found | Unika Health',
      description: 'The page you are looking for does not exist.'
    }
  }
]


/**
 * 创建路由实例
 */
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  
  // 页面滚动行为
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      // 浏览器前进/后退时恢复位置
      return savedPosition
    } else if (to.hash) {
      // 锚点跳转
      return {
        el: to.hash,
        behavior: 'smooth',
        top: 80 // 为固定导航栏留出空间
      }
    } else {
      // 默认滚动到顶部
      return { top: 0, behavior: 'smooth' }
    }
  }
})


/**
 * 全局前置守卫 - 更新页面标题和 meta 标签
 */
router.beforeEach((to, from, next) => {
  // 更新页面标题
  if (to.meta.title) {
    document.title = to.meta.title
  }

  // 更新 meta description
  if (to.meta.description) {
    let descriptionMeta = document.querySelector('meta[name="description"]')
    if (descriptionMeta) {
      descriptionMeta.setAttribute('content', to.meta.description)
    } else {
      descriptionMeta = document.createElement('meta')
      descriptionMeta.name = 'description'
      descriptionMeta.content = to.meta.description
      document.head.appendChild(descriptionMeta)
    }
  }

  next()
})


/**
 * 全局后置钩子 - 发送页面浏览事件 (可选)
 */
router.afterEach((to, from) => {
  // 这里可以集成 Google Analytics 或其他分析工具
  if (import.meta.env.VITE_GA_ID) {
    // window.gtag('event', 'page_view', { page_path: to.path })
  }
})


export default router
