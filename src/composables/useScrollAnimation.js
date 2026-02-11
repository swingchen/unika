/**
 * 滚动动画 Composable
 * 参考 realfood.gov 的滚动触发动画效果
 * 使用 Intersection Observer API 实现元素进入视口时的动画
 */

import { ref, onMounted, onUnmounted } from 'vue'


/**
 * 滚动动画 Hook
 * 当元素进入视口时，添加动画类
 * 
 * @param {Object} options - 配置选项
 * @param {string} options.animationClass - 动画类名（默认: 'fade-in-on-scroll'）
 * @param {number} options.threshold - 触发阈值（0-1，默认: 0.1）
 * @param {number} options.rootMargin - 根边距（默认: '0px 0px -50px 0px'）
 * @returns {Object} 包含 observeElement 方法的对象
 */
export function useScrollAnimation(options = {}) {
  const {
    animationClass = 'fade-in-on-scroll',
    threshold = 0.1,
    rootMargin = '0px 0px -50px 0px'
  } = options

  let observer = null

  /**
   * 观察元素，当进入视口时添加动画类
   * 
   * @param {HTMLElement|string} element - 要观察的元素或选择器
   * @param {string} customClass - 自定义动画类（可选）
   */
  const observeElement = (element, customClass = null) => {
    if (!element) return

    const el = typeof element === 'string' 
      ? document.querySelector(element) 
      : element

    if (!el) return

    // 如果元素已经有动画类，不再观察
    if (el.classList.contains(animationClass) || el.classList.contains(customClass || animationClass)) {
      return
    }

    if (!observer) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const target = entry.target
              const animClass = customClass || animationClass
              
              // 添加动画类
              target.classList.add(animClass)
              
              // 动画完成后，停止观察（可选）
              // observer.unobserve(target)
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
   * 观察多个元素
   * 
   * @param {string} selector - CSS 选择器
   * @param {string} customClass - 自定义动画类（可选）
   */
  const observeElements = (selector, customClass = null) => {
    if (typeof window === 'undefined') return

    const elements = document.querySelectorAll(selector)
    elements.forEach((el) => {
      observeElement(el, customClass)
    })
  }

  /**
   * 清理观察器
   */
  const cleanup = () => {
    if (observer) {
      observer.disconnect()
      observer = null
    }
  }

  // 组件卸载时清理
  onUnmounted(() => {
    cleanup()
  })

  return {
    observeElement,
    observeElements,
    cleanup
  }
}


/**
 * 数字计数动画
 * 参考 realfood.gov 的数字动画效果
 * 
 * @param {number} target - 目标数字
 * @param {number} duration - 动画持续时间（毫秒）
 * @param {Function} onUpdate - 更新回调函数
 * @returns {Promise} 动画完成的 Promise
 */
export function animateNumber(target, duration = 2000, onUpdate) {
  return new Promise((resolve) => {
    const start = 0
    const startTime = performance.now()

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)

      // 使用缓动函数（ease-out）
      const easeOut = 1 - Math.pow(1 - progress, 3)
      const current = Math.floor(start + (target - start) * easeOut)

      if (onUpdate) {
        onUpdate(current)
      }

      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        if (onUpdate) {
          onUpdate(target)
        }
        resolve()
      }
    }

    requestAnimationFrame(animate)
  })
}


/**
 * 视差滚动效果
 * 参考 realfood.gov 的视差滚动
 * 
 * @param {HTMLElement} element - 要应用视差效果的元素
 * @param {number} speed - 视差速度（0-1，默认: 0.5）
 */
export function useParallax(element, speed = 0.5) {
  if (!element || typeof window === 'undefined') return

  const handleScroll = () => {
    const scrolled = window.pageYOffset
    const parallax = scrolled * speed
    element.style.transform = `translateY(${parallax}px)`
  }

  onMounted(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
  })
}


/**
 * 文字动画 Hook
 * 参考 realfood.gov 的文字出现方式
 * 支持文字逐个单词/字符出现
 * 
 * @param {Object} options - 配置选项
 * @param {string} options.mode - 动画模式：'word'（单词）| 'char'（字符）| 'fade'（淡入）
 * @param {number} options.delay - 每个单词/字符的延迟（毫秒）
 * @returns {Object} 包含 animateText 方法的对象
 */
export function useTextAnimation(options = {}) {
  const {
    mode = 'word',
    delay = 50
  } = options

  /**
   * 为文字添加动画
   * 
   * @param {HTMLElement|string} element - 要动画的元素或选择器
   * @param {string} animationClass - 动画类名
   */
  const animateText = (element, animationClass = 'text-slide-up') => {
    if (!element || typeof window === 'undefined') return

    const el = typeof element === 'string' 
      ? document.querySelector(element) 
      : element

    if (!el) return

    if (mode === 'word') {
      // 按单词动画
      const words = el.textContent.split(' ')
      el.innerHTML = words
        .map((word, index) => 
          `<span class="text-stagger-word" style="animation-delay: ${index * delay}ms">${word}</span>`
        )
        .join(' ')
    } else if (mode === 'char') {
      // 按字符动画
      const chars = el.textContent.split('')
      el.innerHTML = chars
        .map((char, index) => 
          char === ' ' 
            ? ' ' 
            : `<span class="text-stagger-word" style="animation-delay: ${index * delay}ms">${char}</span>`
        )
        .join('')
    } else {
      // 整体淡入
      el.classList.add(animationClass)
    }
  }

  return {
    animateText
  }
}


/**
 * 双向滚动动画（进入和离开）
 * 参考 realfood.gov 的元素出现/离开方式
 * 
 * @param {Object} options - 配置选项
 * @returns {Object} 包含 observeElement 方法的对象
 */
export function useBidirectionalScrollAnimation(options = {}) {
  const {
    enterClass = 'fade-in-on-scroll',
    exitClass = 'fade-out-on-scroll',
    threshold = 0.1,
    rootMargin = '0px 0px -50px 0px'
  } = options

  let observer = null

  const observeElement = (element) => {
    if (!element || typeof window === 'undefined') return

    const el = typeof element === 'string' 
      ? document.querySelector(element) 
      : element

    if (!el) return

    if (!observer) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const target = entry.target
            
            if (entry.isIntersecting) {
              // 进入视口 - 添加进入动画，移除离开动画
              target.classList.remove(exitClass)
              target.classList.add(enterClass)
            } else {
              // 离开视口 - 添加离开动画，移除进入动画（可选）
              // 如果不需要离开动画，可以注释掉这部分
              // target.classList.remove(enterClass)
              // target.classList.add(exitClass)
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

  const cleanup = () => {
    if (observer) {
      observer.disconnect()
      observer = null
    }
  }

  onUnmounted(() => {
    cleanup()
  })

  return {
    observeElement,
    cleanup
  }
}
