/**
 * 逐层文字动画 Composable
 * 参考 realfood.gov 的文字一层一层展现效果
 * 实现文字按段落/块依次出现的动画
 */

import { onMounted, onUnmounted } from 'vue'


/**
 * 逐层文字动画 Hook
 * 为文字元素添加错落有致的出现动画
 * 
 * @param {Object} options - 配置选项
 * @param {string} options.selector - 要观察的选择器（默认: '.stagger-text'）
 * @param {number} options.staggerDelay - 每个元素的延迟（毫秒，默认: 150）
 * @param {number} options.threshold - 触发阈值（0-1，默认: 0.15）
 * @param {string} options.rootMargin - 根边距（默认: '0px 0px -100px 0px'）
 * @returns {Object} 包含 observe 方法的对象
 */
export function useStaggeredText(options = {}) {
  const {
    selector = '.stagger-text',
    staggerDelay = 150,
    threshold = 0.15,
    rootMargin = '0px 0px -100px 0px'
  } = options

  let observer = null
  const animatedElements = new Set()


  /**
   * 观察并动画化元素
   * 
   * @param {HTMLElement|string} element - 要观察的元素或选择器
   * @param {number} customDelay - 自定义延迟（可选）
   */
  const observe = (element, customDelay = null) => {
    if (typeof window === 'undefined') return

    const el = typeof element === 'string' 
      ? document.querySelector(element) 
      : element

    if (!el) return

    // 如果已经动画过，跳过
    if (animatedElements.has(el)) return

    if (!observer) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry, index) => {
            if (entry.isIntersecting && !animatedElements.has(entry.target)) {
              const target = entry.target
              const delay = customDelay !== null 
                ? customDelay 
                : index * staggerDelay

              // 添加动画类
              target.style.animationDelay = `${delay}ms`
              target.classList.add('stagger-text-visible')
              
              animatedElements.add(target)
              
              // 动画完成后停止观察
              observer.unobserve(target)
            }
          })
        },
        {
          threshold,
          rootMargin
        }
      )
    }

    observer.observe(el)
  }


  /**
   * 观察多个元素（自动添加延迟）
   * 
   * @param {string} selector - CSS 选择器
   * @param {number} baseDelay - 基础延迟（可选）
   */
  const observeAll = (selector, baseDelay = 0) => {
    if (typeof window === 'undefined') return

    const elements = document.querySelectorAll(selector)
    if (elements.length === 0) return

    // 确保 observer 已创建
    if (!observer) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !animatedElements.has(entry.target)) {
              const target = entry.target
              const delay = target.dataset.staggerDelay || 0
              
              // 添加动画类
              target.style.animationDelay = `${delay}ms`
              target.classList.add('stagger-text-visible')
              
              animatedElements.add(target)
              observer.unobserve(target)
            }
          })
        },
        {
          threshold,
          rootMargin
        }
      )
    }

    elements.forEach((el, index) => {
      const delay = baseDelay + (index * staggerDelay)
      el.dataset.staggerDelay = delay
      observer.observe(el)
    })
  }


  /**
   * 为文字块添加逐层动画
   * 将文字内容按段落或句子分割，每个部分独立动画
   * 
   * @param {HTMLElement|string} element - 要处理的元素
   * @param {Object} options - 配置选项
   * @param {'sentence'|'paragraph'|'line'} options.mode - 分割模式
   * @param {number} options.delay - 每个部分的延迟
   */
  const staggerTextContent = (element, options = {}) => {
    if (typeof window === 'undefined') return

    const {
      mode = 'sentence',
      delay = 100
    } = options

    const el = typeof element === 'string' 
      ? document.querySelector(element) 
      : element

    if (!el) return

    const originalText = el.textContent
    const originalHTML = el.innerHTML

    // 根据模式分割文本
    let segments = []
    if (mode === 'sentence') {
      // 按句子分割（句号、问号、感叹号）
      segments = originalText.split(/([.!?]+\s*)/).filter(s => s.trim().length > 0)
    } else if (mode === 'paragraph') {
      // 按段落分割（换行符）
      segments = originalText.split(/\n+/).filter(s => s.trim().length > 0)
    } else if (mode === 'line') {
      // 按行分割（<br> 标签或换行）
      segments = originalHTML.split(/<br\s*\/?>/i).filter(s => s.trim().length > 0)
    }

    // 重新构建 HTML，每个部分添加动画类
    el.innerHTML = segments
      .map((segment, index) => {
        const span = document.createElement('span')
        span.className = 'stagger-text-inline'
        span.style.animationDelay = `${index * delay}ms`
        span.style.display = 'inline-block'
        span.textContent = segment
        return span.outerHTML
      })
      .join('')
  }


  /**
   * 清理观察器
   */
  const cleanup = () => {
    if (observer) {
      observer.disconnect()
      observer = null
    }
    animatedElements.clear()
  }


  onUnmounted(() => {
    cleanup()
  })


  return {
    observe,
    observeAll,
    staggerTextContent,
    cleanup
  }
}


/**
 * 自动初始化逐层文字动画
 * 在组件挂载时自动为所有标记的元素添加动画
 * 
 * @param {Object} options - 配置选项
 */
export function useAutoStaggeredText(options = {}) {
  const { observeAll } = useStaggeredText(options)

  onMounted(() => {
    // 延迟执行，确保 DOM 已完全渲染
    setTimeout(() => {
      // 观察所有标记的元素
      observeAll('.stagger-text', 0)
      
      // 观察标题
      observeAll('.stagger-title', 0)
      
      // 观察段落
      observeAll('.stagger-paragraph', 100)
      
      // 观察列表项
      observeAll('.stagger-list-item', 50)
      
      // 观察卡片
      observeAll('.stagger-card', 100)
    }, 100)
  })

  return {
    observeAll
  }
}
