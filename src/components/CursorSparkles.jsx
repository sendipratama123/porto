import { useEffect, useRef } from 'react'

export function CursorSparkles() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches
    if (reduced || coarse) return undefined

    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let width = window.innerWidth
    let height = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const particles = []
    let lastX = -999
    let lastY = -999
    let rafId = 0

    const spawn = (x, y, count = 2, burst = false) => {
      for (let i = 0; i < count; i++) {
        const angle = burst
          ? (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4
          : Math.random() * Math.PI * 2
        const speed = burst
          ? 1.4 + Math.random() * 2.8
          : 0.35 + Math.random() * 1.15
        particles.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (burst ? 0.4 : 0.25),
          size: burst ? 2.8 + Math.random() * 4.2 : 2 + Math.random() * 3.6,
          life: 1,
          decay: burst ? 0.022 + Math.random() * 0.015 : 0.026 + Math.random() * 0.018,
          rot: Math.random() * Math.PI,
          vRot: (Math.random() - 0.5) * 0.14,
          shard: Math.random() > 0.35,
        })
      }
      if (particles.length > 140) {
        particles.splice(0, particles.length - 140)
      }
    }

    const drawFourPointStar = (p) => {
      const r = p.size * (0.55 + p.life * 0.65)
      const inner = r * 0.26
      ctx.beginPath()
      for (let i = 0; i < 8; i++) {
        const rad = i % 2 === 0 ? r : inner
        const a = (i * Math.PI) / 4
        const px = Math.cos(a) * rad
        const py = Math.sin(a) * rad
        if (i === 0) ctx.moveTo(px, py)
        else ctx.lineTo(px, py)
      }
      ctx.closePath()
      ctx.fill()
    }

    const drawLightShard = (p) => {
      const len = p.size * (1.2 + p.life * 0.8)
      const w = p.size * 0.32
      ctx.beginPath()
      ctx.moveTo(0, -len)
      ctx.lineTo(w, 0)
      ctx.lineTo(0, len * 0.65)
      ctx.lineTo(-w, 0)
      ctx.closePath()
      ctx.fill()
    }

    const tick = () => {
      ctx.clearRect(0, 0, width, height)

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        p.vx *= 0.96
        p.vy = p.vy * 0.96 + 0.015
        p.rot += p.vRot
        p.life -= p.decay

        if (p.life <= 0) {
          particles.splice(i, 1)
          continue
        }

        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)
        ctx.globalAlpha = Math.max(0, p.life)
        ctx.shadowColor = 'rgba(108, 60, 255, 0.75)'
        ctx.shadowBlur = 10
        ctx.fillStyle = '#ffffff'

        if (p.shard) {
          drawLightShard(p)
        } else {
          drawFourPointStar(p)
        }
        ctx.restore()
      }

      if (particles.length > 0) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        rafId = 0
      }
    }

    const ensureLoop = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    const onPointerMove = (e) => {
      const dx = e.clientX - lastX
      const dy = e.clientY - lastY
      const dist = Math.hypot(dx, dy)
      if (dist < 4) return
      lastX = e.clientX
      lastY = e.clientY
      spawn(e.clientX, e.clientY, dist > 26 ? 3 : 2, false)
      ensureLoop()
    }

    const onPointerDown = (e) => {
      spawn(e.clientX, e.clientY, 12, true)
      ensureLoop()
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('resize', resize, { passive: true })

    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('resize', resize)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return <canvas ref={canvasRef} className="cursor-sparkles" aria-hidden="true" />
}
