import { useEffect, useRef } from 'react'

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  rot: number
  vr: number
  color: string
  life: number
}

const COLORS = ['#60a5fa', '#34d399', '#fb7185', '#fbbf24', '#a78bfa', '#22d3ee']

function rand(min: number, max: number) {
  return min + Math.random() * (max - min)
}

export function Confetti() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    let cancelled = false

    const particles: Particle[] = []
    const count = 160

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

    for (let i = 0; i < count; i++) {
      particles.push({
        x: rand(0, window.innerWidth),
        y: rand(-window.innerHeight * 0.6, -20),
        vx: rand(-0.8, 0.8),
        vy: rand(1.8, 4.2),
        size: rand(4, 9),
        rot: rand(0, Math.PI * 2),
        vr: rand(-0.18, 0.18),
        color: COLORS[i % COLORS.length]!,
        life: rand(0.6, 1),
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
        p.vy += 0.01
        p.rot += p.vr
        p.life *= 0.995

        if (p.y > h + 40 || p.life < 0.2) {
          p.x = rand(0, w)
          p.y = rand(-h * 0.4, -10)
          p.vx = rand(-0.8, 0.8)
          p.vy = rand(1.8, 4.2)
          p.size = rand(4, 9)
          p.rot = rand(0, Math.PI * 2)
          p.vr = rand(-0.18, 0.18)
          p.life = rand(0.6, 1)
        }

        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)
        ctx.globalAlpha = Math.min(1, Math.max(0, p.life))
        ctx.fillStyle = p.color
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.7)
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
      data-testid="animation-confetti"
    />
  )
}

