import { useEffect } from 'react'

/**
 * Observes [data-reveal] elements for entrance animations and updates
 * --scroll-p (0..1) on [data-scroll-progress] elements for Onda-style
 * scroll-driven motion across all browsers.
 */
export function useScrollAnimations(depKey) {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const reveals = Array.from(document.querySelectorAll('[data-reveal]'))
    const progressEls = Array.from(document.querySelectorAll('[data-scroll-progress]'))

    if (reduced) {
      reveals.forEach((el) => el.classList.add('is-visible'))
      progressEls.forEach((el) => el.style.setProperty('--scroll-p', '1'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          }
        })
      },
      { threshold: 0.14, rootMargin: '0px 0px -6% 0px' }
    )

    reveals.forEach((el) => observer.observe(el))

    let rafId = 0
    const updateProgress = () => {
      rafId = 0
      const vh = window.innerHeight || 1
      progressEls.forEach((el) => {
        const rect = el.getBoundingClientRect()
        const total = vh + rect.height
        const raw = (vh - rect.top) / (total || 1)
        const clamped = Math.max(0, Math.min(1, raw))
        el.style.setProperty('--scroll-p', clamped.toFixed(4))
      })
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress)
      }
    }

    updateProgress()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [depKey])
}
