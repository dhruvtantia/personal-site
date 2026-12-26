/** The pictures of the home page's night sky, each drawn once per window size (components/Sky.tsx moves them). */
import { seeded } from '@/lib/sky'

/** Star layers from far to near: how many per 100,000 square px, their size, and how far they drift with the pointer. */
export const LAYERS = [
  { seed: 11, density: 95, band: 0.6, size: [0.4, 0.85], drift: 6 },
  { seed: 23, density: 16, band: 0.25, size: [0.7, 1.3], drift: 16 },
  { seed: 37, density: 2.2, band: 0, size: [1.2, 1.9], drift: 32 },
] as const

/** Star pictures reach this far past the window on every side, more than they can drift. */
export const MARGIN = 40

const STAR_COLOURS = ['255 255 255', '255 255 255', '196 214 255', '255 226 190', '228 200 255']

/** A canvas of w x h CSS px, and its context scaled so that one unit is one CSS px. */
function picture(w: number, h: number, scale: number) {
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(w * scale))
  canvas.height = Math.max(1, Math.round(h * scale))
  const ctx = canvas.getContext('2d')
  ctx?.scale(scale, scale)
  return { canvas, ctx }
}

/** Fills the box with a linear gradient at a CSS angle (0 is up, 90 is right). */
function fillLinear(ctx: CanvasRenderingContext2D, [x, y, w, h]: readonly number[], degrees: number, stops: readonly (readonly [number, string])[]) {
  const a = (degrees * Math.PI) / 180
  const half = (Math.abs(w * Math.sin(a)) + Math.abs(h * Math.cos(a))) / 2
  const cx = x + w / 2
  const cy = y + h / 2
  const g = ctx.createLinearGradient(cx - Math.sin(a) * half, cy + Math.cos(a) * half, cx + Math.sin(a) * half, cy - Math.cos(a) * half)
  for (const [at, colour] of stops) g.addColorStop(at, colour)
  ctx.fillStyle = g
  ctx.fillRect(x, y, w, h)
}

/** Navy to violet, four soft clouds of colour, and the Milky Way's glow along the band the small stars follow. */
export function drawNight(w: number, h: number): HTMLCanvasElement {
  // Nothing in it is sharp, so half size is enough.
  const { canvas, ctx } = picture(w, h, 0.5)
  if (!ctx) return canvas
  fillLinear(ctx, [0, 0, w, h], 162, [[0, '#070b1f'], [0.45, '#0d1233'], [1, '#1a1140']])
  // Centre and radii as shares of the window, colour, strength.
  const clouds = [
    [0.12, 0.14, 0.5, 0.46, '62 66 180', 0.45],
    [0.88, 0.78, 0.34, 0.4, '190 50 130', 0.36],
    [0.84, 0.2, 0.48, 0.58, '126 58 190', 0.5],
    [0.16, 0.78, 0.42, 0.52, '22 120 150', 0.42],
  ] as const
  for (const [x, y, rx, ry, colour, alpha] of clouds) {
    ctx.save()
    ctx.translate(x * w, y * h)
    ctx.scale(rx * w, ry * h)
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1)
    g.addColorStop(0, `rgb(${colour} / ${alpha})`)
    g.addColorStop(1, `rgb(${colour} / 0)`)
    ctx.fillStyle = g
    ctx.fillRect(-1, -1, 2, 2)
    ctx.restore()
  }
  fillLinear(ctx, [-0.2 * w, -0.2 * h, 1.4 * w, 1.4 * h], 124, [
    [0.38, 'rgb(150 130 230 / 0)'],
    [0.46, 'rgb(150 130 230 / 0.16)'],
    [0.5, 'rgb(236 190 220 / 0.2)'],
    [0.54, 'rgb(120 150 235 / 0.16)'],
    [0.62, 'rgb(120 150 235 / 0)'],
  ])
  return canvas
}

/** One star layer. `band` is the share of its stars gathered along the Milky Way (lower left to upper right). */
export function drawStars(width: number, height: number, scale: number, layer: (typeof LAYERS)[number]): HTMLCanvasElement {
  const w = width + 2 * MARGIN
  const h = height + 2 * MARGIN
  const { canvas, ctx } = picture(w, h, scale)
  if (!ctx) return canvas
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
    const colour = STAR_COLOURS[Math.floor(random() * STAR_COLOURS.length)]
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
  return canvas
}

/** The glowing edge across its width: distance from the night's radius, red, green, blue, strength. */
const EDGE = [
  [-210, 110, 60, 200, 0],
  [-130, 110, 60, 200, 0.24],
  [-52, 220, 70, 160, 0.52],
  [-12, 255, 150, 120, 0.88],
  [-2, 255, 243, 214, 1],
  [2, 255, 243, 214, 1],
  [10, 255, 214, 140, 0.7],
  [64, 255, 190, 120, 0.32],
  [210, 255, 190, 120, 0],
] as const

