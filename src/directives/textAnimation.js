/**
 * 文字动画指令
 * 参考 realfood.gov 的文字出现方式
 * 支持文字逐个单词/字符出现
 */

/**
 * 文字动画指令
 * 使用方式: v-text-animate="{ mode: 'word', delay: 50 }"
 */
export const textAnimation = {
  mounted(el, binding) {
    const options = binding.value || {}
    const mode = options.mode || 'fade' // 'word' | 'char' | 'fade'
    const delay = options.delay || 50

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
      el.classList.add('text-slide-up')
    }
  }
}
