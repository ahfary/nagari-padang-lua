import Link from 'next/link'
import { Landmark, Mail, MapPin, Phone } from 'lucide-react'
import { getPublicCmsData } from '@/lib/cms-store'

export async function Footer() {
  const { profile } = await getPublicCmsData()

  return (
    <footer className="bg-emerald-950 text-emerald-50">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <Landmark className="mb-5 text-amber-400" size={34} />
          <h2 className="font-serif text-2xl font-bold">
            Pemerintah {profile.namaNagari}
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-7 text-emerald-100/70">
            Pelayanan publik yang transparan, cepat, dan berorientasi pada
            kebutuhan masyarakat di empat jorong.
          </p>
        </div>
        <div>
          <h3 className="mb-4 font-bold text-amber-300">Tautan cepat</h3>
          <div className="grid gap-3 text-sm text-emerald-100/75">
            <Link href="/data" className="transition hover:text-amber-300">
              Data Nagari
            </Link>
            <Link href="/peta" className="transition hover:text-amber-300">
              WebGIS Rumah
            </Link>
            <Link href="/layanan" className="transition hover:text-amber-300">
              Layanan Surat
            </Link>
            <Link href="/admin" className="transition hover:text-amber-300">
              Portal Admin
            </Link>
          </div>
        </div>
        <div className="space-y-3 text-sm text-emerald-100/75">
          <h3 className="mb-4 font-bold text-amber-300">Kontak</h3>
          <p className="flex items-start gap-2">
            <MapPin size={17} className="mt-0.5 shrink-0" />{' '}
            {profile.kontak.alamat}
          </p>
          <p className="flex items-center gap-2">
            <Phone size={17} className="shrink-0" /> {profile.kontak.telepon}
          </p>
          <p className="flex items-center gap-2">
            <Mail size={17} className="shrink-0" /> {profile.kontak.email}
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-emerald-100/55">
        © 2025 Pemerintah {profile.namaNagari}. Dikelola melalui Sistem
        Informasi &amp; CMS Nagari.
      </div>
    </footer>
  )
}
