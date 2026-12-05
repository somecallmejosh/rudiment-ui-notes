/** Builds `pathname?…` from the current params with some keys replaced (null removes the key). */
export function hrefWith(pathname: string, params: URLSearchParams, changes: Record<string, string | null>): string {
  const next = new URLSearchParams(params)
  for (const [key, value] of Object.entries(changes)) {
    if (value === null) next.delete(key)
    else next.set(key, value)
  }
  const query = next.toString()
  return query ? `${pathname}?${query}` : pathname
}

export const tagHref = (tag: string) => `/tags/${encodeURIComponent(tag)}`

export type PageTitle = { prefix?: string; text: string }

export function pageTitle(pathname: string, query: string | null): PageTitle {
  if (pathname === '/archived') return { text: 'Archived Notes' }
  if (pathname === '/tags') return { text: 'Tags' }
  if (pathname.startsWith('/tags/')) {
    return { prefix: 'Notes Tagged: ', text: decodeURIComponent(pathname.slice('/tags/'.length)) }
  }
  if (pathname === '/search') return query ? { prefix: 'Showing results for: ', text: query } : { text: 'Search' }
  if (pathname.startsWith('/settings')) return { text: 'Settings' }
  return { text: 'All Notes' }
}
