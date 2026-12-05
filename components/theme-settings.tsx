'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { RudiButton, RudiIcon, RudiRadio, RudiRadioGroup, rudiToast } from 'rudiment-ui'
import { saveSettingsAction } from '@/app/actions'
import { ICONS } from '@/lib/icons'
import { applyTheme } from '@/lib/theme'
import type { ColorTheme, FontTheme } from '@/lib/types'
import { useNotes } from './notes-provider'

type Option = { value: string; title: string; description: string; glyph: React.ReactNode }

const COLOR_OPTIONS: Option[] = [
  { value: 'light', title: 'Light Mode', description: 'Pick a clean and classic light theme', glyph: <RudiIcon icon={ICONS.sun} size={24} /> },
  { value: 'dark', title: 'Dark Mode', description: 'Select a sleek and modern dark theme', glyph: <RudiIcon icon={ICONS.moon} size={24} /> },
  { value: 'system', title: 'System', description: 'Adapts to your device’s theme', glyph: <RudiIcon icon={ICONS.system} size={24} /> },
]

const FONT_OPTIONS: Option[] = [
  { value: 'sans', title: 'Sans-serif', description: 'Clean and modern, easy to read.', glyph: <span style={{ fontFamily: 'var(--nt-font-sans)' }}>Aa</span> },
  { value: 'serif', title: 'Serif', description: 'Classic and elegant for a timeless feel.', glyph: <span style={{ fontFamily: 'var(--nt-font-serif)' }}>Aa</span> },
  { value: 'mono', title: 'Monospace', description: 'Code-like, great for a technical vibe.', glyph: <span style={{ fontFamily: 'var(--nt-font-mono)' }}>Aa</span> },
]

/** Shared by Color Theme and Font Theme: radio tiles, applied only on "Apply Changes". */
export function ThemeSettings({ kind }: { kind: 'color' | 'font' }) {
  const { settings } = useNotes()
  const current = kind === 'color' ? settings.colorTheme : settings.fontTheme
  const [value, setValue] = useState<string>(current)
  const [pending, setPending] = useState(false)
  const router = useRouter()
  const [, startTransition] = useTransition()
  const options = kind === 'color' ? COLOR_OPTIONS : FONT_OPTIONS
  const title = kind === 'color' ? 'Color Theme' : 'Font Theme'

  async function apply() {
    const next =
      kind === 'color'
        ? { ...settings, colorTheme: value as ColorTheme }
        : { ...settings, fontTheme: value as FontTheme }
    setPending(true)
    const result = await saveSettingsAction(next)
    setPending(false)
    if (!result.ok) return rudiToast.error(result.error)
    applyTheme(next)
    startTransition(() => router.refresh())
    rudiToast.success('Settings updated successfully!')
  }

  return (
    <section aria-labelledby="settings-title" className="flex flex-col gap-6">
      <h2 id="settings-title" className="m-0 text-preset-3 text-ink">
        {title}
      </h2>
      <RudiRadioGroup label={`Choose your ${kind} theme:`} value={value} onChange={setValue} className="nt-tiles">
        {options.map((option) => (
          <RudiRadio key={option.value} value={option.value} className="nt-tile">
            <span className="flex items-center gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-surface text-preset-4 text-ink">
                {option.glyph}
              </span>
              <span className="flex flex-col gap-1.5">
                <span className="text-preset-4 text-ink">{option.title}</span>
                <span className="text-preset-6 text-ink-2">{option.description}</span>
              </span>
            </span>
          </RudiRadio>
        ))}
      </RudiRadioGroup>
      <div className="flex justify-end">
        <RudiButton isLoading={pending} isDisabled={value === current} onPress={apply}>
          Apply Changes
        </RudiButton>
      </div>
    </section>
  )
}
