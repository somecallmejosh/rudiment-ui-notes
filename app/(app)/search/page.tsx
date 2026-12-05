import type { Metadata } from 'next'
import { NotesWorkspace } from '@/components/notes-workspace'

export const metadata: Metadata = { title: 'Search' }

export default function SearchPage() {
  return <NotesWorkspace view={{ kind: 'search' }} />
}
