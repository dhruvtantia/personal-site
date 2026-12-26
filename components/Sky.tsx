'use client'

import { useEffect, useRef } from 'react'
import styles from '@/components/Sky.module.css'
import { moonShare, radiusFor } from '@/lib/sky'
import { drawMoon, drawNight, drawStars, LAYERS, MARGIN, paintEdge } from '@/lib/sky-art'

/**
 * The home page's backdrop. At the top of the page it is a sunset; the share of the page scrolled is the share of the
 * window the night covers, spreading from the top-left corner behind a round edge (lib/sky.ts). A moon appears at the
 * top left around 70% of the scroll. With a mouse, the stars, the moon and the sun drift a little with the pointer.
 * Nothing moves unless the reader scrolls or moves the pointer, and with reduced motion nothing moves at all.
 *
 * To keep up with the scroll, a frame only copies pictures drawn beforehand (lib/sky-art.ts) onto one canvas. Do not
 * animate clip-path or a gradient here: the browser then repaints the whole window every frame, and the edge lags.
 */
export function Sky() {
  const skyRef = useRef<HTMLDivElement>(null)
  const sunRef = useRef<HTMLDivElement>(null)
  const nightRef = useRef<HTMLCanvasElement>(null)
  const moonRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const sky = skyRef.current
    const sun = sunRef.current
    const night = nightRef.current
    const moon = moonRef.current
    const disc = moon?.querySelector('canvas')
    const ctx = night?.getContext('2d')
    if (!sky || !sun || !night || !moon || !disc || !ctx) return

    const start = () => {
      let frame = 0
      let width = 0
      let height = 0
      let scale = 0
      let backdrop: HTMLCanvasElement | undefined
      let stars: HTMLCanvasElement[] = []
      const pointer = { x: 0, y: 0 }
      const eased = { x: 0, y: 0 }

      const update = () => {
        frame = 0
        const room = document.documentElement.scrollHeight - window.innerHeight
        const share = room > 0 ? Math.min(1, Math.max(0, window.scrollY / room)) : 0
        const radius = radiusFor(share, width, height)
        eased.x += (pointer.x - eased.x) * 0.09
        eased.y += (pointer.y - eased.y) * 0.09

        ctx.setTransform(scale, 0, 0, scale, 0, 0)
        ctx.clearRect(0, 0, width, height)
        if (radius > 0 && backdrop) {
          ctx.save()
          ctx.beginPath()
          ctx.moveTo(0, 0)
          ctx.arc(0, 0, radius, 0, Math.PI / 2)
          ctx.clip()
          ctx.drawImage(backdrop, 0, 0, width, height)
          stars.forEach((picture, i) => {
            const { drift } = LAYERS[i]
            ctx.drawImage(picture, -MARGIN - eased.x * drift, -MARGIN - eased.y * drift, width + 2 * MARGIN, height + 2 * MARGIN)
          })
          ctx.restore()
          // Fades in over the first 2% of the scroll and out over the last 4%: a clean sunset, then a clean night.
          const strength = Math.min(1, share / 0.02, (1 - share) / 0.04)
          if (strength > 0) {
            ctx.globalAlpha = strength
            paintEdge(ctx, radius, width, height)
            ctx.globalAlpha = 1
          }
        }

        const shown = moonShare(share)
        moon.style.opacity = String(shown)
        moon.style.transform = `translate3d(${-eased.x * 10}px, ${-eased.y * 10 + (1 - shown) * 36}px, 0)`
        sun.style.transform = `translate3d(${eased.x * 14}px, ${eased.y * 10}px, 0)`
        if (Math.abs(pointer.x - eased.x) + Math.abs(pointer.y - eased.y) > 0.002) schedule()
      }
      const schedule = () => {
        if (!frame) frame = requestAnimationFrame(update)
      }
      const draw = () => {
        width = sky.clientWidth
        height = sky.clientHeight
        scale = Math.min(2, window.devicePixelRatio || 1)
        night.width = Math.round(width * scale)
        night.height = Math.round(height * scale)
        backdrop = drawNight(width, height)
        stars = LAYERS.map((layer) => drawStars(width, height, scale, layer))
        drawMoon(disc, disc.clientWidth, scale)
        schedule()
      }
      const resize = () => {
        const same = sky.clientWidth === width && sky.clientHeight === height && Math.min(2, window.devicePixelRatio || 1) === scale
        if (same) schedule()
        else draw()
      }
      const move = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return
        pointer.x = (e.clientX / window.innerWidth) * 2 - 1
        pointer.y = (e.clientY / window.innerHeight) * 2 - 1
        schedule()
      }

      draw()
      // Opening a project changes the page's height, and with it the share scrolled.
      const observer = new ResizeObserver(resize)
      observer.observe(document.body)
      window.addEventListener('scroll', schedule, { passive: true })
      window.addEventListener('resize', resize)
      window.addEventListener('pointermove', move, { passive: true })
      // The browser may drop canvases while the tab is hidden.
      night.addEventListener('contextrestored', draw)
      return () => {
        observer.disconnect()
        window.removeEventListener('scroll', schedule)
        window.removeEventListener('resize', resize)
        window.removeEventListener('pointermove', move)
        night.removeEventListener('contextrestored', draw)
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
      <canvas ref={nightRef} data-testid="night" className={styles.night} />
      <div ref={moonRef} data-testid="moon" className={styles.moon}>
        <canvas className={styles.disc} />
      </div>
    </div>
  )
}
