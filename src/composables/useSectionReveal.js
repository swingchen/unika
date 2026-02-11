/**
 * Section 逐屏显示动画系统
 * 每一屏内容一开始隐藏，当 section 进入视口时，内容逐渐出现
 * 参考 realfood.gov 的逐屏内容出现效果
 */

import { onMounted, onUnmounted } from 'vue'


/**
 * Section 逐屏显示 Hook
 * 当 section 进入视口时，触发该 section 内所有内容的动画
 * 
 * @param {Object} options - 配置选项
 */
export function useSectionReveal(options = {}) {
  const {
    sectionSelector = '.fullpage-section',
    threshold = 0.2,  // section 20% 进入视口时触发（更早触发）
    rootMargin = '0px 0px -100px 0px',  // 提前触发
    staggerDelay = 120,  // 每个元素的延迟（增加延迟，确保顺序）
    animationDuration = 1000  // 动画持续时间
  } = options

  let sectionObserver = null
  const revealedSections = new Set()


  /**
   * 观察 section，当进入视口时触发内容动画
   */
  const observeSections = () => {
    if (typeof window === 'undefined') return

    const sections = document.querySelectorAll(sectionSelector)
    if (sections.length === 0) return

    if (!sectionObserver) {
      sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !revealedSections.has(entry.target)) {
              const section = entry.target
              
              // 检查 section 是否真的在视口中（避免误触发）
              const rect = section.getBoundingClientRect()
              const container = section.closest('.fullpage-scroll-container')
              const containerRect = container ? container.getBoundingClientRect() : { top: 0, height: window.innerHeight }
              const isVisible = rect.top < containerRect.top + containerRect.height * 0.7 && 
                               rect.bottom > containerRect.top + containerRect.height * 0.3
              
              if (isVisible) {
                revealedSections.add(section)
                
                // 触发该 section 内所有内容的动画
                revealSectionContent(section)
                
                // 停止观察该 section
                sectionObserver.unobserve(section)
              }
            }
          })
        },
        {
          threshold,
          rootMargin
        }
      )
    }

    sections.forEach((section) => {
      if (revealedSections.has(section)) return
      sectionObserver.observe(section)
    })
  }


  /**
   * 触发 section 内所有内容的动画
   * 严格按照顺序：标题 -> 段落 -> 卡片 -> 网格项 -> 列表项 -> 按钮
   * 首屏使用更短延迟，让内容更快出现
   * 
   * @param {HTMLElement} section - Section 元素
   */
  const revealSectionContent = (section) => {
    if (!section) return

    const sections = document.querySelectorAll(sectionSelector)
    const isFirstSection = sections[0] === section
    // 首屏节奏：标题 0 / 80，段落 120 / 220，卡片 320，按钮 450
    const firstTitleDelay = (i) => i * 80
    const firstParagraphDelay = (i) => 120 + i * 100
    const firstCardDelay = 320
    const firstCardStagger = 60
    const firstButtonDelay = 450

    // 移除所有隐藏类，准备显示
    const allHiddenElements = section.querySelectorAll('.section-content-hidden')
    allHiddenElements.forEach((element) => {
      element.classList.remove('section-content-hidden')
      // 移除内联样式，让 CSS 动画控制
      element.style.opacity = ''
      element.style.transform = ''
      element.style.transition = ''
      element.style.visibility = ''
    })

    // 移除所有其他可能的动画类，防止冲突
    const allElements = section.querySelectorAll('*')
    allElements.forEach((el) => {
      el.classList.remove('realfood-title-in', 'realfood-paragraph-in', 
                          'realfood-card-in', 'realfood-item-in', 
                          'realfood-grid-item-in', 'stagger-text-visible',
                          'fade-in-on-scroll', 'title-slide-up', 
                          'paragraph-slide-up', 'scale-in-smooth')
    })

    // 使用 Set 记录已处理的元素，避免重复
    const processedElements = new Set()
    const sectionTitleText = section.querySelector('.stagger-title')?.textContent ?? ''
    const isBenefitsSection = sectionTitleText.includes('Benefits for Everyone')
    const isComplianceSection = sectionTitleText.includes('Security & Compliance You Can Trust')
    const isTestimonialsSection = sectionTitleText.includes('Trusted by Healthcare Providers')
    const isCTASection = sectionTitleText.includes('Ready to Transform Patient Care')

    // 1. 标题动画 - 最先出现（延迟 0ms）；排除卡片内的 h3、Testimonials 的 partners 块
    const titleCandidates = section.querySelectorAll('.stagger-title, h1, h2, h3')
    const sectionTitles = Array.from(titleCandidates).filter(
      (el) => !el.closest('.card') && !el.closest('.partners-block')
    )
    sectionTitles.forEach((title, index) => {
      if (!processedElements.has(title)) {
        processedElements.add(title)
        title.classList.add('section-reveal-title')
        const delay = isFirstSection ? firstTitleDelay(index) : index * 200
        title.style.setProperty('--reveal-delay', `${delay}ms`)
        if (isComplianceSection || isTestimonialsSection || isCTASection) {
          title.style.removeProperty('opacity')
          title.style.removeProperty('visibility')
        }
      }
    })

    // 2. 段落动画 - 在标题之后（延迟 600ms）；Compliance 只动主说明，与 Benefits 一致
    const paragraphCandidates = section.querySelectorAll('.stagger-paragraph, p:not(h1 p, h2 p, h3 p)')
    const paragraphsToAnimate = isComplianceSection
      ? Array.from(paragraphCandidates).filter((p) => p.classList.contains('stagger-paragraph') && !p.closest('.grid') && !p.closest('.cta-block'))
      : Array.from(paragraphCandidates).filter((p) => !p.closest('.cta-block') && !p.closest('.partners-block'))
    paragraphsToAnimate.forEach((p, index) => {
      if (!processedElements.has(p) && !p.closest('h1, h2, h3')) {
        processedElements.add(p)
        p.classList.add('section-reveal-paragraph')
        const delay = isFirstSection ? firstParagraphDelay(index) : 600 + (index * 100)
        p.style.setProperty('--reveal-delay', `${delay}ms`)
        if (isComplianceSection || isTestimonialsSection || isCTASection) {
          p.style.removeProperty('opacity')
          p.style.removeProperty('visibility')
        }
      }
    })

    // 3. 卡片动画 - 在段落之后（延迟 800ms，更快的节奏）
    const cards = section.querySelectorAll('.stagger-card, .card')
    cards.forEach((card, index) => {
      if (!processedElements.has(card)) {
        processedElements.add(card)
        card.classList.add('section-reveal-card')
        const isAISection = section.querySelector('.stagger-title')?.textContent?.includes('AI-Powered')
        const base = isFirstSection ? firstCardDelay : 800
        const stagger = isFirstSection ? firstCardStagger : (isAISection ? 80 : staggerDelay)
        card.style.setProperty('--reveal-delay', `${base + (index * stagger)}ms`)
      }
    })

    // 4. 网格元素动画 - Compliance 按块：认证块(800ms)、特性块(1600ms)，用 children 兼容性更好
    const grids = section.querySelectorAll('.grid')
    if (isComplianceSection && grids.length >= 2) {
      grids.forEach((grid, gridIndex) => {
        const children = Array.from(grid.children).filter(
          (el) => !el.classList.contains('stagger-card') && !el.classList.contains('card') && !el.classList.contains('section-reveal-card')
        )
        const blockDelay = gridIndex === 0 ? 800 : 1600 // 认证块 800ms，特性块 1600ms（等认证动画结束）
        children.forEach((item) => {
          if (!processedElements.has(item)) {
            processedElements.add(item)
            item.classList.add('section-reveal-item')
            item.style.setProperty('--reveal-delay', `${blockDelay}ms`)
            item.style.removeProperty('opacity')
            item.style.removeProperty('visibility')
          }
        })
      })
    } else {
      const gridItemCandidates = section.querySelectorAll('.grid > *:not(.stagger-card):not(.card):not(.section-reveal-card)')
      const gridItemsToAnimate = isTestimonialsSection
        ? Array.from(gridItemCandidates).filter((item) => !item.closest('.partners-block'))
        : Array.from(gridItemCandidates)
      const gridBase = isFirstSection ? 400 : 1800
      const gridStagger = isFirstSection ? 60 : 100
      gridItemsToAnimate.forEach((item, index) => {
        if (!processedElements.has(item)) {
          processedElements.add(item)
          item.classList.add('section-reveal-item')
          item.style.setProperty('--reveal-delay', `${gridBase + (index * gridStagger)}ms`)
          if (isTestimonialsSection) {
            item.style.removeProperty('opacity')
            item.style.removeProperty('visibility')
          }
        }
      })
    }

    // Testimonials 合作伙伴块：在卡片之后按顺序出现（提示句 → EHR 标题 → EHR 格 → Device 标题 → Device 格）
    if (isTestimonialsSection) {
      const partnersBlock = section.querySelector('.partners-block')
      if (partnersBlock) {
        const introP = partnersBlock.querySelector('p')
        const blocks = Array.from(partnersBlock.querySelectorAll('div.mb-4, div.mb-5'))
        const firstBlock = blocks[0]
        const secondBlock = blocks[1] || partnersBlock.querySelector('div:last-child')
        const getGridChildren = (parent) => {
          const grid = parent?.querySelector('.grid')
          return grid ? Array.from(grid.children) : []
        }
        const h3First = firstBlock?.querySelector('h3')
        const h3Second = secondBlock?.querySelector('h3')
        const grid1Items = firstBlock ? getGridChildren(firstBlock) : []
        const grid2Items = secondBlock ? getGridChildren(secondBlock) : []

        const addReveal = (el, className, delay) => {
          if (el && !processedElements.has(el)) {
            processedElements.add(el)
            el.classList.add(className)
            el.style.setProperty('--reveal-delay', `${delay}ms`)
            el.style.removeProperty('opacity')
            el.style.removeProperty('visibility')
          }
        }
        addReveal(introP, 'section-reveal-paragraph', 1600)
        addReveal(h3First, 'section-reveal-title', 1800)
        grid1Items.forEach((item) => addReveal(item, 'section-reveal-item', 2000))
        addReveal(h3Second, 'section-reveal-title', 2200)
        grid2Items.forEach((item) => addReveal(item, 'section-reveal-item', 2400))
      }
    }

    // 5. 列表项动画 - 在卡片之后较快出现（延迟 1200ms）；Benefits 等双栏卡片不逐项动，避免过长
    const listItems = section.querySelectorAll('.stagger-list-item, ul li, ol li')
    const listItemsToAnimate = isBenefitsSection ? [] : Array.from(listItems)
    listItemsToAnimate.forEach((item, index) => {
      if (!processedElements.has(item)) {
        processedElements.add(item)
        item.classList.add('section-reveal-item')
        item.style.setProperty('--reveal-delay', `${1200 + (index * 80)}ms`)
      }
    })

    // 6. 按钮和 CTA 动画 - Benefits 卡片内按钮随卡片出现；Compliance CTA 整块（提示句+按钮）一起出现
    const buttonCandidates = section.querySelectorAll('.btn, button:not([aria-label="Toggle menu"]), a[class*="btn"]')
    let buttonsToAnimate = isBenefitsSection
      ? Array.from(buttonCandidates).filter((btn) => !btn.closest('.card'))
      : Array.from(buttonCandidates)
    const complianceCtaParagraphDelay = 2600 // 提示句先出
    const complianceCtaButtonDelay = 2800   // 按钮紧随其后
    buttonsToAnimate.forEach((btn, index) => {
      if (!processedElements.has(btn)) {
        processedElements.add(btn)
        btn.classList.add('section-reveal-button')
        const delay = isComplianceSection ? complianceCtaButtonDelay : (isFirstSection ? firstButtonDelay + (index * 80) : 2200 + (index * 100))
        btn.style.setProperty('--reveal-delay', `${delay}ms`)
        if (isComplianceSection) {
          btn.style.removeProperty('opacity')
          btn.style.removeProperty('visibility')
          if (btn.closest('.container-custom')) {
            const ctaBlock = btn.parentElement
            const ctaP = ctaBlock?.querySelector('p')
            if (ctaP && !processedElements.has(ctaP)) {
              processedElements.add(ctaP)
              ctaP.classList.add('section-reveal-paragraph')
              ctaP.style.setProperty('--reveal-delay', `${complianceCtaParagraphDelay}ms`)
              ctaP.style.removeProperty('opacity')
              ctaP.style.removeProperty('visibility')
            }
          }
        }
      }
    })

    // CTA section（Ready to Transform Patient Care?）：标题 → 描述 → 按钮组 → 联系信息
    if (isCTASection) {
      const ctaActions = section.querySelector('.cta-actions')
      const ctaContact = section.querySelector('.cta-contact')
      const addReveal = (el, delay) => {
        if (el && !processedElements.has(el)) {
          processedElements.add(el)
          el.classList.add('section-reveal-item')
          el.style.setProperty('--reveal-delay', `${delay}ms`)
          el.style.removeProperty('opacity')
          el.style.removeProperty('visibility')
        }
      }
      addReveal(ctaActions, 1000)
      addReveal(ctaContact, 1200)
    }
  }


  /**
   * 初始化 section 内容：Compliance / Testimonials / CTA 的待动画元素先隐藏，进入视口后再按顺序出现
   */
  const initSectionContent = () => {
    if (typeof window === 'undefined') return

    const sections = document.querySelectorAll(sectionSelector)
    if (sections.length === 0) {
      console.warn('No sections found with selector:', sectionSelector)
      return
    }

    sections.forEach((section, sectionIndex) => {
      const titleText = section.querySelector('.stagger-title')?.textContent ?? ''
      const isComplianceSection = titleText.includes('Security & Compliance You Can Trust')
      const isTestimonialsSection = titleText.includes('Trusted by Healthcare Providers')
      const isCTASection = titleText.includes('Ready to Transform Patient Care')

      if (isComplianceSection) {
        // Compliance：待动画元素初始隐藏，避免「先进去再被隐藏」的闪烁
        const titles = Array.from(section.querySelectorAll('.stagger-title, h1, h2, h3')).filter((el) => !el.closest('.card'))
        const mainP = Array.from(section.querySelectorAll('.stagger-paragraph')).filter((p) => !p.closest('.grid') && !p.closest('.cta-block'))
        const grids = section.querySelectorAll('.grid')
        const ctaBlock = section.querySelector('.cta-block')
        const ctaP = ctaBlock?.querySelector('p')
        const ctaBtn = ctaBlock?.querySelector('.btn, a[class*="btn"]')

        const hide = (el) => {
          if (el) {
            el.style.setProperty('opacity', '0')
            el.style.setProperty('visibility', 'hidden')
          }
        }
        titles.forEach(hide)
        mainP.forEach(hide)
        grids.forEach((grid) => Array.from(grid.children).forEach(hide))
        hide(ctaP)
        hide(ctaBtn)
      } else if (isTestimonialsSection) {
        // Testimonials：标题、主说明、卡片、合作伙伴块 初始隐藏，进入视口后按顺序出现
        const hide = (el) => {
          if (el) {
            el.style.setProperty('opacity', '0')
            el.style.setProperty('visibility', 'hidden')
          }
        }
        const titles = Array.from(section.querySelectorAll('.stagger-title, h1, h2, h3')).filter(
          (el) => !el.closest('.card') && !el.closest('.partners-block')
        )
        const mainP = Array.from(section.querySelectorAll('.stagger-paragraph')).filter(
          (p) => !p.closest('.partners-block')
        )
        const cards = section.querySelectorAll('.card')
        titles.forEach(hide)
        mainP.forEach(hide)
        cards.forEach(hide)
        const partnersBlock = section.querySelector('.partners-block')
        if (partnersBlock) {
          partnersBlock.querySelectorAll('p, h3, .grid > *').forEach(hide)
        }
      } else if (isCTASection) {
        // CTA：标题、描述、按钮组、联系信息 初始隐藏，进入视口后按顺序出现
        const hide = (el) => {
          if (el) {
            el.style.setProperty('opacity', '0')
            el.style.setProperty('visibility', 'hidden')
          }
        }
        const titles = section.querySelectorAll('.stagger-title, h1, h2, h3')
        const mainP = section.querySelectorAll('.stagger-paragraph')
        const ctaActions = section.querySelector('.cta-actions')
        const ctaContact = section.querySelector('.cta-contact')
        titles.forEach(hide)
        mainP.forEach(hide)
        hide(ctaActions)
        hide(ctaContact)
      } else {
        // 其他 section：清除隐藏，保持可见
        const allElements = section.querySelectorAll('*')
        allElements.forEach((element) => {
          element.classList.remove('section-content-hidden')
          element.style.removeProperty('opacity')
          element.style.removeProperty('transform')
          element.style.removeProperty('visibility')
          element.style.removeProperty('transition')
        })
        section.classList.remove('section-content-hidden')
        section.style.removeProperty('opacity')
        section.style.removeProperty('transform')
        section.style.removeProperty('visibility')
        section.style.removeProperty('transition')
      }
    })
  }


  /**
   * 清理观察器
   */
  const cleanup = () => {
    if (sectionObserver) {
      sectionObserver.disconnect()
      sectionObserver = null
    }
    revealedSections.clear()
  }


  onMounted(() => {
    requestAnimationFrame(() => {
      initSectionContent()
      const sections = document.querySelectorAll(sectionSelector)
      // 首屏立即 reveal，不等待 IntersectionObserver，避免首屏出现慢
      if (sections.length > 0) {
        const first = sections[0]
        revealedSections.add(first)
        revealSectionContent(first)
        sectionObserver = null // 下面 observeSections 会重建 observer，会 observe 其余 section
      }
      observeSections()
    })
  })


  onUnmounted(() => {
    cleanup()
  })


  return {
    observeSections,
    revealSectionContent,
    initSectionContent,
    cleanup
  }
}
