'use client'

import Link from 'next/link'
import { RudiTag } from 'rudiment-ui'
import { formatDate } from '@/lib/notes'
import type { Note } from '@/lib/types'

type Props = {
  notes: Note[]
  selectedId: string | null
  isCreating: boolean
  hrefFor: (id: string) => string
}

/** The note column: title, tag chips and date per note, with a divider between items. */
export function NoteList({ notes, selectedId, isCreating, hrefFor }: Props) {
  return (
    <ul className="flex flex-col">
      {isCreating && (
        <li className="mb-1 rounded-md bg-subtle p-2">
          <p className="text-preset-3 text-ink">Untitled Note</p>
        </li>
      )}
      {notes.map((note, index) => {
        const selected = note.id === selectedId && !isCreating
        return (
          <li key={note.id}>
            {index > 0 && !selected && notes[index - 1]?.id !== selectedId && <hr className="mx-2 border-line" />}
            <Link
              href={hrefFor(note.id)}
              aria-current={selected ? 'true' : undefined}
              className={`flex flex-col gap-3 rounded-md p-2 outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                selected ? 'bg-subtle' : 'hover:bg-hover'
              }`}
            >
              <span className="text-preset-3 break-words text-ink">{note.title || 'Untitled Note'}</span>
              {note.tags.length > 0 && (
                <span className="flex flex-wrap gap-1">
                  {note.tags.map((tag) => (
                    <RudiTag key={tag} className="text-preset-6">
                      {tag}
                    </RudiTag>
                  ))}
                </span>
              )}
              <span className="text-preset-6 text-ink-2">{formatDate(note.updatedAt)}</span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
