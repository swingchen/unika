/**
 * RealFood.gov 风格的增强动画系统
 * 更接近 realfood.gov 的交互体验
 * 优化动画节奏、触发时机和交互反馈
 */

import { onMounted, onUnmounted, ref } from 'vue'


/**
 * RealFood 风格的滚动动画 Hook
 * 更精确的触发时机、更自然的动画节奏
 * 
 * @param {Object} options - 配置选项
 */
export function useRealfoodAnimation(options = {}) {
  const {
    staggerDelay = 80,           // 更短的延迟，更流畅
    threshold = 0.05,             // 降低阈值，确保元素能触发动画
    rootMargin = '0px 0px -50px 0px',  // 减小边距，更早触发
    animationDuration = 1000,      // 更长的动画时间，更自然
    easing = 'cubic-bezier(0.16, 1, 0.3, 1)'  // 更平滑的缓动
  } = options

  let observer = null
  const animatedElements = new Set()
  const elementDelays = new Map()


  /**
   * 观察元素并添加动画
   * 
   * @param {HTMLElement|string} element - 要观察的元素
   * @param {Object} config - 动画配置
   */
  const observe = (element, config = {}) => {
    if (typeof window === 'undefined') return

    const el = typeof element === 'string' 
      ? document.querySelector(element) 
      : element

    if (!el || animatedElements.has(el)) return

    const {
      delay = null,
      animationClass = 'realfood-fade-in',
      customThreshold = threshold
    } = config

    // 存储延迟
    if (delay !== null) {
      elementDelays.set(el, delay)
    }

    if (!observer) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !animatedElements.has(entry.target)) {
              const target = entry.target
              const elementDelay = elementDelays.get(target) || 0
              
              // 设置动画延迟和持续时间
              target.style.setProperty('--animation-delay', `${elementDelay}ms`)
              target.style.setProperty('--animation-duration', `${animationDuration}ms`)
              target.style.setProperty('--animation-easing', easing)
              
              // 添加动画类
              target.classList.add(animationClass)
              target.classList.add('realfood-animated')
              
              animatedElements.add(target)
              
              // 动画完成后停止观察
              setTimeout(() => {
                observer.unobserve(target)
              }, animationDuration + elementDelay + 100)
            }
          })
        },
        {
          threshold: customThreshold,
          rootMargin
        }
      )
    }

    observer.observe(el)
  }


  /**
   * 批量观察元素，自动添加错落延迟
   * 
   * @param {string} selector - CSS 选择器
   * @param {Object} config - 配置选项
   */
  const observeAll = (selector, config = {}) => {
    if (typeof window === 'undefined') return

    const {
      baseDelay = 0,
      staggerDelay: customStaggerDelay = staggerDelay,
      animationClass = 'realfood-fade-in',
      customThreshold = threshold
    } = config

    const elements = document.querySelectorAll(selector)
    
    elements.forEach((el, index) => {
      const delay = baseDelay + (index * customStaggerDelay)
      observe(el, {
        delay,
        animationClass,
        customThreshold
      })
    })
  }


  /**
   * 为文字元素添加逐层动画
   * 更接近 realfood.gov 的文字出现方式
   * 
   * @param {HTMLElement|string} element - 文字元素
   * @param {Object} options - 配置选项
   */
  const staggerText = (element, options = {}) => {
    if (typeof window === 'undefined') return

    const {
      mode = 'sentence',  // 'sentence', 'word', 'char'
      delay = 60,
      animationClass = 'realfood-text-stagger'
    } = options

    const el = typeof element === 'string' 
      ? document.querySelector(element) 
      : element

    if (!el) return

    const originalText = el.textContent.trim()
    let segments = []

    if (mode === 'sentence') {
      // 按句子分割（保留标点）
      segments = originalText.split(/([.!?]+\s*)/).filter(s => s.trim().length > 0)
    } else if (mode === 'word') {
      // 按单词分割
      segments = originalText.split(/\s+/).filter(s => s.length > 0)
    } else if (mode === 'char') {
      // 按字符分割
      segments = originalText.split('')
    }

    // 重新构建 HTML
    el.innerHTML = segments
      .map((segment, index) => {
        const span = document.createElement('span')
        span.className = 'realfood-text-segment'
        span.style.setProperty('--segment-delay', `${index * delay}ms`)
        span.textContent = segment + (mode === 'word' ? ' ' : '')
        return span.outerHTML
      })
      .join('')

    // 观察整个元素
    observe(el, { animationClass: 'realfood-text-container' })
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
    elementDelays.clear()
  }


  onUnmounted(() => {
    cleanup()
  })


  return {
    observe,
    observeAll,
    staggerText,
    cleanup
  }
}


/**
 * 自动初始化 RealFood 风格动画
 * 在组件挂载时自动应用
 * 
 * @param {Object} options - 配置选项
 */
