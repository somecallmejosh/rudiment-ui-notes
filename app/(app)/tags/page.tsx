'use client'

import Link from 'next/link'
import { RudiIcon } from 'rudiment-ui'
import { EmptyMessage } from '@/components/empty-message'
import { useNotes } from '@/components/notes-provider'
import { ICONS } from '@/lib/icons'
import { tagHref } from '@/lib/routes'

export default function TagsPage() {
  const { tags } = useNotes()
  return (
    <div className="flex flex-col gap-4 lg:px-8 lg:py-6">
      <h1 className="text-preset-1 text-ink lg:hidden">Tags</h1>
      {tags.length === 0 ? (
        <EmptyMessage>No tags yet. Add tags to a note, separated by commas, and they’ll appear here.</EmptyMessage>
      ) : (
        <ul className="flex flex-col divide-y divide-line lg:max-w-md">
          {tags.map((tag) => (
            <li key={tag}>
              <Link
                href={tagHref(tag)}
                className="flex items-center gap-2 rounded-md px-1 py-2.5 text-preset-4 text-ink-2 hover:bg-hover hover:text-ink"
              >
                <RudiIcon icon={ICONS.tag} size={20} />
                {tag}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
