/**
 * Lenis 平滑滚动 - 仅用于 window 滚动的页面
 * 首页全屏滚动在 .fullpage-scroll-container 内，必须禁用 Lenis 否则会抢滚轮导致无法滚动
 */

import { onMounted, onUnmounted, watch, computed } from 'vue'
import Lenis from 'lenis'

export function useLenis(options = {}) {
  const {
    duration = 1.2,
    easing = (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel = true,
    touchMultiplier = 2,
    enabled = true
  } = options

  let lenis = null
  let rafId = null

  const startRaf = () => {
    if (!lenis) return
    const raf = (time) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)
  }

  const stopRaf = () => {
    if (rafId != null) {
      cancelAnimationFrame(rafId)
      rafId = null
    }
  }

  const destroy = () => {
    stopRaf()
    if (lenis) {
      lenis.destroy()
      lenis = null
    }
  }

  const init = () => {
    if (typeof window === 'undefined') return
    if (lenis) return
    lenis = new Lenis({
      duration,
      easing,
      smoothWheel,
      touchMultiplier
    })
    startRaf()
  }

  const enabledRef = computed(() =>
    typeof enabled === 'function' ? enabled() : !!enabled
  )

  onMounted(() => {
    if (enabledRef.value) init()
    const stop = watch(enabledRef, (on) => {
      if (on) init()
      else destroy()
    })
    onUnmounted(() => {
      stop()
      destroy()
    })
  })

  return { lenis: () => lenis, init, destroy }
}
