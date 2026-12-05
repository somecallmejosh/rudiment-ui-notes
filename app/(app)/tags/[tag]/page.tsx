'use client'

import { useParams } from 'next/navigation'
import { NotesWorkspace } from '@/components/notes-workspace'

export default function TagPage() {
  const { tag } = useParams<{ tag: string }>()
  return <NotesWorkspace view={{ kind: 'tag', tag: decodeURIComponent(tag) }} />
}
