import type { Metadata } from 'next'
import { ThemeSettings } from '@/components/theme-settings'

export const metadata: Metadata = { title: 'Color Theme' }

export default function ColorThemePage() {
  return <ThemeSettings kind="color" />
}
