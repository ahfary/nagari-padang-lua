import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Landmark,
  Mail,
  MapPin,
  MapPinned,
  MessageSquarePlus,
  Phone,
} from 'lucide-react'
import { getPublicCmsData } from '@/lib/cms-store'

export async function Footer() {
  const { profile, apbNagari } = await getPublicCmsData()

  return (
    <footer className="relative w-full bg-gradient-to-b from-[#161110] via-[#0c0a09] to-[#070606] text-white">
      {/* Full-Width Marawa Minangkabau Tricolor Border Separating Footer Clearly */}
      <div className="marawa-rule h-2 w-full" aria-hidden="true" />

      {/* Full-Width Upper Civic Service Strip */}
      <div className="border-b border-white/10 bg-[#1c1314]/80">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-6 sm:px-5 sm:py-8">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-amber-300 sm:text-[11px]">
              Pelayanan Cepat, Terbuka &amp; Tanpa Pungutan
            </p>
            <h2 className="mt-1 font-serif text-xl font-bold text-white sm:text-3xl">
              Urus surat keterangan atau sampaikan aspirasi warga secara daring.
            </h2>
          </div>
          <div className="flex flex-wrap gap-2.5 sm:gap-3">
            <Link
              href="/layanan"
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-extrabold text-stone-950 shadow-lg shadow-amber-500/20 transition hover:-translate-y-0.5 hover:bg-amber-300 sm:px-5 sm:py-3 sm:text-sm"
            >
              Ajukan Surat <ArrowRight size={15} />
            </Link>
            <Link
              href="/layanan#aspirasi-warga"
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/50 bg-emerald-800/80 px-4 py-2.5 text-xs font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-emerald-700 sm:px-5 sm:py-3 sm:text-sm"
            >
              <MessageSquarePlus size={14} className="text-amber-300" />
              Aspirasi
            </Link>
            <Link
              href="/peta"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/5 px-4 py-2.5 text-xs font-extrabold text-white transition hover:-translate-y-0.5 hover:border-amber-300 hover:bg-white/10 sm:px-5 sm:py-3 sm:text-sm"
            >
              <MapPinned size={14} className="text-amber-300" /> WebGIS
            </Link>
          </div>
        </div>
      </div>

      {/* Full-Width Main Footer Grid */}
      <div className="mx-auto grid max-w-7xl gap-7 px-4 py-9 sm:gap-10 sm:px-5 sm:py-14 md:grid-cols-2 lg:grid-cols-12">
        {/* Column 1: Brand Identity */}
        <div className="lg:col-span-4">
          <div className="inline-flex items-center gap-3.5">
            <span className="relative grid size-12 place-items-center overflow-hidden rounded-2xl border border-amber-400/45 bg-white/5 text-amber-300">
              <Landmark size={24} />
              <span className="marawa-rule absolute inset-x-0 bottom-0 h-1" />
            </span>
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-amber-300">
                {profile.kecamatan} · {profile.kabupaten}
              </p>
              <h3 className="font-serif text-2xl font-bold text-white">
                Pemerintah {profile.namaNagari}
              </h3>
            </div>
          </div>

          <p className="mt-5 text-sm leading-7 text-stone-300">
            Website resmi informasi pemerintahan, pelayanan surat satu pintu,
            statistik kependudukan, transparansi APBNagari, dan WebGIS kelayakan
            hunian {profile.namaNagari}.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 text-xs font-bold">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-stone-100">
              <span className="inline-flex h-2.5 w-6 overflow-hidden rounded-full ring-1 ring-white/20">
                <span className="w-1/3 bg-black" />
                <span className="w-1/3 bg-amber-400" />
                <span className="w-1/3 bg-red-600" />
              </span>
              Marawa · Saiyo Sakato
            </span>
            <span className="rounded-full border border-amber-400/35 bg-amber-400/10 px-3.5 py-1.5 text-amber-300">
              Kode: 13.06.06.2001
            </span>
          </div>
        </div>

        {/* Column 2: Navigasi */}
        <div className="lg:col-span-2">
          <h4 className="mb-3 text-xs font-extrabold uppercase tracking-[0.18em] text-amber-300 sm:mb-4">
            Navigasi Portal
          </h4>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs font-semibold text-stone-200 sm:text-sm lg:grid-cols-1 lg:gap-3">
            {[
              ['Beranda', '/'],
              ['Profil Nagari', '/profil'],
              ['Infografis & SDGs', '/data'],
              ['WebGIS Rumah', '/peta'],
              ['Layanan & Aspirasi', '/layanan'],
              ['Berita & APBNagari', '/berita'],
            ].map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="group inline-flex w-fit items-center gap-1.5 transition hover:translate-x-0.5 hover:text-amber-300"
              >
                {label}
                <ArrowUpRight
                  size={13}
                  className="opacity-45 transition group-hover:opacity-100"
                />
              </Link>
            ))}
          </div>
        </div>

        {/* Column 3: Jam Operasional Kantor Nagari */}
        <div className="lg:col-span-3">
          <h4 className="mb-4 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-amber-300">
            <Clock size={14} /> Jam Pelayanan Kantor
          </h4>
          <div className="space-y-2.5 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-xs">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <span className="font-semibold text-stone-300">Senin – Kamis</span>
              <b className="text-white">08.00 – 16.00 WIB</b>
            </div>
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <span className="font-semibold text-stone-300">Jumat</span>
              <b className="text-white">08.00 – 16.30 WIB</b>
            </div>
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <span className="font-semibold text-stone-300">Sabtu – Minggu</span>
              <b className="text-rose-300">Tutup</b>
            </div>
            <div className="flex items-center justify-between pt-0.5">
              <span className="font-semibold text-amber-300">Layanan Daring</span>
              <b className="text-amber-300">24 Jam Online</b>
            </div>
          </div>
        </div>

        {/* Column 4: Kontak & Lokasi */}
        <div className="lg:col-span-3">
          <h4 className="mb-4 text-xs font-extrabold uppercase tracking-[0.18em] text-amber-300">
            Hubungi Kami
          </h4>
          <div className="space-y-2.5 text-sm text-stone-200">
            <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3">
              <MapPin size={17} className="mt-0.5 shrink-0 text-amber-400" />
              <span className="text-xs leading-5">{profile.kontak.alamat}</span>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3">
              <Phone size={15} className="shrink-0 text-amber-400" />
              <span className="text-xs font-semibold">
                {profile.kontak.telepon}
              </span>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3">
              <Mail size={15} className="shrink-0 text-amber-400" />
              <span className="truncate text-xs font-semibold">
                {profile.kontak.email}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Bottom Official Bar */}
      <div className="w-full border-t border-white/10 bg-black/60">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-5 text-xs text-stone-400">
          <p>
            © {apbNagari.tahun} Pemerintah {profile.namaNagari} ·{' '}
            {profile.kecamatan}, {profile.kabupaten}, Sumatera Barat.
          </p>
          <p className="font-semibold text-stone-300">
            Luas {profile.luasWilayah} · 4 Jorong Aktif · Darurat Kab. Agam: 112
          </p>
        </div>
      </div>
    </footer>
  )
}