export function useAutoRealfoodAnimation(options = {}) {
  const { observeAll, staggerText } = useRealfoodAnimation(options)

  onMounted(() => {
    // 延迟执行，确保 DOM 完全渲染
    // 注意：这个系统现在只处理 Hero section，其他 section 由 useSectionReveal 处理
    setTimeout(() => {
      // 只处理 Hero section（第一个 section）的元素
      const heroSection = document.querySelector('.fullpage-section:first-child')
      if (!heroSection) return

      // 1. Hero section 标题动画
      const heroTitles = heroSection.querySelectorAll('.stagger-title, h1')
      heroTitles.forEach((title, index) => {
        observe(title, {
          delay: index * 200,
          animationClass: 'realfood-title-in',
          customThreshold: 0.1
        })
      })

      // 2. Hero section 段落动画
      const heroParagraphs = heroSection.querySelectorAll('.stagger-paragraph, p')
      heroParagraphs.forEach((p, index) => {
        observe(p, {
          delay: 400 + (index * 100),
          animationClass: 'realfood-paragraph-in',
          customThreshold: 0.1
        })
      })

      // 3. Hero section 卡片动画
      const heroCards = heroSection.querySelectorAll('.stagger-card, .card')
      heroCards.forEach((card, index) => {
        observe(card, {
          delay: 600 + (index * 100),
          animationClass: 'realfood-card-in',
          customThreshold: 0.1
        })
      })

      // 6. Hero Section 特殊处理 - 立即显示
      const heroTitle = document.querySelector('.fullpage-section:first-child h1')
      if (heroTitle) {
        // Hero 标题立即显示，不需要等待滚动
        setTimeout(() => {
          heroTitle.classList.add('realfood-hero-title')
          heroTitle.style.setProperty('--animation-delay', '300ms')
        }, 100)
      }

      const heroParagraph = document.querySelector('.fullpage-section:first-child .stagger-paragraph')
      if (heroParagraph) {
        // Hero 段落立即显示
        setTimeout(() => {
          heroParagraph.classList.add('realfood-hero-paragraph')
          heroParagraph.style.setProperty('--animation-delay', '600ms')
        }, 100)
      }

      // 7. Fallback: 如果元素在视口内但没有触发动画，强制显示
      setTimeout(() => {
        const allStaggerElements = document.querySelectorAll(
          '.stagger-title, .stagger-paragraph, .stagger-card, .stagger-list-item'
        )
        allStaggerElements.forEach((el) => {
          const rect = el.getBoundingClientRect()
          const isInViewport = rect.top < window.innerHeight && rect.bottom > 0
          
          // 如果元素在视口内但没有动画类，强制添加
          if (isInViewport && !el.classList.contains('realfood-animated')) {
            // 检查是否有对应的动画类
            if (el.classList.contains('stagger-title') && !el.classList.contains('realfood-title-in')) {
              el.classList.add('realfood-title-in')
              el.style.setProperty('--animation-delay', '0ms')
            } else if (el.classList.contains('stagger-paragraph') && !el.classList.contains('realfood-paragraph-in')) {
              el.classList.add('realfood-paragraph-in')
              el.style.setProperty('--animation-delay', '0ms')
            } else if (el.classList.contains('stagger-card') && !el.classList.contains('realfood-card-in')) {
              el.classList.add('realfood-card-in')
              el.style.setProperty('--animation-delay', '0ms')
            } else if (el.classList.contains('stagger-list-item') && !el.classList.contains('realfood-item-in')) {
              el.classList.add('realfood-item-in')
              el.style.setProperty('--animation-delay', '0ms')
            }
          }
        })
      }, 500)
    }, 150)
  })

  return {
    observeAll,
    staggerText
  }
}


/**
 * 滚动视差效果
 * 参考 realfood.gov 的视差滚动
 * 
 * @param {HTMLElement|string} element - 要应用视差的元素
 * @param {number} speed - 视差速度（0-1）
 */
export function useRealfoodParallax(element, speed = 0.3) {
  const scrollY = ref(0)

  const handleScroll = () => {
    if (typeof window === 'undefined') return
    scrollY.value = window.pageYOffset || document.documentElement.scrollTop
  }

  onMounted(() => {
    if (typeof window === 'undefined') return

    const el = typeof element === 'string' 
      ? document.querySelector(element) 
      : element

    if (!el) return

    window.addEventListener('scroll', handleScroll, { passive: true })

    // 应用视差效果
    const updateParallax = () => {
      const yPos = scrollY.value * speed
      el.style.transform = `translateY(${yPos}px)`
      requestAnimationFrame(updateParallax)
    }

    updateParallax()
  })

  onUnmounted(() => {
    if (typeof window === 'undefined') return
    window.removeEventListener('scroll', handleScroll)
  })
}
