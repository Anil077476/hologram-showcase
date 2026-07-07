import { useEffect } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Lightweight smooth-scroll: eases the native scroll position toward its
 * target each frame, then tells ScrollTrigger to re-measure. This avoids
 * pulling in the Lenis package while still giving that "eased" cinematic
 * scroll feel. Swap in the real `lenis` package later if you want its
 * extra features (touch/trackpad tuning, virtual scroll, etc).
 */
export function useSmoothScroll() {
  useEffect(() => {
    let current = window.scrollY
    let target = window.scrollY
    let rafId: number

    const onScroll = () => {
      target = window.scrollY
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    const tick = () => {
      current += (target - current) * 0.09
      if (Math.abs(target - current) < 0.05) current = target
      ScrollTrigger.update()
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(rafId)
    }
  }, [])
}
