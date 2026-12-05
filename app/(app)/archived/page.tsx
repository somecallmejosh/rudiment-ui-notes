import type { Metadata } from 'next'
import { NotesWorkspace } from '@/components/notes-workspace'

export const metadata: Metadata = { title: 'Archived Notes' }

export default function ArchivedPage() {
  return <NotesWorkspace view={{ kind: 'archived' }} />
}
