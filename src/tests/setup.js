/**
 * Vitest 测试设置文件
 * 配置测试环境和全局设置
 */

import { afterEach } from 'vitest'
import { cleanup } from '@vue/test-utils'


/**
 * 每个测试后清理 DOM
 * 防止测试之间的状态泄漏
 */
afterEach(() => {
  cleanup()
})


/**
 * 模拟环境变量
 */
global.import = {
  meta: {
    env: {
      VITE_CONTACT_API: '',
      VITE_SITE_URL: 'https://unika.health',
      MODE: 'test'
    }
  }
}
