import { ThemeSettings } from '@/components/theme-settings'

/** Desktop shows the Color Theme panel here; on smaller screens the layout shows only the menu. */
export default function SettingsPage() {
  return <ThemeSettings kind="color" />
}
