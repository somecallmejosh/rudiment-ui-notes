'use client'

import Link from 'next/link'
import { useState } from 'react'
import { RudiButton, RudiDivider, RudiIcon, RudiIconButton } from 'rudiment-ui'
import { ICONS } from '@/lib/icons'
import { formatDate } from '@/lib/notes'
import type { Note } from '@/lib/types'
import { ConfirmDialog } from './confirm-dialog'
import { useNotes } from './notes-provider'

type Props = {
  /** null while creating a new note */
  note: Note | null
  backHref: string
  backLabel?: string
  /** Called with the saved note's id (new notes need to be selected after creation). */
  onSaved: (id: string) => void
  /** Called after archive/restore/delete, and on Cancel while creating. */
  onLeave: () => void
}

type Pending = null | 'archive' | 'delete'

/**
 * Title, tags and body are inline-editable fields styled like the design's read view.
 * Rudiment's RudiInput/RudiTextarea always render a visible label and a bordered field,
 * so the editor uses native controls with aria-labels (see docs/custom-ui.md).
 */
export function NoteEditor({ note, backHref, backLabel = 'Go Back', onSaved, onLeave }: Props) {
  const { saveNote, archiveNote, restoreNote, deleteNote } = useNotes()
  const initial = { title: note?.title ?? '', tags: note?.tags.join(', ') ?? '', content: note?.content ?? '' }
  const [form, setForm] = useState(initial)
  const [saving, setSaving] = useState(false)
  const [confirm, setConfirm] = useState<Pending>(null)
  const [busy, setBusy] = useState(false)
  const dirty = form.title !== initial.title || form.tags !== initial.tags || form.content !== initial.content

  async function save() {
    setSaving(true)
    const saved = await saveNote(note?.id ?? null, form)
    setSaving(false)
    if (saved) onSaved(saved.id)
  }

  function cancel() {
    if (!note) return onLeave()
    setForm(initial)
  }

  async function runConfirmed() {
    if (!note || !confirm) return
    setBusy(true)
    const ok = confirm === 'delete' ? await deleteNote(note.id) : await archiveNote(note.id)
    setBusy(false)
    setConfirm(null)
    if (ok) onLeave()
  }

  async function restore() {
    if (note && (await restoreNote(note.id))) onLeave()
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 's') {
      event.preventDefault()
      if (!saving) void save()
    }
  }

  return (
    <>
      <section
        aria-label={note ? `Edit ${note.title || 'note'}` : 'New note'}
        onKeyDown={onKeyDown}
        className="flex min-h-full flex-col gap-3 lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:px-6 lg:py-5"
      >
        {/* Tablet / mobile control bar */}
        <div className="flex items-center justify-between gap-2 lg:hidden">
          <Link href={backHref} className="flex items-center gap-1 text-preset-5 text-ink-3 hover:text-ink">
            <RudiIcon icon={ICONS.back} size={18} />
            {backLabel}
          </Link>
          <div className="flex items-center gap-1 md:gap-4">
            {note && (
              <>
                <RudiIconButton variant="ghost" aria-label="Delete note" onPress={() => setConfirm('delete')}>
                  <RudiIcon icon={ICONS.delete} />
                </RudiIconButton>
                {note.isArchived ? (
                  <RudiIconButton variant="ghost" aria-label="Restore note" onPress={restore}>
                    <RudiIcon icon={ICONS.restore} />
                  </RudiIconButton>
                ) : (
                  <RudiIconButton variant="ghost" aria-label="Archive note" onPress={() => setConfirm('archive')}>
                    <RudiIcon icon={ICONS.archive} />
                  </RudiIconButton>
                )}
              </>
            )}
            <RudiButton variant="ghost" size="sm" onPress={cancel} isDisabled={!!note && !dirty}>
              Cancel
            </RudiButton>
            <RudiButton variant="ghost" size="sm" className="text-brand" isLoading={saving} onPress={save}>
              Save Note
            </RudiButton>
          </div>
        </div>
        <RudiDivider spacing="none" className="lg:hidden" />

        <input
          aria-label="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="Enter a title…"
          maxLength={200}
          autoFocus={!note}
          className="nt-field w-full text-preset-1 text-ink"
        />

        <dl className="grid grid-cols-[minmax(0,7.25rem)_1fr] items-center gap-x-2 gap-y-1 text-preset-5">
          <dt className="flex items-center gap-1.5 py-1 text-ink-2">
            <RudiIcon icon={ICONS.tag} size={16} />
            <label htmlFor="note-tags">Tags</label>
          </dt>
          <dd className="m-0">
            <input
              id="note-tags"
              value={form.tags}
              onChange={(e) => setForm({ ...form, tags: e.target.value })}
              placeholder="Add tags separated by commas (e.g. Work, Planning)"
              className="nt-field w-full text-ink"
            />
          </dd>
          {note?.isArchived && (
            <>
              <dt className="flex items-center gap-1.5 py-1 text-ink-2">
                <RudiIcon icon={ICONS.status} size={16} />
                Status
              </dt>
              <dd className="m-0 px-1 text-ink">Archived</dd>
            </>
          )}
          <dt className="flex items-center gap-1.5 py-1 text-ink-2">
            <RudiIcon icon={ICONS.clock} size={16} />
            Last edited
          </dt>
          <dd className={`m-0 px-1 ${note ? 'text-ink' : 'text-muted'}`}>
            {note ? formatDate(note.updatedAt) : 'Not yet saved'}
          </dd>
        </dl>

        <RudiDivider spacing="none" />

        <textarea
          aria-label="Note content"
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          placeholder="Start typing your note here…"
          className="nt-field min-h-64 w-full flex-1 resize-none text-preset-5 text-ink-2"
        />

        <div className="hidden flex-col gap-4 lg:flex">
          <RudiDivider spacing="none" />
          <div className="flex gap-4">
            <RudiButton isLoading={saving} onPress={save}>
              Save Note
            </RudiButton>
            <RudiButton variant="ghost" className="nt-btn-muted" onPress={cancel} isDisabled={!!note && !dirty}>
              Cancel
            </RudiButton>
          </div>
        </div>
      </section>

      {/* Desktop action column */}
      {note && (
        <aside aria-label="Note actions" className="hidden w-[258px] shrink-0 flex-col gap-3 border-l border-line px-4 py-5 lg:flex">
          {note.isArchived ? (
            <RudiButton variant="secondary" iconBefore={ICONS.restore} className="nt-btn-start w-full" onPress={restore}>
              Restore Note
            </RudiButton>
          ) : (
            <RudiButton
              variant="secondary"
              iconBefore={ICONS.archive}
              className="nt-btn-start w-full"
              onPress={() => setConfirm('archive')}
            >
              Archive Note
            </RudiButton>
          )}
          <RudiButton
            variant="secondary"
            iconBefore={ICONS.delete}
            className="nt-btn-start w-full"
            onPress={() => setConfirm('delete')}
          >
            Delete Note
          </RudiButton>
        </aside>
      )}

      <ConfirmDialog
        isOpen={confirm === 'delete'}
        onClose={() => setConfirm(null)}
        onConfirm={runConfirmed}
        isPending={busy}
        title="Delete Note"
        body="Are you sure you want to permanently delete this note? This action cannot be undone."
        icon={ICONS.delete}
        confirmLabel="Delete Note"
        destructive
      />
      <ConfirmDialog
        isOpen={confirm === 'archive'}
        onClose={() => setConfirm(null)}
        onConfirm={runConfirmed}
        isPending={busy}
        title="Archive Note"
        body="Are you sure you want to archive this note? You can find it in the Archived Notes section and restore it anytime."
        icon={ICONS.archive}
        confirmLabel="Archive Note"
      />
    </>
  )
}
