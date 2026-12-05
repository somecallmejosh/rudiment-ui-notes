import type { Note } from './types'

/** Splits "Work, planning ,  work" into ["Work", "planning"]: trimmed, no blanks, case-insensitive dedupe. */
export function parseTags(input: string): string[] {
  const seen = new Set<string>()
  const tags: string[] = []
  for (const raw of input.split(',')) {
    const tag = raw.trim().slice(0, 40)
    const key = tag.toLowerCase()
    if (!tag || seen.has(key)) continue
    seen.add(key)
    tags.push(tag)
  }
  return tags
}

/** Every distinct tag across the notes, sorted alphabetically (case-insensitive). */
export function uniqueTags(notes: Note[]): string[] {
  const byKey = new Map<string, string>()
  for (const note of notes) {
    for (const tag of note.tags) {
      const key = tag.toLowerCase()
      if (!byKey.has(key)) byKey.set(key, tag)
    }
  }
  return [...byKey.values()].sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }))
}

export function hasTag(note: Note, tag: string): boolean {
  const key = tag.toLowerCase()
  return note.tags.some((t) => t.toLowerCase() === key)
}

/** Case-insensitive substring match on title, tags and content. */
export function matchesQuery(note: Note, query: string): boolean {
  const q = query.trim().toLowerCase()
  if (!q) return false
  return (
    note.title.toLowerCase().includes(q) ||
    note.content.toLowerCase().includes(q) ||
    note.tags.some((t) => t.toLowerCase().includes(q))
  )
}

const dateFormat = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })

/** "29 Oct 2024", the format used throughout the design. */
export function formatDate(iso: string): string {
  return dateFormat.format(new Date(iso))
}
