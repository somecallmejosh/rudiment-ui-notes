'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { rudiToast } from 'rudiment-ui'
import { deleteNoteAction, saveNoteAction, setArchivedAction, type ActionResult } from '@/app/actions'
import { uniqueTags } from '@/lib/notes'
import { applyTheme, readStoredTheme } from '@/lib/theme'
import type { Note, UserSettings } from '@/lib/types'

type NotesContextValue = {
  user: { id: string; email: string }
  notes: Note[]
  tags: string[]
  settings: UserSettings
  isRefreshing: boolean
  saveNote: (id: string | null, form: { title: string; tags: string; content: string }) => Promise<Note | null>
  archiveNote: (id: string) => Promise<boolean>
  restoreNote: (id: string) => Promise<boolean>
  deleteNote: (id: string) => Promise<boolean>
}

const NotesContext = createContext<NotesContextValue | null>(null)

export function useNotes() {
  const value = useContext(NotesContext)
  if (!value) throw new Error('useNotes must be used inside NotesProvider')
  return value
}

type Props = {
  user: { id: string; email: string }
  notes: Note[]
  settings: UserSettings | null
  children: React.ReactNode
}

/** Holds the user's notes (loaded by the server layout) and wraps the mutations with toasts + refresh. */
export function NotesProvider({ user, notes, settings, children }: Props) {
  const router = useRouter()
  const [isRefreshing, startTransition] = useTransition()
  const tags = useMemo(() => uniqueTags(notes), [notes])
  const effectiveSettings = useMemo(() => settings ?? readStoredTheme(), [settings])

  // The database is the source of truth for themes; localStorage only avoids a flash on load.
  useEffect(() => {
    if (settings) applyTheme(settings)
  }, [settings])

  const finish = useCallback(
    <T,>(result: ActionResult<T>, success?: string): T | null => {
      if (!result.ok) {
        rudiToast.error(result.error)
        return null
      }
      if (success) rudiToast.success(success)
      startTransition(() => router.refresh())
      return result.data
    },
    [router],
  )

  const value = useMemo<NotesContextValue>(
    () => ({
      user,
      notes,
      tags,
      settings: effectiveSettings,
      isRefreshing,
      saveNote: async (id, form) => finish(await saveNoteAction(id, form), 'Note saved successfully!'),
      archiveNote: async (id) => finish(await setArchivedAction(id, true), 'Note archived.') !== null,
      restoreNote: async (id) => finish(await setArchivedAction(id, false), 'Note restored to active notes.') !== null,
      deleteNote: async (id) => finish(await deleteNoteAction(id), 'Note permanently deleted.') !== null,
    }),
    [user, notes, tags, effectiveSettings, isRefreshing, finish],
  )

  return <NotesContext.Provider value={value}>{children}</NotesContext.Provider>
}
