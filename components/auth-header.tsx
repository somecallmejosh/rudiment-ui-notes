import { RudiHeading, RudiText } from 'rudiment-ui'
import { Logo } from './logo'

export function AuthHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-10 flex flex-col items-center gap-2 text-center">
      <Logo className="mb-4" />
      <RudiHeading level={1} noMargin className="text-preset-1 text-ink">
        {title}
      </RudiHeading>
      <RudiText noMargin className="text-preset-5 text-ink-3">
        {subtitle}
      </RudiText>
    </div>
  )
}
