import { useEffect, useRef } from 'react'

type PopParticle = {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  color: string
  alpha: number
}

const COLORS = ['#fb7185', '#60a5fa', '#34d399', '#fbbf24', '#a78bfa', '#22d3ee']

function rand(min: number, max: number) {
  return min + Math.random() * (max - min)
}

export function PartyPopper() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    let cancelled = false

    const particles: PopParticle[] = []
    const count = 120

    const resize = () => {
      const dpr = Math.max(1, Math.floor(window.devicePixelRatio || 1))
      const { innerWidth: w, innerHeight: h } = window
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const originX = window.innerWidth * 0.5
    const originY = window.innerHeight * 0.78

    for (let i = 0; i < count; i++) {
      const angle = rand(-Math.PI * 0.92, -Math.PI * 0.08)
      const speed = rand(4.2, 9.2)
      particles.push({
        x: originX + rand(-10, 10),
        y: originY + rand(-10, 10),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: rand(3, 8),
        color: COLORS[i % COLORS.length]!,
        alpha: 1,
      })
    }

    const draw = () => {
      if (cancelled) return
      const w = window.innerWidth
      const h = window.innerHeight
      ctx.clearRect(0, 0, w, h)

      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.14
        p.vx *= 0.992
        p.alpha *= 0.988

        ctx.save()
        ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha))
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }

      raf = window.requestAnimationFrame(draw)
    }

    raf = window.requestAnimationFrame(draw)

    return () => {
      cancelled = true
      window.removeEventListener('resize', resize)
      window.cancelAnimationFrame(raf)
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="animationCanvas"
      data-testid="animation-partyPopper"
    />
  )
}

