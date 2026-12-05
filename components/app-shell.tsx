'use client'

import Link from 'next/link'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { RudiDivider, RudiIcon, RudiNavItem, RudiSkipLink } from 'rudiment-ui'
import { ICONS } from '@/lib/icons'
import { pageTitle, tagHref } from '@/lib/routes'
import { Logo } from './logo'
import { useNotes } from './notes-provider'
import { SearchField } from './search-field'

const chevron = <RudiIcon icon={ICONS.chevron} size={20} />

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="flex h-dvh flex-col bg-canvas lg:grid lg:grid-cols-[272px_1fr] lg:bg-surface">
      <RudiSkipLink href="#main">Skip to content</RudiSkipLink>
      <DesktopSidebar pathname={pathname} />

      {/* Tablet / mobile logo strip */}
      <header className="flex h-[54px] shrink-0 items-center px-4 md:h-[74px] md:px-8 lg:hidden">
        <Link href="/" aria-label="Notes home">
          <Logo />
        </Link>
      </header>

      <div className="flex min-h-0 flex-1 flex-col lg:min-w-0">
        <DesktopHeader pathname={pathname} />
        <main
          id="main"
          tabIndex={-1}
          className="min-h-0 flex-1 overflow-y-auto rounded-t-xl bg-surface px-4 pt-6 pb-24 outline-none md:px-8 md:pb-28 lg:overflow-hidden lg:rounded-none lg:p-0"
        >
          {children}
        </main>
      </div>

      <BottomNav pathname={pathname} />
    </div>
  )
}

function DesktopSidebar({ pathname }: { pathname: string }) {
  const { tags } = useNotes()
  const isAll = pathname === '/'
  const isArchived = pathname === '/archived'

  return (
    <aside className="hidden min-h-0 flex-col gap-4 overflow-y-auto border-r border-line px-4 py-3 lg:flex">
      <Link href="/" className="py-3" aria-label="Notes home">
        <Logo />
      </Link>
      <nav aria-label="Notes" className="flex flex-col gap-1">
        <RudiNavItem label="All Notes" icon={ICONS.home} href="/" isActive={isAll} badge={isAll ? chevron : undefined} />
        <RudiNavItem
          label="Archived Notes"
          icon={ICONS.archive}
          href="/archived"
          isActive={isArchived}
          badge={isArchived ? chevron : undefined}
        />
      </nav>
      {tags.length > 0 && (
        <>
          <RudiDivider spacing="none" />
          <nav aria-labelledby="sidebar-tags" className="flex flex-col gap-1">
            <h2 id="sidebar-tags" className="px-2 text-preset-4 text-muted">
              Tags
            </h2>
            {tags.map((tag) => {
              const href = tagHref(tag)
              const active = pathname === href || decodeURIComponent(pathname) === `/tags/${tag}`
              return (
                <RudiNavItem
                  key={tag}
                  label={tag}
                  icon={ICONS.tag}
                  href={href}
                  isActive={active}
                  badge={active ? chevron : undefined}
                />
              )
            })}
          </nav>
        </>
      )}
    </aside>
  )
}

function DesktopHeader({ pathname }: { pathname: string }) {
  const router = useRouter()
  const params = useSearchParams()
  const query = pathname === '/search' ? params.get('q') : null
  const title = pageTitle(pathname, query)
  const [value, setValue] = useState(query ?? '')
  const [syncedQuery, setSyncedQuery] = useState(query)

  // Keep the field in step with the URL (e.g. after leaving search), adjusting state during render.
  if (query !== syncedQuery) {
    setSyncedQuery(query)
    if ((query ?? '') !== value.trim()) setValue(query ?? '')
  }

  function onChange(next: string) {
    setValue(next)
    const href = next.trim() ? `/search?q=${encodeURIComponent(next)}` : '/search'
    if (pathname === '/search') router.replace(href)
    else router.push(href)
  }

  return (
    <header className="hidden h-[81px] shrink-0 items-center justify-between gap-6 border-b border-line px-8 lg:flex">
      <h1 className="truncate text-preset-1 text-ink">
        {title.prefix && <span className="text-ink-3">{title.prefix}</span>}
        {title.text}
      </h1>
      <div className="flex items-center gap-4">
        <SearchField value={value} onChange={onChange} className="w-[300px]" />
        <Link
          href="/settings"
          aria-label="Settings"
          className="grid size-10 place-items-center rounded-lg text-ink-3 hover:bg-subtle focus-visible:outline-2 focus-visible:outline-brand"
        >
          <RudiIcon icon={ICONS.settings} size={24} />
        </Link>
      </div>
    </header>
  )
}

const NAV = [
  { label: 'Home', icon: ICONS.home, href: '/', match: (p: string) => p === '/' },
  { label: 'Search', icon: ICONS.search, href: '/search', match: (p: string) => p === '/search' },
  { label: 'Archived', icon: ICONS.archive, href: '/archived', match: (p: string) => p === '/archived' },
  { label: 'Tags', icon: ICONS.tag, href: '/tags', match: (p: string) => p.startsWith('/tags') },
  { label: 'Settings', icon: ICONS.settings, href: '/settings', match: (p: string) => p.startsWith('/settings') },
]

/** Tablet/mobile tab bar. Rudiment has no bottom navigation component (see docs/custom-ui.md). */
function BottomNav({ pathname }: { pathname: string }) {
  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface px-4 py-3 shadow-[0_-4px_6px_rgb(240_240_240/0.6)] md:px-8 lg:hidden dark:shadow-none"
    >
      <ul className="flex items-stretch justify-between md:divide-x md:divide-line">
        {NAV.map((item) => {
          const active = item.match(pathname)
          return (
            <li key={item.href} className="flex flex-1 justify-center md:px-1">
              <Link
                href={item.href}
                aria-current={active ? 'page' : undefined}
                aria-label={item.label}
                className={`flex h-8 w-full max-w-20 flex-col items-center justify-center gap-1 rounded-sm md:h-[50px] focus-visible:outline-2 focus-visible:outline-brand ${
                  active ? 'bg-brand-soft text-brand' : 'text-ink-3 hover:text-ink'
                }`}
              >
                <RudiIcon icon={item.icon} size={24} />
                <span className="hidden text-preset-6 md:block">{item.label}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
