import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { about } from '@/content/about'

export const alt = `${about.name}. ${about.lede}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/** Stars on the night part: [x, y, size] in px. */
const stars = [
  [60, 70, 4], [150, 40, 3], [230, 120, 5], [90, 190, 3], [320, 60, 3], [40, 300, 4], [180, 260, 3], [410, 34, 4],
  [30, 430, 3], [120, 380, 3], [500, 70, 3], [70, 540, 4], [270, 24, 2], [20, 130, 2], [590, 30, 3], [160, 480, 2],
] as const

/** The picture shown when the site's link is shared: the night's round edge crossing the sunset, and a white card. */
export default async function Image() {
  const photo = await readFile(join(process.cwd(), 'public', about.portrait.src))
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(160deg, #B42B7C 0%, #E8476A 28%, #F9703E 54%, #FDA63A 78%, #FFD25E 100%)' }}>
        <div style={{ position: 'absolute', left: -760, top: -760, width: 1520, height: 1520, borderRadius: 760, background: '#0B1026', border: '6px solid #FFD9A0', boxShadow: '0 0 70px 16px #FF7AA8' }} />
        {stars.map(([x, y, s]) => (
          <div key={`${x}-${y}`} style={{ position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: s, background: '#FFFFFF' }} />
        ))}
        <div style={{ display: 'flex', alignItems: 'center', gap: 48, width: 960, padding: 56, borderRadius: 28, background: '#FFFFFF' }}>
          <img src={`data:image/jpeg;base64,${photo.toString('base64')}`} alt="" width={240} height={240} style={{ borderRadius: 120, objectFit: 'cover', objectPosition: 'top' }} />
          <div style={{ display: 'flex', flexDirection: 'column', width: 560 }}>
            <div style={{ fontSize: 68, color: '#0F172A' }}>{about.name}</div>
            <div style={{ marginTop: 16, fontSize: 32, lineHeight: 1.35, color: '#64748B' }}>{about.lede}</div>
          </div>
        </div>
      </div>
    ),
    size,
  )
}
