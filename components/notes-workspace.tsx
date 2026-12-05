'use client'

import Link from 'next/link'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { RudiButton, RudiIcon } from 'rudiment-ui'
import { ICONS } from '@/lib/icons'
import { hasTag, matchesQuery } from '@/lib/notes'
import { hrefWith } from '@/lib/routes'
import { EmptyMessage } from './empty-message'
import { NoteEditor } from './note-editor'
import { NoteList } from './note-list'
import { useNotes } from './notes-provider'
import { SearchField } from './search-field'

export type WorkspaceView = { kind: 'all' } | { kind: 'archived' } | { kind: 'tag'; tag: string } | { kind: 'search' }

/**
 * List + editor for every notes view. Desktop shows both side by side and auto-selects the
 * first note; tablet/mobile show the list, or the editor when `?note=` is in the URL.
 */
export function NotesWorkspace({ view }: { view: WorkspaceView }) {
  const { notes } = useNotes()
  const router = useRouter()
  const pathname = usePathname()
  const params = useSearchParams()
  const query = params.get('q') ?? ''
  const noteParam = params.get('note')

  const visible = notes.filter((note) => {
    switch (view.kind) {
      case 'all':
        return !note.isArchived
      case 'archived':
        return note.isArchived
      case 'tag':
        return hasTag(note, view.tag)
      case 'search':
        return matchesQuery(note, query)
    }
  })

  const isCreating = noteParam === 'new'
  const explicitNote = noteParam && !isCreating ? visible.find((n) => n.id === noteParam) : undefined
  const isDetail = isCreating || !!explicitNote
  const selected = isCreating ? null : (explicitNote ?? visible[0] ?? null)
  const showEditor = isCreating || !!selected

  const hrefFor = (id: string) => hrefWith(pathname, params, { note: id })
  const listHref = hrefWith(pathname, params, { note: null })
  const newHref = hrefWith(pathname, params, { note: 'new' })

  return (
    <div className="flex min-h-full flex-col lg:h-full lg:min-h-0 lg:flex-row">
      <section
        aria-label="Notes"
        className={`flex-col gap-4 lg:flex lg:w-[290px] lg:shrink-0 lg:overflow-y-auto lg:border-r lg:border-line lg:pt-5 lg:pr-4 lg:pb-5 lg:pl-8 ${
          isDetail ? 'hidden' : 'flex'
        }`}
      >
        <MobileHeading view={view} />
        <RudiButton iconBefore={ICONS.plus} className="hidden w-full lg:inline-flex" onPress={() => router.push(newHref)}>
          Create New Note
        </RudiButton>
        {view.kind === 'search' && <MobileSearch query={query} />}
        <Intro view={view} query={query} />
        {visible.length === 0 && !isCreating ? (
          <Empty view={view} query={query} newHref={newHref} />
        ) : (
          <NoteList notes={visible} selectedId={selected?.id ?? null} isCreating={isCreating} hrefFor={hrefFor} />
        )}
      </section>

      {showEditor && (
        <div className={`min-h-0 flex-1 lg:flex lg:flex-row ${isDetail ? 'flex flex-col' : 'hidden'}`}>
          <NoteEditor
            key={isCreating ? 'new' : selected!.id + selected!.updatedAt}
            note={isCreating ? null : selected}
            backHref={listHref}
            onSaved={(id) => router.replace(hrefFor(id))}
            onLeave={() => router.replace(listHref)}
          />
        </div>
      )}

      {!isDetail && (
        <Link
          href={newHref}
          aria-label="Create new note"
          className="fixed right-4 bottom-[72px] z-10 grid size-12 place-items-center rounded-full bg-brand text-white shadow-lg hover:bg-brand-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand md:right-8 md:bottom-[106px] md:size-16 lg:hidden"
        >
          <RudiIcon icon={ICONS.plus} size={28} />
        </Link>
      )}
    </div>
  )
}

function MobileHeading({ view }: { view: WorkspaceView }) {
  if (view.kind === 'tag') {
    return (
      <div className="flex flex-col gap-4 lg:hidden">
        <Link href="/tags" className="flex items-center gap-1 text-preset-5 text-ink-3 hover:text-ink">
          <RudiIcon icon={ICONS.back} size={18} />
          Go Back
        </Link>
        <h1 className="text-preset-1 text-ink">
          <span className="text-ink-3">Notes Tagged: </span>
          {view.tag}
        </h1>
      </div>
    )
  }
  const title = view.kind === 'archived' ? 'Archived Notes' : view.kind === 'search' ? 'Search' : 'All Notes'
  return <h1 className="text-preset-1 text-ink lg:hidden">{title}</h1>
}

function MobileSearch({ query }: { query: string }) {
  const router = useRouter()
  return (
    <SearchField
      value={query}
      onChange={(value) => router.replace(value.trim() ? `/search?q=${encodeURIComponent(value)}` : '/search')}
      className="lg:hidden"
    />
  )
}

function Intro({ view, query }: { view: WorkspaceView; query: string }) {
  let text: React.ReactNode = null
  if (view.kind === 'archived') text = 'All your archived notes are stored here. You can restore or delete them anytime.'
  if (view.kind === 'tag') text = <>All notes with the “{view.tag}” tag are shown here.</>
  if (view.kind === 'search' && query.trim()) {
    text = (
      <span className="lg:hidden">
        All notes matching “{query}” are displayed below.
      </span>
    )
  }
  return text ? <p className="m-0 text-preset-5 text-ink-2">{text}</p> : null
}

function Empty({ view, query, newHref }: { view: WorkspaceView; query: string; newHref: string }) {
  const create = (
    <Link href={newHref} className="underline underline-offset-2">
      create a new note.
    </Link>
  )
  if (view.kind === 'archived') {
    return <EmptyMessage>No notes have been archived yet. Move notes here for safekeeping, or {create}</EmptyMessage>
  }
  if (view.kind === 'search') {
    if (!query.trim()) return null
    return <EmptyMessage>No notes match your search. Try a different keyword or {create}</EmptyMessage>
  }
  if (view.kind === 'tag') return <EmptyMessage>No notes have this tag anymore. {create}</EmptyMessage>
  return <EmptyMessage>You don’t have any notes yet. Start a new note to capture your thoughts and ideas.</EmptyMessage>
}
