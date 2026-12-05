import { RudiIcon } from 'rudiment-ui'
import { ICONS } from '@/lib/icons'

/** Feather mark + "Notes" wordmark in Pacifico, as in the Figma logo. */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-ink ${className}`}>
      <RudiIcon icon={ICONS.feather} size={28} className="text-brand" />
      <span className="font-logo text-[23px] leading-none tracking-[-0.46px]">Notes</span>
    </span>
  )
}
