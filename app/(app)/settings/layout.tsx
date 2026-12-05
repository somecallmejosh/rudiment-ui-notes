'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { RudiIcon } from 'rudiment-ui'
import { SettingsMenu } from '@/components/settings-menu'
import { ICONS } from '@/lib/icons'

/**
 * Desktop: menu column + panel. Tablet/mobile: /settings shows only the menu, and each
 * sub-page shows only its panel with a "Settings" back link.
 */
export default function SettingsLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isIndex = pathname === '/settings'

  return (
    <div className="flex min-h-full flex-col lg:h-full lg:flex-row">
      <div
        className={`flex-col gap-4 lg:flex lg:w-[258px] lg:shrink-0 lg:border-r lg:border-line lg:pt-5 lg:pr-4 lg:pl-8 ${
          isIndex ? 'flex' : 'hidden'
        }`}
      >
        <h1 className="text-preset-1 text-ink lg:hidden">Settings</h1>
        <SettingsMenu activeHref={isIndex ? '/settings/color-theme' : pathname} />
      </div>
      <div className={`min-w-0 flex-1 lg:block lg:overflow-y-auto lg:p-8 ${isIndex ? 'hidden' : 'block'}`}>
        {!isIndex && (
          <Link href="/settings" className="mb-3 flex items-center gap-1 text-preset-5 text-ink-3 hover:text-ink lg:hidden">
            <RudiIcon icon={ICONS.back} size={18} />
            Settings
          </Link>
        )}
        <div className="max-w-[528px]">{children}</div>
      </div>
    </div>
  )
}
