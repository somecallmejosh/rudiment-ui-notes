'use client'

import { logout } from '@netlify/identity'
import { RudiDivider, RudiIcon, RudiNavItem, rudiToast } from 'rudiment-ui'
import { ICONS } from '@/lib/icons'
import { hardNavigate } from '@/lib/navigation'

const ITEMS = [
  { label: 'Color Theme', icon: ICONS.sun, href: '/settings/color-theme' },
  { label: 'Font Theme', icon: ICONS.type, href: '/settings/font-theme' },
  { label: 'Change Password', icon: ICONS.lock, href: '/settings/change-password' },
]

async function signOut() {
  try {
    await logout()
  } catch {
    rudiToast.error('Could not reach the sign-in service. You have been signed out on this device.')
  }
  hardNavigate('/login')
}

/** `activeHref` falls back to Color Theme on desktop, where /settings shows that panel. */
export function SettingsMenu({ activeHref }: { activeHref: string | null }) {
  return (
    <nav aria-label="Settings" className="flex flex-col gap-2">
      {ITEMS.map((item) => {
        const active = item.href === activeHref
        return (
          <RudiNavItem
            key={item.href}
            label={item.label}
            icon={item.icon}
            href={item.href}
            isActive={active}
            badge={active ? <RudiIcon icon={ICONS.chevron} size={20} /> : undefined}
          />
        )
      })}
      <RudiDivider spacing="none" />
      <RudiNavItem label="Logout" icon={ICONS.logout} onPress={signOut} />
    </nav>
  )
}
