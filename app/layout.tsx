import type { Metadata } from 'next'
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import { SiteHeader } from '@/components/site/SiteHeader'
import { Footer } from '@/components/site/Footer'
import { CitizenUtilities } from '@/components/site/CitizenUtilities'
import type { SearchCatalogItem } from '@/components/site/GlobalSearchButton'
import { getPublicCmsData } from '@/lib/cms-store'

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

export default async function RootLayout({ children }: LayoutProps<'/'>) {
  const { profile, jorong, berita, apbNagari } = await getPublicCmsData()

  const searchItems: SearchCatalogItem[] = [
    {
      id: 'page-layanan',
      title: 'Layanan Surat Online & Lacak Tiket',
      category: 'Layanan',
      description: 'Surat Domisili, SKTM, Surat Keterangan Usaha, Pengantar KTP/KK',
      href: '/layanan',
    },
    {
      id: 'page-aspirasi',
      title: 'Aspirasi & Pengaduan Warga',
      category: 'Layanan',
      description: 'Sampaikan laporan infrastruktur, saran, atau aspirasi pembangunan nagari',
      href: '/layanan#aspirasi-warga',
    },
    {
      id: 'page-peta',
      title: 'WebGIS & Peta Batas Administrasi 2024',
      category: 'WebGIS',
      description: 'Peta interaktif 4 jorong, titik kelayakan rumah RLH/RTLH & unduh PDF',
      href: '/peta',
    },
    {
      id: 'page-data',
      title: 'Infografis Kependudukan, Bansos & SDGs',
      category: 'Data',
      description: 'Grafik interaktif per jorong, PKH, RLH/RTLH, dan capaian SDGs Nagari',
      href: '/data',
    },
    {
      id: 'page-profil',
      title: `Profil, Sejarah & Visi-Misi ${profile.namaNagari}`,
      category: 'Profil',
      description: `Wali Nagari ${profile.waliNagari}, Sekretaris Nagari, Bamus & 4 Jorong`,
      href: '/profil',
    },
    {
      id: 'page-apbn',
      title: `Transparansi APBNagari ${apbNagari.tahun} (${apbNagari.totalBelanjaLabel})`,
      category: 'Anggaran',
      description: apbNagari.deskripsi,
      href: '/berita',
    },
    ...jorong.map((j) => ({
      id: `jorong-${j.id}`,
      title: `Jorong ${j.nama} — Kepala Jorong ${j.kepalaJorong}`,
      category: 'Wilayah',
      description: `${(j.lakiLaki + j.perempuan).toLocaleString('id-ID')} jiwa · ${j.rlh} RLH · ${j.pkh} PKH`,
      href: '/profil',
    })),
    ...berita.map((b) => ({
      id: `berita-${b.id}`,
      title: b.judul,
      category: b.kategori,
      description: b.ringkasan,
      href: '/berita',
    })),
  ]

  return (
    <html lang="id" className={`${jakarta.variable} ${playfair.variable}`}>
      <body className="min-h-screen bg-[#f6f3ec] font-sans text-stone-950 antialiased">
        <div id="root" tabIndex={-1} className="flex min-h-screen flex-col">
          <SiteHeader searchItems={searchItems} />
          <div className="flex-1">{children}</div>
          <Footer />
          <CitizenUtilities
            officePhone={profile.kontak.telepon}
            officeAddress={profile.kontak.alamat}
          />
        </div>
      </body>
    </html>
  )
}
