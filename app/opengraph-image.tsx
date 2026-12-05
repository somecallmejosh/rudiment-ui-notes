import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { BRAND, RudimentMark } from '@/lib/brand'

export const alt = 'Notes, built from the rudiments. A note-taking app made with Rudiment UI.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const grid =
  'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)'

function NoteCard({ title, tags, active = false }: { title: string; tags: string[]; active?: boolean }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        padding: '14px 16px',
        borderRadius: 10,
        background: active ? '#262626' : 'transparent',
      }}
    >
      <div style={{ fontSize: 20, fontWeight: 700, color: BRAND.paper }}>{title}</div>
      <div style={{ display: 'flex', gap: 6 }}>
        {tags.map((tag) => (
          <div key={tag} style={{ fontSize: 13, color: '#d4d4d4', background: '#333', borderRadius: 4, padding: '2px 7px' }}>
            {tag}
          </div>
        ))}
      </div>
    </div>
  )
}

const font = (pkg: string, file: string) => readFile(join(process.cwd(), 'node_modules/@fontsource', pkg, 'files', file))

export default async function OpengraphImage() {
  const [inter400, inter700, inter800, mono] = await Promise.all([
    font('inter', 'inter-latin-400-normal.woff'),
    font('inter', 'inter-latin-700-normal.woff'),
    font('inter', 'inter-latin-800-normal.woff'),
    font('ibm-plex-mono', 'ibm-plex-mono-latin-400-normal.woff'),
  ])
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: BRAND.night,
          backgroundImage: grid,
          backgroundSize: '40px 40px',
          padding: 72,
          color: BRAND.paper,
          fontFamily: 'Inter',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 600 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <RudimentMark size={44} inverted />
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span style={{ fontSize: 28, fontWeight: 700 }}>rudiment</span>
              <span style={{ fontSize: 20, color: '#a3a3a3', fontFamily: 'Plex Mono' }}>/ui</span>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div style={{ display: 'flex', flexDirection: 'column', fontSize: 76, fontWeight: 800, lineHeight: 1.02, letterSpacing: -3 }}>
              <span>Notes, built from</span>
              <span>
                the rudiments<span style={{ color: BRAND.point }}>.</span>
              </span>
            </div>
            <div style={{ fontSize: 26, color: '#d4d4d4', lineHeight: 1.35 }}>
              A note-taking app made with Rudiment UI, Next.js and Netlify.
            </div>
          </div>
          <div style={{ display: 'flex', gap: 28, fontSize: 16, letterSpacing: 2, color: '#a3a3a3', fontFamily: 'Plex Mono' }}>
            {['TAGS', 'ARCHIVE', 'SEARCH', 'LIGHT + DARK'].map((label) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 6, height: 6, borderRadius: 3, background: BRAND.point }} />
                {label}
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', flex: 1, alignItems: 'center', justifyContent: 'flex-end' }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
              width: 400,
              padding: 20,
              borderRadius: 28,
              background: '#181818',
              border: '1px solid #2a2a2a',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 16px 16px' }}>
              <span style={{ fontSize: 24, fontWeight: 700 }}>All Notes</span>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 36,
                  height: 36,
                  borderRadius: 18,
                  background: BRAND.point,
                  fontSize: 26,
                  color: 'white',
                }}
              >
                +
              </div>
            </div>
            <NoteCard title="React Performance" tags={['Dev', 'React']} active />
            <NoteCard title="Japan Travel Planning" tags={['Travel', 'Personal']} />
            <NoteCard title="Favorite Pasta Recipes" tags={['Cooking', 'Recipes']} />
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Inter', data: inter400, weight: 400, style: 'normal' },
        { name: 'Inter', data: inter700, weight: 700, style: 'normal' },
        { name: 'Inter', data: inter800, weight: 800, style: 'normal' },
        { name: 'Plex Mono', data: mono, weight: 400, style: 'normal' },
      ],
    },
  )
}
