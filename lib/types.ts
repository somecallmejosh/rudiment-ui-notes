export type Note = {
  id: string
  title: string
  tags: string[]
  content: string
  isArchived: boolean
  createdAt: string
  updatedAt: string
}

export type ColorTheme = 'light' | 'dark' | 'system'
export type FontTheme = 'sans' | 'serif' | 'mono'

export type UserSettings = {
  colorTheme: ColorTheme
  fontTheme: FontTheme
}

export type NoteInput = {
  title: string
  tags: string[]
  content: string
}

export const COLOR_THEMES: ColorTheme[] = ['light', 'dark', 'system']
export const FONT_THEMES: FontTheme[] = ['sans', 'serif', 'mono']
