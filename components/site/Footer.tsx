import Link from 'next/link'
import { ArrowUpRight, Landmark, Mail, MapPin, Phone } from 'lucide-react'
import { getPublicCmsData } from '@/lib/cms-store'

export async function Footer() {
  const { profile, apbNagari } = await getPublicCmsData()

  return (
    <footer className="relative bg-emerald-950 text-white">
      <div className="marawa-rule h-1.5" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="inline-flex items-center gap-3">
            <span className="grid size-12 place-items-center rounded-2xl border border-amber-400/35 bg-white/5 text-amber-300">
              <Landmark size={26} />
            </span>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-amber-300">
                {profile.kecamatan} · {profile.kabupaten}
              </p>
              <h2 className="font-serif text-2xl font-bold text-white">
                Pemerintah {profile.namaNagari}
              </h2>
            </div>
          </div>
          <p className="mt-5 max-w-lg text-sm leading-7 text-stone-200">
            Menghadirkan pelayanan publik yang cepat, akuntabel, dan terbuka
            berbasis satu data untuk seluruh warga di empat jorong Nagari Padang
            Lua.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 text-xs font-bold">
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-stone-100">
              Kode Wilayah: 13.06.06.2001
            </span>
            <span className="rounded-full border border-amber-400/35 bg-amber-400/10 px-3 py-1 text-amber-300">
              Luas: {profile.luasWilayah}
            </span>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-extrabold uppercase tracking-[0.18em] text-amber-300">
            Navigasi Portal
          </h3>
          <div className="grid gap-3 text-sm font-semibold text-stone-100">
            {[
              ['Profil Nagari', '/profil'],
              ['Infografis & SDGs', '/data'],
              ['WebGIS Rumah', '/peta'],
              ['Layanan Surat', '/layanan'],
              ['Berita & APBNagari', '/berita'],
              ['Portal Admin CMS', '/admin'],
            ].map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="group inline-flex items-center gap-1.5 transition hover:text-amber-300"
              >
                {label}
                <ArrowUpRight
                  size={14}
                  className="opacity-50 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                />
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-3.5 text-sm text-stone-100">
          <h3 className="mb-4 text-xs font-extrabold uppercase tracking-[0.18em] text-amber-300">
            Kontak Kantor Nagari
          </h3>
          <p className="flex items-start gap-2.5">
            <MapPin size={17} className="mt-0.5 shrink-0 text-amber-400" />
            <span>{profile.kontak.alamat}</span>
          </p>
          <p className="flex items-center gap-2.5">
            <Phone size={17} className="shrink-0 text-amber-400" />
            <span>{profile.kontak.telepon}</span>
          </p>
          <p className="flex items-center gap-2.5">
            <Mail size={17} className="shrink-0 text-amber-400" />
            <span>{profile.kontak.email}</span>
          </p>
        </div>
      </div>

      <div className="border-t border-white/15 bg-black/40 px-5 py-5 text-center text-xs text-stone-300">
        © {apbNagari.tahun} Pemerintah {profile.namaNagari} · Sistem
        Informasi, WebGIS &amp; CMS Nagari.
      </div>
    </footer>
  )
}
