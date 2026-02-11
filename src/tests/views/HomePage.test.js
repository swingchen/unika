/**
 * HomePage 组件测试
 * 测试首页渲染和 CTA 点击行为
 */

import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import HomePage from '@/views/HomePage.vue'


/**
 * 创建测试路由
 */
const createTestRouter = () => {
  return createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', name: 'Home', component: HomePage },
      { path: '/request-demo', name: 'RequestDemo', component: { template: '<div>Demo</div>' } },
      { path: '/solutions', name: 'Solutions', component: { template: '<div>Solutions</div>' } }
    ]
  })
}


describe('HomePage Component', () => {
  /**
   * 测试首页是否正确渲染核心内容
   */
  it('renders Hero section with main heading', async () => {
    const router = createTestRouter()
    await router.push('/')
    await router.isReady()

    const wrapper = mount(HomePage, {
      global: {
        plugins: [router],
        stubs: {
          // Stub 复杂组件以简化测试
          AppLayout: {
            template: '<div><slot /></div>'
          }
        }
      }
    })

    // 等待异步组件加载
    await wrapper.vm.$nextTick()

    // 验证 Hero 标题是否包含关键文字
    expect(wrapper.text()).toContain('Transform Patient Care')
  })


  /**
   * 测试 CTA 按钮是否存在
   */
  it('renders CTA buttons', async () => {
    const router = createTestRouter()
    await router.push('/')
    await router.isReady()

    const wrapper = mount(HomePage, {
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

    // 验证主要 CTA 文字是否存在
    expect(wrapper.text()).toContain('Request a Demo')
    expect(wrapper.text()).toContain('Explore Solutions')
  })


  /**
   * 测试统计数据是否渲染
   */
  it('renders statistics section', async () => {
    const router = createTestRouter()
    await router.push('/')
    await router.isReady()

    const wrapper = mount(HomePage, {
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

    // 验证统计数据标题
    expect(wrapper.text()).toContain('Proven Clinical Results')
  })
})
