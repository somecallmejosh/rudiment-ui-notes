import { RudiBox } from 'rudiment-ui'

/** The grey message box the design uses for empty lists. */
export function EmptyMessage({ children }: { children: React.ReactNode }) {
  return (
    <RudiBox padding={2} className="rounded-lg border border-line bg-subtle text-preset-5 text-ink">
      {children}
    </RudiBox>
  )
}
