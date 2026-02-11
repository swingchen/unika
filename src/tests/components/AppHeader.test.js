/**
 * AppHeader 组件测试
 * 测试导航栏渲染和路由跳转
 */

import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import AppHeader from '@/components/common/AppHeader.vue'


/**
 * 创建测试路由
 */
const createTestRouter = () => {
  return createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', name: 'Home', component: { template: '<div>Home</div>' } },
      { path: '/providers', name: 'Providers', component: { template: '<div>Providers</div>' } },
      { path: '/patients', name: 'Patients', component: { template: '<div>Patients</div>' } },
      { path: '/solutions', name: 'Solutions', component: { template: '<div>Solutions</div>' } },
      { path: '/about', name: 'About', component: { template: '<div>About</div>' } },
      { path: '/request-demo', name: 'RequestDemo', component: { template: '<div>Demo</div>' } }
    ]
  })
}


describe('AppHeader Component', () => {
  /**
   * 测试组件是否正确渲染
   */
  it('renders logo and navigation links', async () => {
    const router = createTestRouter()
    await router.push('/')
    await router.isReady()

    const wrapper = mount(AppHeader, {
      global: {
        plugins: [router]
      }
    })

    // 验证 Logo 是否渲染
    expect(wrapper.find('img[alt="Unika Health"]').exists()).toBe(true)

    // 验证导航链接是否渲染
    expect(wrapper.text()).toContain('Providers')
    expect(wrapper.text()).toContain('Patients')
    expect(wrapper.text()).toContain('Solutions')
    expect(wrapper.text()).toContain('About')
    expect(wrapper.text()).toContain('Request a Demo')
  })


  /**
   * 测试移动端菜单切换
   */
  it('toggles mobile menu when button is clicked', async () => {
    const router = createTestRouter()
    await router.push('/')
    await router.isReady()

    const wrapper = mount(AppHeader, {
      global: {
        plugins: [router]
      }
    })

    // 初始状态,移动端菜单应该是关闭的
    expect(wrapper.vm.mobileMenuOpen).toBe(false)

    // 查找移动端菜单按钮并点击
    const mobileMenuButton = wrapper.find('button[aria-label="Toggle menu"]')
    expect(mobileMenuButton.exists()).toBe(true)

    await mobileMenuButton.trigger('click')

    // 验证菜单已打开
    expect(wrapper.vm.mobileMenuOpen).toBe(true)

    // 再次点击关闭菜单
    await mobileMenuButton.trigger('click')
    expect(wrapper.vm.mobileMenuOpen).toBe(false)
  })


  /**
   * 测试路由跳转
   */
  it('navigates to correct route when link is clicked', async () => {
    const router = createTestRouter()
    await router.push('/')
    await router.isReady()

    const wrapper = mount(AppHeader, {
      global: {
        plugins: [router]
      }
    })

    // 查找 Providers 链接
    const providersLink = wrapper.findAll('a').find(a => a.text() === 'Providers')
    expect(providersLink).toBeTruthy()

    await providersLink.trigger('click')
    await router.isReady()

    // 验证路由已跳转
    expect(router.currentRoute.value.path).toBe('/providers')
  })
})
