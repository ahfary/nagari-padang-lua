import type { Metadata } from 'next'
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import { SiteHeader } from '@/components/site/SiteHeader'
import { Footer } from '@/components/site/Footer'

const jakarta = Plus_Jakarta_Sans({
  variable: '--font-jakarta',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
})

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  weight: ['600', '700', '800'],
})

export const metadata: Metadata = {
  title: 'Sistem Informasi Nagari Padang Lua',
  description:
    'Portal resmi informasi, layanan administrasi, statistik, dan WebGIS Nagari Padang Lua, Kecamatan Banuhampu, Kabupaten Agam.',
  icons: {
    icon: '/favicon.svg',
  },
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="id" className={`${jakarta.variable} ${playfair.variable}`}>
      <body className="min-h-screen bg-[#f6f3ec] font-sans text-stone-950 antialiased">
        <div id="root" tabIndex={-1} className="flex min-h-screen flex-col">
          <SiteHeader />
          <div className="flex-1">{children}</div>
          <Footer />
        </div>
      </body>
    </html>
  )
}
