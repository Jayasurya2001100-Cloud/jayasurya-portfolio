import { useEffect, useRef } from 'react'
export default function Network() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current!, x = c.getContext('2d')!, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, raf = 0
    const fit = () => { w = c.width = c.offsetWidth; h = c.height = c.offsetHeight }; fit(); addEventListener('resize', fit)
    const n = Array.from({ length: innerWidth < 700 ? 30 : 70 }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4 }))
    const draw = () => {
      x.clearRect(0, 0, w, h)
      for (const a of n) { if (!reduce) { a.x = (a.x + a.vx + w) % w; a.y = (a.y + a.vy + h) % h }
        x.fillStyle = '#00D4FF'; x.fillRect(a.x, a.y, 2, 2)
        for (const b of n) { const d = Math.hypot(a.x - b.x, a.y - b.y); if (d < 120) { x.strokeStyle = `rgba(121,101,255,${1 - d / 120})`; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke() } } }
      if (!reduce) raf = requestAnimationFrame(draw)
    }; draw()
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', fit) }
  }, [])
  return <canvas ref={ref} className="net" aria-hidden="true" />
}
