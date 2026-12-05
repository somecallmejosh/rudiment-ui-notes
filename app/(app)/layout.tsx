import { Suspense } from 'react'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { getUser } from '@netlify/identity'
import { AppShell } from '@/components/app-shell'
import { NotesProvider } from '@/components/notes-provider'
import { SessionRecovery } from '@/components/session-recovery'
import { getSettings, listNotes } from '@/lib/db'

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-surface" aria-busy="true" />}>
      <AuthedApp>{children}</AuthedApp>
    </Suspense>
  )
}

async function AuthedApp({ children }: { children: React.ReactNode }) {
  const user = await getUser()
  if (!user) {
    if ((await cookies()).has('nf_refresh')) return <SessionRecovery />
    redirect('/login')
  }

  const [notes, settings] = await Promise.all([listNotes(user.id), getSettings(user.id)])

  return (
    <NotesProvider user={{ id: user.id, email: user.email ?? '' }} notes={notes} settings={settings}>
      <AppShell>{children}</AppShell>
    </NotesProvider>
  )
}
