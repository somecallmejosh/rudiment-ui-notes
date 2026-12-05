import type { Metadata, Viewport } from 'next'
import { Inter, Noto_Serif, Pacifico, Source_Code_Pro } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/providers'
import { BRAND } from '@/lib/brand'
import { themeBootScript } from '@/lib/theme'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const notoSerif = Noto_Serif({ subsets: ['latin'], variable: '--font-noto-serif' })
const sourceCodePro = Source_Code_Pro({ subsets: ['latin'], variable: '--font-source-code-pro' })
const pacifico = Pacifico({ subsets: ['latin'], weight: '400', variable: '--font-pacifico' })

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.siteUrl),
  title: { default: BRAND.title, template: '%s · Notes' },
  description: BRAND.description,
  applicationName: 'Notes',
  openGraph: {
    type: 'website',
    siteName: 'Rudiment UI',
    title: BRAND.title,
    description: BRAND.description,
    url: '/',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: BRAND.title,
    description: BRAND.description,
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f3f5f8' },
    { media: '(prefers-color-scheme: dark)', color: '#232530' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${notoSerif.variable} ${sourceCodePro.variable} ${pacifico.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
