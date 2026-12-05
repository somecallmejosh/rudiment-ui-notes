import 'server-only'
import { getDatabase } from '@netlify/database'
import type { ColorTheme, FontTheme, Note, NoteInput, UserSettings } from './types'

type NoteRow = {
  id: string
  title: string
  tags: string[]
  content: string
  is_archived: boolean
  created_at: Date | string
  updated_at: Date | string
}

const iso = (value: Date | string) => new Date(value).toISOString()

function toNote(row: NoteRow): Note {
  return {
    id: row.id,
    title: row.title,
    tags: row.tags ?? [],
    content: row.content,
    isArchived: row.is_archived,
    createdAt: iso(row.created_at),
    updatedAt: iso(row.updated_at),
  }
}

const db = () => getDatabase()

export async function listNotes(userId: string): Promise<Note[]> {
  const rows = await db().sql<NoteRow>`
    SELECT id, title, tags, content, is_archived, created_at, updated_at
    FROM notes WHERE user_id = ${userId}
    ORDER BY updated_at DESC`
  return rows.map(toNote)
}

export async function createNote(userId: string, input: NoteInput): Promise<Note> {
  const [row] = await db().sql<NoteRow>`
    INSERT INTO notes (user_id, title, tags, content)
    VALUES (${userId}, ${input.title}, ${input.tags}, ${input.content})
    RETURNING id, title, tags, content, is_archived, created_at, updated_at`
  return toNote(row)
}

export async function updateNote(userId: string, id: string, input: NoteInput): Promise<Note | null> {
  const [row] = await db().sql<NoteRow>`
    UPDATE notes SET title = ${input.title}, tags = ${input.tags}, content = ${input.content}, updated_at = now()
    WHERE id = ${id} AND user_id = ${userId}
    RETURNING id, title, tags, content, is_archived, created_at, updated_at`
  return row ? toNote(row) : null
}

export async function setArchived(userId: string, id: string, isArchived: boolean): Promise<boolean> {
  const rows = await db().sql`
    UPDATE notes SET is_archived = ${isArchived}, updated_at = now()
    WHERE id = ${id} AND user_id = ${userId}
    RETURNING id`
  return rows.length > 0
}

export async function deleteNote(userId: string, id: string): Promise<boolean> {
  const rows = await db().sql`DELETE FROM notes WHERE id = ${id} AND user_id = ${userId} RETURNING id`
  return rows.length > 0
}

export async function getSettings(userId: string): Promise<UserSettings | null> {
  const [row] = await db().sql<{ color_theme: ColorTheme; font_theme: FontTheme }>`
    SELECT color_theme, font_theme FROM user_settings WHERE user_id = ${userId}`
  return row ? { colorTheme: row.color_theme, fontTheme: row.font_theme } : null
}

export async function saveSettings(userId: string, settings: UserSettings): Promise<void> {
  await db().sql`
    INSERT INTO user_settings (user_id, color_theme, font_theme)
    VALUES (${userId}, ${settings.colorTheme}, ${settings.fontTheme})
    ON CONFLICT (user_id) DO UPDATE
      SET color_theme = EXCLUDED.color_theme, font_theme = EXCLUDED.font_theme, updated_at = now()`
}
