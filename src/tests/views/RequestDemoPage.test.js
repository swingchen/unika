/**
 * RequestDemoPage 组件测试
 * 测试表单必填校验和提交行为
 */

import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import RequestDemoPage from '@/views/RequestDemoPage.vue'


/**
 * 创建测试路由
 */
const createTestRouter = () => {
  return createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/request-demo', name: 'RequestDemo', component: RequestDemoPage }
    ]
  })
}


describe('RequestDemoPage Component', () => {
  /**
   * 测试表单是否正确渲染
   */
  it('renders contact form with required fields', async () => {
    const router = createTestRouter()
    await router.push('/request-demo')
    await router.isReady()

    const wrapper = mount(RequestDemoPage, {
      global: {
        plugins: [router],
        stubs: {
          AppLayout: {
            template: '<div><slot /></div>'
          }
        }
      }
    })

    await wrapper.vm.$nextTick()

    // 验证必填字段是否存在
    expect(wrapper.find('#name').exists()).toBe(true)
    expect(wrapper.find('#email').exists()).toBe(true)
    expect(wrapper.find('#organization').exists()).toBe(true)

    // 验证提交按钮
    const submitButton = wrapper.find('button[type="submit"]')
    expect(submitButton.exists()).toBe(true)
    expect(submitButton.text()).toContain('Request Demo')
  })


  /**
   * 测试必填字段校验
   */
  it('validates required fields on submit', async () => {
    const router = createTestRouter()
    await router.push('/request-demo')
    await router.isReady()

    const wrapper = mount(RequestDemoPage, {
      global: {
        plugins: [router],
        stubs: {
          AppLayout: {
            template: '<div><slot /></div>'
          }
        }
      }
    })

    await wrapper.vm.$nextTick()

    // 提交空表单
    const form = wrapper.find('form')
    await form.trigger('submit.prevent')

    // 验证错误信息是否显示
    await wrapper.vm.$nextTick()
    expect(Object.keys(wrapper.vm.errors).length).toBeGreaterThan(0)
  })


  /**
   * 测试邮箱格式校验
   */
  it('validates email format', async () => {
    const router = createTestRouter()
    await router.push('/request-demo')
    await router.isReady()

    const wrapper = mount(RequestDemoPage, {
      global: {
        plugins: [router],
        stubs: {
          AppLayout: {
            template: '<div><slot /></div>'
          }
        }
      }
    })

    await wrapper.vm.$nextTick()

    // 填写无效邮箱
    wrapper.vm.formData.name = 'Test User'
    wrapper.vm.formData.email = 'invalid-email'
    wrapper.vm.formData.organization = 'Test Org'

    const form = wrapper.find('form')
    await form.trigger('submit.prevent')

    await wrapper.vm.$nextTick()

    // 验证邮箱错误
    expect(wrapper.vm.errors.email).toBeTruthy()
    expect(wrapper.vm.errors.email).toContain('valid email')
  })


  /**
   * 测试表单提交成功 (Mock 模式)
   */
  it('submits form successfully in mock mode', async () => {
    const router = createTestRouter()
    await router.push('/request-demo')
    await router.isReady()

    const wrapper = mount(RequestDemoPage, {
      global: {
        plugins: [router],
        stubs: {
          AppLayout: {
            template: '<div><slot /></div>'
          }
        }
      }
    })

    await wrapper.vm.$nextTick()

    // 填写有效数据
    wrapper.vm.formData.name = 'Dr. Test User'
    wrapper.vm.formData.email = 'test@example.com'
    wrapper.vm.formData.organization = 'Test Medical Group'

    const form = wrapper.find('form')
    await form.trigger('submit.prevent')

    // 等待异步提交完成
    await new Promise(resolve => setTimeout(resolve, 2000))
    await wrapper.vm.$nextTick()

    // 验证成功状态
    expect(wrapper.vm.submitSuccess).toBe(true)
  })
})
