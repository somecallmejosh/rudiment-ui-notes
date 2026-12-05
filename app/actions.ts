'use server'

import { requireUser } from '@/lib/auth'
import * as db from '@/lib/db'
import { parseTags } from '@/lib/notes'
import { COLOR_THEMES, FONT_THEMES, type Note, type UserSettings } from '@/lib/types'

export type ActionResult<T = undefined> = { ok: true; data: T } | { ok: false; error: string }

async function run<T>(fn: () => Promise<T>): Promise<ActionResult<T>> {
  try {
    return { ok: true, data: await fn() }
  } catch (error) {
    console.error(error)
    return { ok: false, error: error instanceof Error ? error.message : 'Something went wrong.' }
  }
}

type NoteForm = { title: string; tags: string; content: string }

function clean(form: NoteForm) {
  return {
    title: form.title.trim().slice(0, 200) || 'Untitled Note',
    tags: parseTags(form.tags),
    content: form.content.slice(0, 100_000),
  }
}

export async function saveNoteAction(id: string | null, form: NoteForm): Promise<ActionResult<Note>> {
  return run(async () => {
    const user = await requireUser()
    if (!id) return db.createNote(user.id, clean(form))
    const note = await db.updateNote(user.id, id, clean(form))
    if (!note) throw new Error('That note no longer exists.')
    return note
  })
}

export async function setArchivedAction(id: string, isArchived: boolean): Promise<ActionResult> {
  return run(async () => {
    const user = await requireUser()
    if (!(await db.setArchived(user.id, id, isArchived))) throw new Error('That note no longer exists.')
    return undefined
  })
}

export async function deleteNoteAction(id: string): Promise<ActionResult> {
  return run(async () => {
    const user = await requireUser()
    if (!(await db.deleteNote(user.id, id))) throw new Error('That note no longer exists.')
    return undefined
  })
}

export async function saveSettingsAction(settings: UserSettings): Promise<ActionResult> {
  return run(async () => {
    const user = await requireUser()
    if (!COLOR_THEMES.includes(settings.colorTheme) || !FONT_THEMES.includes(settings.fontTheme)) {
      throw new Error('Unknown theme.')
    }
    await db.saveSettings(user.id, settings)
    return undefined
  })
}
