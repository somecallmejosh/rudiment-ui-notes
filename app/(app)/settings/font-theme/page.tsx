import type { Metadata } from 'next'
import { ThemeSettings } from '@/components/theme-settings'

export const metadata: Metadata = { title: 'Font Theme' }

export default function FontThemePage() {
  return <ThemeSettings kind="font" />
}