/** Paints the edge around radius r: dusk colours on the night's side, a thin bright line, warm light over the sunset. */
export function paintEdge(ctx: CanvasRenderingContext2D, r: number, w: number, h: number) {
  const unit = Math.min(1.4, Math.max(0.55, 0.0008 * Math.max(w, h)))
  const outer = r + 210 * unit
  const inner = Math.max(0, r - 210 * unit)
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, outer)
  // Close to the corner the inner stops fall behind the centre; the one nearest to it stands in for them.
  for (const [d, red, green, blue, alpha] of EDGE) g.addColorStop(Math.max(0, r + d * unit) / outer, `rgb(${red} ${green} ${blue} / ${alpha})`)
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(0, 0, outer, 0, Math.PI / 2)
  ctx.arc(0, 0, inner, Math.PI / 2, 0, true)
  ctx.fill()
}

const clamp = (x: number) => Math.min(1, Math.max(0, x))
const mix = (a: number, b: number, t: number) => a + (b - a) * t

/** Smooth repeatable noise in [0, 1] over space. */
function noise(x: number, y: number, z: number): number {
  const [xi, yi, zi] = [Math.floor(x), Math.floor(y), Math.floor(z)]
  const ease = (t: number) => t * t * (3 - 2 * t)
  const [u, v, t] = [ease(x - xi), ease(y - yi), ease(z - zi)]
  const at = (i: number, j: number, k: number) => {
    let n = Math.imul(xi + i, 374761393) ^ Math.imul(yi + j, 668265263) ^ Math.imul(zi + k, 1440662683)
    n = Math.imul(n ^ (n >>> 13), 1274126177)
    return ((n ^ (n >>> 16)) >>> 0) / 4294967295
  }
  const row = (j: number, k: number) => mix(at(0, j, k), at(1, j, k), u)
  return mix(mix(row(0, 0), row(1, 0), v), mix(row(0, 1), row(1, 1), v), t)
}

/** Where the moon's light comes from: the sunset's side, low on the right, in front of it. */
const LIGHT = [0.6, 0.42, 0.68] as const

/** Draws a cratered violet moon that fills the canvas: lit from the lower right, its far side fading into the night. */
export function drawMoon(canvas: HTMLCanvasElement, size: number, scale: number) {
  const n = Math.round(size * scale)
  canvas.width = n
  canvas.height = n
  const ctx = canvas.getContext('2d')
  if (!ctx || n === 0) return
  const random = seeded(71)
  const craters = Array.from({ length: 46 }, (_, i) => {
    const z = 0.15 + 0.85 * random()
    const turn = random() * Math.PI * 2
    const flat = Math.sqrt(1 - z * z)
    return { x: flat * Math.cos(turn), y: flat * Math.sin(turn), z, r: i < 5 ? 0.14 + random() * 0.1 : 0.03 + random() ** 2 * 0.09 }
  })
  const image = ctx.createImageData(n, n)
  const radius = n / 2 - 1
  for (let py = 0; py < n; py++) {
    for (let px = 0; px < n; px++) {
      const x = (px + 0.5 - n / 2) / radius
      const y = (py + 0.5 - n / 2) / radius
      const d = Math.hypot(x, y)
      const cover = clamp((1 - d) * radius + 0.5)
      if (cover === 0) continue
      const z = Math.sqrt(Math.max(0, 1 - x * x - y * y))
      const seas = clamp((noise(x * 1.9 + 7, y * 1.9 + 3, z * 1.9) * 0.65 + noise(x * 4.3, y * 4.3 + 9, z * 4.3) * 0.35 - 0.4) * 4)
      const grain = noise(x * 16, y * 16, z * 16) * 0.6 + noise(x * 34, y * 34, z * 34) * 0.4 - 0.5
      let relief = 0
      for (const c of craters) {
        const [dx, dy, dz] = [x - c.x, y - c.y, z - c.z]
        const t = Math.hypot(dx, dy, dz) / c.r
        if (t >= 1.35 || t === 0) continue
        // Inside, the wall away from the light is lit; the rim's outer slope is the other way round.
        const facing = (dx * LIGHT[0] + dy * LIGHT[1]) / (t * c.r)
        relief += t < 1 ? -facing * t * t * 0.3 - 0.07 * (1 - t) : facing * (1.35 - t) * 0.5
      }
      const lit = clamp((x * LIGHT[0] + y * LIGHT[1] + z * LIGHT[2]) * 1.12 + 0.1)
      const tone = clamp(0.9 - seas * 0.36 + grain * 0.16 + relief)
      const light = lit ** 0.8 * tone
      // Shadow is deep indigo, light is pale lavender; a thin violet rim keeps the dark side readable.
      const rim = d ** 9 * (1 - lit) * 0.5
      const i = (py * n + px) * 4
      image.data[i] = mix(26, 246, light) + 90 * rim
      image.data[i + 1] = mix(22, 238, light) + 80 * rim
      image.data[i + 2] = mix(66, 255, light ** 0.85) + 150 * rim
      image.data[i + 3] = cover * 255
    }
  }
  ctx.putImageData(image, 0, 0)
}
