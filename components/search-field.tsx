'use client'

import { RudiIcon, RudiInput } from 'rudiment-ui'
import { ICONS } from '@/lib/icons'

type Props = { value: string; onChange: (value: string) => void; className?: string; autoFocus?: boolean }

/**
 * RudiInput with the design's leading search icon. The label stays for screen readers but is
 * visually hidden, because the design shows only the placeholder (see docs/custom-ui.md).
 */
export function SearchField({ value, onChange, className = '', autoFocus }: Props) {
  return (
    <div className={`nt-search relative ${className}`}>
      <RudiIcon icon={ICONS.search} size={20} className="nt-search__icon" />
      <RudiInput
        label="Search notes"
        type="search"
        value={value}
        onChange={onChange}
        autoFocus={autoFocus}
        placeholder="Search by title, content, or tags…"
      />
    </div>
  )
}
