import { useEffect, useRef } from 'react'

// Fire a shower from anywhere: shower(x, y, count)  (x/y in viewport px; omit for a rain from the top)
export const shower = (x, y, count = 40) =>
  window.dispatchEvent(new CustomEvent('akshata', { detail: { x, y, count } }))

const RICE = ['#fff8e1', '#ffe9a8', '#fff3cd', '#ffd54a', '#f4b400'] // turmeric-dyed rice
const PETAL = ['#f7931e', '#ffb300', '#e65100', '#c2185b', '#ff7043']

export default function Akshata() {
  const ref = useRef(null)

  useEffect(() => {
    const cv = ref.current
    const ctx = cv.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let parts = []
    let raf = 0
    let dpr = 1

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      cv.width = innerWidth * dpr
      cv.height = innerHeight * dpr
    }
    resize()
    addEventListener('resize', resize)

    const make = (x, y, burst) => {
      const petal = Math.random() < 0.35
      const a = burst ? Math.random() * Math.PI * 2 : Math.PI / 2
      const sp = burst ? 2 + Math.random() * 6 : 0.5 + Math.random()
      return {
        x, y,
        vx: Math.cos(a) * sp + (burst ? 0 : (Math.random() - 0.5) * 0.6),
        vy: Math.sin(a) * sp - (burst ? 3 : 0),
        r: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
        s: petal ? 5 + Math.random() * 5 : 2.2 + Math.random() * 1.5,
        petal,
        c: petal ? PETAL[(Math.random() * PETAL.length) | 0] : RICE[(Math.random() * RICE.length) | 0],
        life: 1,
        sway: Math.random() * 6.28,
      }
    }

    const onShower = (e) => {
      const { x, y, count } = e.detail
      const n = reduce ? Math.min(count, 10) : count
      for (let i = 0; i < n; i++) {
        if (x == null) parts.push(make(Math.random() * innerWidth, -20 - Math.random() * innerHeight * 0.5, false))
        else parts.push(make(x, y, true))
      }
      if (parts.length > 900) parts = parts.slice(-900)
      if (!raf) raf = requestAnimationFrame(tick)
    }

    const onClick = (e) => {
      if (e.target.closest('button, a, input, textarea, label, select, iframe, [role=button], .no-akshata')) return
      shower(e.clientX, e.clientY, 26)
    }

    const tick = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, innerWidth, innerHeight)
      parts = parts.filter((p) => p.life > 0 && p.y < innerHeight + 30)
      for (const p of parts) {
        p.sway += 0.05
        p.vx *= 0.985
        p.vy = Math.min(p.vy + (p.petal ? 0.06 : 0.12), p.petal ? 1.6 : 3.2)
        p.x += p.vx + (p.petal ? Math.sin(p.sway) * 0.8 : 0)
        p.y += p.vy
        p.r += p.vr
        if (p.y > innerHeight - 4) p.life -= 0.05
        ctx.save()
        ctx.globalAlpha = Math.max(p.life, 0)
        ctx.translate(p.x, p.y)
        ctx.rotate(p.r)
        ctx.fillStyle = p.c
        ctx.beginPath()
        if (p.petal) {
          ctx.moveTo(0, -p.s)
          ctx.quadraticCurveTo(p.s * 0.9, 0, 0, p.s)
          ctx.quadraticCurveTo(-p.s * 0.9, 0, 0, -p.s)
        } else {
          ctx.ellipse(0, 0, p.s * 1.6, p.s * 0.7, 0, 0, Math.PI * 2)
        }
        ctx.fill()
        ctx.restore()
      }
      raf = parts.length ? requestAnimationFrame(tick) : 0
      if (!raf) ctx.clearRect(0, 0, innerWidth, innerHeight)
    }

    addEventListener('akshata', onShower)
    addEventListener('click', onClick)
    return () => {
      removeEventListener('akshata', onShower)
      removeEventListener('click', onClick)
      removeEventListener('resize', resize)
      cancelAnimationFrame(raf)
    }
  }, [])

  return <canvas ref={ref} className="akshata-canvas" aria-hidden="true" />
}
