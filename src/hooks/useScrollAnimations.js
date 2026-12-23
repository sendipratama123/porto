import { useEffect } from 'react'

function clamp01(v) {
  return Math.max(0, Math.min(1, v))
}

function easePower1InOut(t) {
  return -(Math.cos(Math.PI * t) - 1) / 2
}

function easePower2InOut(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
}

function easePower3In(t) {
  return t * t * t
}

/**
 * Observes [data-reveal] elements, updates --scroll-p on [data-scroll-progress],
 * and drives Onda's exact Hero globe -> Statement dot & Footer dot -> Footer globe transitions.
 */
export function useScrollAnimations(depKey) {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const reveals = Array.from(document.querySelectorAll('[data-reveal]'))
    const progressEls = Array.from(document.querySelectorAll('[data-scroll-progress]'))

    const hero = document.getElementById('hero')
    const heroAperture = hero?.querySelector('.hero__aperture')
    const heroOrbit = hero?.querySelector('.hero__orbit')
    const heroTint = hero?.querySelector('.hero__tint')
    const heroWord = hero?.querySelector('.hero__word')
    const statementDot = document.querySelector('.statement__dot')

    const footer = document.getElementById('footer')
    const footerBye = footer?.querySelector('.footer__bye')
    const footerPeriod = footer?.querySelector('.footer__period')
    const footerAperture = footer?.querySelector('.footer__aperture')
    const footerTint = footer?.querySelector('.footer__tint')
    const footerWord = footer?.querySelector('.footer__word')

    if (reduced) {
      reveals.forEach((el) => el.classList.add('is-visible'))
      progressEls.forEach((el) => el.style.setProperty('--scroll-p', '1'))
      if (footerAperture) footerAperture.style.scale = '1'
      if (footerTint) footerTint.style.opacity = '0'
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

    let heroMetrics = { dx: 0, dy: 0, s: 0.05 }
    let footerDotScale = 0.17

    const measureGlobes = () => {
      if (hero && heroAperture && statementDot) {
        const heroStage = hero.querySelector('.hero__stage')
        const prevTrans = heroAperture.style.translate
        const prevScale = heroAperture.style.scale
        const prevStageAnim = heroStage ? heroStage.style.animation : ''

        heroAperture.style.translate = '0px 0px'
        heroAperture.style.scale = '1'
        if (heroStage) heroStage.style.animation = 'none'

        const aRect = heroAperture.getBoundingClientRect()
        const dRect = statementDot.getBoundingClientRect()
        if (aRect.width > 0 && dRect.width > 0) {
          const aCx = aRect.left + window.scrollX + aRect.width / 2
          const aCy = aRect.top + window.scrollY + aRect.height / 2
          const dCx = dRect.left + window.scrollX + dRect.width / 2
          const dCy = dRect.top + window.scrollY + dRect.height / 2
          heroMetrics = {
            dx: dCx - aCx,
            dy: dCy - aCy,
            s: Math.max(0.03, dRect.width / aRect.width),
          }
        }
        if (heroStage) heroStage.style.animation = prevStageAnim
        heroAperture.style.translate = prevTrans
        heroAperture.style.scale = prevScale
      }

      if (footerPeriod && footerAperture) {
        const pW = footerPeriod.offsetWidth
        const aW = footerAperture.offsetWidth
        if (pW > 0 && aW > 0) {
          footerDotScale = pW / aW
        }
      }
    }

    let rafId = 0
    const updateScroll = () => {
      rafId = 0
      const vh = window.innerHeight || 1
      const docH = Math.max(1, document.documentElement.scrollHeight - vh)
      document.documentElement.style.setProperty(
        '--doc-progress',
        clamp01(window.scrollY / docH).toFixed(4)
      )

      progressEls.forEach((el) => {
        const rect = el.getBoundingClientRect()
        const total = vh + rect.height
        const raw = (vh - rect.top) / (total || 1)
        el.style.setProperty('--scroll-p', clamp01(raw).toFixed(4))
      })

      // Hero globe -> Statement period transition (cover 100vh -> 30vh)
      if (hero && heroAperture) {
        const rect = hero.getBoundingClientRect()
        hero.classList.toggle('is-offscreen', rect.bottom < 0)

        const scrollDist = Math.max(1, vh * 0.7)
        const p = clamp01(-rect.top / scrollDist)

        const moveP = easePower1InOut(p)
        const shrinkP = easePower3In(p)
        const scale = 1 - (1 - heroMetrics.s) * shrinkP

        heroAperture.style.translate = `${(heroMetrics.dx * moveP).toFixed(2)}px ${(heroMetrics.dy * moveP).toFixed(2)}px`
        heroAperture.style.scale = scale.toFixed(4)
        heroAperture.style.opacity = p >= 0.99 ? '0' : '1'

        if (heroOrbit) {
          heroOrbit.style.opacity = clamp01(1 - p / 0.3).toFixed(3)
        }
        if (heroTint) {
          const tintP = clamp01((p - 0.4) / 0.6)
          heroTint.style.opacity = (tintP * tintP).toFixed(3)
        }
        if (heroWord) {
          const isDesktopLandscape =
            window.innerWidth >= 900 && window.innerWidth > window.innerHeight
          heroWord.style.translate = isDesktopLandscape
            ? `${(-14 * p).toFixed(2)}% 0px`
            : '0px 0px'
        }
      }

      // Footer period -> Footer globe swell transition
      if (footer && footerBye && footerAperture) {
        const fRect = footer.getBoundingClientRect()
        footer.classList.toggle('is-offscreen', fRect.top > vh)

        const bRect = footerBye.getBoundingClientRect()
        const rawP = clamp01((vh - bRect.top) / (vh * 0.45))
        const swellP = easePower2InOut(rawP)
        const scale = footerDotScale + (1 - footerDotScale) * swellP

        footerAperture.style.scale = scale.toFixed(4)

        if (footerTint) {
          const clearP = clamp01((rawP - 0.45) / 0.5)
          footerTint.style.opacity = (1 - clearP).toFixed(3)
        }
        if (footerWord) {
          const riseP = clamp01(rawP / 0.8)
          const easedRise = 1 - Math.pow(1 - riseP, 2)
          footerWord.style.translate = `0px ${(30 * (1 - easedRise)).toFixed(2)}%`
        }
      }
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll)
      }
    }

    const onResize = () => {
      measureGlobes()
      updateScroll()
    }

    // Measure after fonts/layout settle
    measureGlobes()
    updateScroll()
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        measureGlobes()
        updateScroll()
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [depKey])
}
