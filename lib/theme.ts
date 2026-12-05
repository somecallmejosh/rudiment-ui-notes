import type { ColorTheme, FontTheme, UserSettings } from './types'

export const COLOR_KEY = 'nt-color-theme'
export const FONT_KEY = 'nt-font-theme'

/** Applies the themes to <html>: light = no data-theme, dark = "dark", system = "auto". */
export function applyTheme({ colorTheme, fontTheme }: UserSettings) {
  const root = document.documentElement
  if (colorTheme === 'light') root.removeAttribute('data-theme')
  else root.setAttribute('data-theme', colorTheme === 'dark' ? 'dark' : 'auto')
  root.setAttribute('data-font', fontTheme)
  try {
    localStorage.setItem(COLOR_KEY, colorTheme)
    localStorage.setItem(FONT_KEY, fontTheme)
  } catch {}
}

export function readStoredTheme(): UserSettings {
  let colorTheme: ColorTheme = 'system'
  let fontTheme: FontTheme = 'sans'
  try {
    const c = localStorage.getItem(COLOR_KEY)
    const f = localStorage.getItem(FONT_KEY)
    if (c === 'light' || c === 'dark' || c === 'system') colorTheme = c
    if (f === 'sans' || f === 'serif' || f === 'mono') fontTheme = f
  } catch {}
  return { colorTheme, fontTheme }
}

/** Runs before first paint so the stored theme never flashes. Mirrors applyTheme. */
export const themeBootScript = `(function(){try{var c=localStorage.getItem('${COLOR_KEY}')||'system',f=localStorage.getItem('${FONT_KEY}')||'sans',r=document.documentElement;if(c==='dark')r.setAttribute('data-theme','dark');else if(c!=='light')r.setAttribute('data-theme','auto');r.setAttribute('data-font',f)}catch(e){document.documentElement.setAttribute('data-theme','auto')}})()`
