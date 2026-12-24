'use client'

import { useEffect, useRef } from 'react'
import styles from '@/components/Sky.module.css'
import { radiusFor, seeded } from '@/lib/sky'

/** Star layers from far to near: how many per 100,000 square px, their size, and how far they drift with the pointer. */
const LAYERS = [
  { seed: 11, density: 95, band: 0.6, size: [0.4, 0.85], drift: 6 },
  { seed: 23, density: 16, band: 0.25, size: [0.7, 1.3], drift: 16 },
  { seed: 37, density: 2.2, band: 0, size: [1.2, 1.9], drift: 32 },
] as const

const COLOURS = ['255 255 255', '255 255 255', '196 214 255', '255 226 190', '228 200 255']

/** Draws one layer. `band` is the share of its stars gathered along the Milky Way (lower left to upper right). */
function drawStars(canvas: HTMLCanvasElement, layer: (typeof LAYERS)[number]) {
  const w = canvas.clientWidth
  const h = canvas.clientHeight
  const scale = Math.min(2, window.devicePixelRatio || 1)
  canvas.width = Math.round(w * scale)
  canvas.height = Math.round(h * scale)
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.scale(scale, scale)
  const random = seeded(layer.seed)
  const count = Math.round((w * h * layer.density) / 100_000)
  for (let i = 0; i < count; i++) {
    let x = random() * w
    let y = random() * h
    if (random() < layer.band) {
      const along = random()
      const off = (random() + random() + random() - 1.5) * 0.24
      x = (along * 1.1 - 0.05 + off * 0.5) * w
      y = (1.05 - along * 1.1 + off) * h
    }
    const r = layer.size[0] + random() ** 2 * (layer.size[1] - layer.size[0])
    const colour = COLOURS[Math.floor(random() * COLOURS.length)]
    const alpha = 0.45 + random() * 0.55
    if (r > 1.2) {
      const glow = ctx.createRadialGradient(x, y, r * 0.5, x, y, r * 5)
      glow.addColorStop(0, `rgb(${colour} / 0.4)`)
      glow.addColorStop(0.3, `rgb(${colour} / 0.1)`)
      glow.addColorStop(1, `rgb(${colour} / 0)`)
      ctx.fillStyle = glow
      ctx.fillRect(x - r * 5, y - r * 5, r * 10, r * 10)
    }
    ctx.fillStyle = `rgb(${colour} / ${alpha})`
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
  }
}

/**
 * The home page's backdrop. At the top of the page it is a sunset; the share of the page scrolled is the share of the
 * window the night covers, spreading from the top-left corner behind a round edge (lib/sky.ts). With a mouse, the
 * stars and the sun drift a little with the pointer. Nothing moves unless the reader scrolls or moves the pointer,
 * and with reduced motion nothing moves at all.
 */
export function Sky() {
  const skyRef = useRef<HTMLDivElement>(null)
  const sunRef = useRef<HTMLDivElement>(null)
  const nightRef = useRef<HTMLDivElement>(null)
  const edgeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const sky = skyRef.current
    const sun = sunRef.current
    const night = nightRef.current
    const edge = edgeRef.current
    if (!sky || !sun || !night || !edge) return
    const canvases = [...night.querySelectorAll('canvas')]

    const start = () => {
      let frame = 0
      let width = 0
      let height = 0
      const pointer = { x: 0, y: 0 }
      const eased = { x: 0, y: 0 }

      const update = () => {
        frame = 0
        const room = document.documentElement.scrollHeight - window.innerHeight
        const share = room > 0 ? Math.min(1, Math.max(0, window.scrollY / room)) : 0
        const radius = radiusFor(share, width, height)
        night.style.clipPath = `circle(${radius}px at 0 0)`
        edge.style.setProperty('--r', `${radius}px`)
        // Fades in over the first 2% of the scroll and out over the last 4%: a clean sunset, then a clean night.
        edge.style.opacity = String(Math.min(1, share / 0.02, (1 - share) / 0.04))

        eased.x += (pointer.x - eased.x) * 0.09
        eased.y += (pointer.y - eased.y) * 0.09
        canvases.forEach((c, i) => {
          c.style.transform = `translate3d(${-eased.x * LAYERS[i].drift}px, ${-eased.y * LAYERS[i].drift}px, 0)`
        })
        sun.style.transform = `translate3d(${eased.x * 14}px, ${eased.y * 10}px, 0)`
        if (Math.abs(pointer.x - eased.x) + Math.abs(pointer.y - eased.y) > 0.002) schedule()
      }
      const schedule = () => {
        if (!frame) frame = requestAnimationFrame(update)
      }
      const resize = () => {
        if (sky.clientWidth === width && sky.clientHeight === height) return schedule()
        width = sky.clientWidth
        height = sky.clientHeight
        canvases.forEach((c, i) => drawStars(c, LAYERS[i]))
        schedule()
      }
      const move = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return
        pointer.x = (e.clientX / window.innerWidth) * 2 - 1
        pointer.y = (e.clientY / window.innerHeight) * 2 - 1
        schedule()
      }

      resize()
      // Opening a project changes the page's height, and with it the share scrolled.
      const observer = new ResizeObserver(resize)
      observer.observe(document.body)
      window.addEventListener('scroll', schedule, { passive: true })
      window.addEventListener('resize', resize)
      window.addEventListener('pointermove', move, { passive: true })
      return () => {
        observer.disconnect()
        window.removeEventListener('scroll', schedule)
        window.removeEventListener('resize', resize)
        window.removeEventListener('pointermove', move)
        if (frame) cancelAnimationFrame(frame)
        sun.style.transform = ''
      }
    }

    // Follow the reader's motion setting, also if it changes while the page is open.
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    let stop: (() => void) | undefined
    const apply = () => {
      stop?.()
      stop = still.matches ? undefined : start()
    }
    apply()
    still.addEventListener('change', apply)
    return () => {
      still.removeEventListener('change', apply)
      stop?.()
    }
  }, [])

  return (
    <div ref={skyRef} aria-hidden="true" data-testid="sky" className={styles.sky}>
      <div className={styles.clouds} />
      <div ref={sunRef} className={styles.sun} />
      <div ref={nightRef} className={styles.night}>
        <div className={styles.haze} />
        {LAYERS.map((l) => (
          <canvas key={l.seed} className={styles.stars} />
        ))}
      </div>
      <div ref={edgeRef} className={styles.edge} />
    </div>
  )
}
