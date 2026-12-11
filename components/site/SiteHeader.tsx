'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Landmark, MapPinned } from 'lucide-react'

const links = [
  ['Beranda', '/'],
  ['Profil Nagari', '/profil'],
  ['Infografis', '/data'],
  ['Peta Nagari', '/peta'],
  ['Layanan', '/layanan'],
  ['Berita & Transparansi', '/berita'],
] as const

export function SiteHeader() {
  const pathname = usePathname()

  return (
    <>
      <div className="marawa-rule h-1.5" aria-hidden="true" />
      <div className="bg-emerald-950 px-4 py-2 text-center text-xs text-white/80">
        Portal Resmi Nagari Padang Lua · Kecamatan Banuhampu · Kabupaten Agam
      </div>
      <header className="sticky top-0 z-[1000] border-b border-emerald-900/10 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4">
          <Link href="/" className="flex items-center gap-3">
            <span className="relative grid size-11 place-items-center overflow-hidden rounded-xl bg-emerald-950 text-white shadow-lg shadow-black/15 after:absolute after:bottom-0 after:left-0 after:h-1 after:w-full after:bg-amber-400">
              <Landmark size={22} />
            </span>
            <span>
              <b className="block font-serif text-lg leading-none text-emerald-950">
                Nagari Padang Lua
              </b>
              <small className="mt-1 block text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-800">
                Marawa · Saiyo Sakato
              </small>
            </span>
          </Link>
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-6 text-sm font-semibold text-slate-600 xl:flex"
          >
            {links.map(([label, href]) => {
              const active = pathname === href
              return (
                <Link
                  key={href}
                  href={href}
                  className={`transition hover:text-emerald-700 ${
                    active ? 'text-emerald-800' : ''
                  }`}
                >
                  {label}
                </Link>
              )
            })}
          </nav>
          <div className="flex items-center gap-2">
            <Link
              href="/peta"
              className="hidden items-center gap-2 rounded-xl border border-emerald-700 px-4 py-2.5 text-sm font-bold text-emerald-800 transition hover:bg-emerald-50 sm:flex"
            >
              <MapPinned size={16} /> Peta
            </Link>
            <Link
              href="/admin"
              className="rounded-xl bg-emerald-800 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-emerald-900/15 transition hover:bg-emerald-900"
            >
              Admin
            </Link>
          </div>
        </div>
        <nav
          aria-label="Navigasi mobile"
          className="flex gap-5 overflow-x-auto border-t border-slate-100 px-5 py-3 text-xs font-bold text-slate-600 xl:hidden"
        >
          {links.map(([label, href]) => {
            const active = pathname === href
            return (
              <Link
                key={href}
                href={href}
                className={`whitespace-nowrap transition hover:text-emerald-700 ${
                  active ? 'text-emerald-800' : ''
                }`}
              >
                {label}
              </Link>
            )
          })}
        </nav>
      </header>
    </>
  )
}
