'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Landmark } from 'lucide-react'
import {
  GlobalSearchButton,
  type SearchCatalogItem,
} from '@/components/site/GlobalSearchButton'

const links = [
  ['Beranda', '/'],
  ['Profil Nagari', '/profil'],
  ['Infografis', '/data'],
  ['Peta Nagari', '/peta'],
  ['Layanan', '/layanan'],
  ['Berita & Transparansi', '/berita'],
] as const

export function SiteHeader({
  searchItems,
}: {
  searchItems: SearchCatalogItem[]
}) {
  const pathname = usePathname()

  return (
    <>
      <div className="marawa-rule h-1.5" aria-hidden="true" />
      <div className="bg-emerald-950 px-3 py-1.5 text-center text-[11px] font-medium tracking-wide text-stone-100 sm:px-4 sm:py-2 sm:text-xs">
        <span className="mr-1.5 inline-flex h-2 w-4 translate-y-px overflow-hidden rounded-full align-middle ring-1 ring-white/25 sm:mr-2 sm:w-5">
          <span className="w-1/3 bg-black" />
          <span className="w-1/3 bg-amber-400" />
          <span className="w-1/3 bg-red-600" />
        </span>
        <span className="font-bold text-amber-300">Portal Resmi</span> · Nagari
        Padang Lua
        <span className="hidden sm:inline">
          {' '}
          · Kecamatan Banuhampu · Kabupaten Agam, Sumatera Barat
        </span>
        <span className="sm:hidden">, Agam</span>
      </div>
      <header className="sticky top-0 z-[1100] border-b border-stone-200 bg-white/95 shadow-sm shadow-stone-950/5 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-5 sm:py-3.5">
          <Link href="/" className="group flex shrink-0 items-center gap-2.5 sm:gap-3">
            <span className="relative grid size-9 shrink-0 place-items-center overflow-hidden rounded-xl bg-emerald-950 text-amber-300 shadow-lg shadow-stone-950/20 ring-1 ring-amber-400/30 transition-transform duration-300 group-hover:scale-105 after:absolute after:bottom-0 after:left-0 after:h-1 after:w-full after:bg-emerald-800 sm:size-10">
              <Landmark size={18} />
            </span>
            <span className="whitespace-nowrap">
              <b className="block font-serif text-base font-bold leading-none text-stone-950 sm:text-xl">
                Nagari Padang Lua
              </b>
              <small className="mt-0.5 block text-[9px] font-extrabold uppercase tracking-[0.16em] text-emerald-800 sm:mt-1 sm:text-[10px]">
                Marawa · Saiyo Sakato
              </small>
            </span>
          </Link>

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-1 text-sm font-bold xl:flex"
          >
            {links.map(([label, href]) => {
              const active =
                href === '/' ? pathname === '/' : pathname.startsWith(href)
              return (
                <Link
                  key={href}
                  href={href}
                  className={`whitespace-nowrap rounded-xl px-3.5 py-2 transition-all ${
                    active
                      ? 'bg-emerald-950 text-amber-300 shadow-sm'
                      : 'text-stone-700 hover:bg-amber-50 hover:text-emerald-800'
                  }`}
                >
                  {label}
                </Link>
              )
            })}
          </nav>

          <div className="flex shrink-0 items-center">
            <GlobalSearchButton items={searchItems} />
          </div>
        </div>

        <nav
          aria-label="Navigasi mobile"
          className="flex gap-1.5 overflow-x-auto border-t border-stone-200/80 bg-[#faf7f0] px-3 py-2 text-[11px] font-bold [scrollbar-width:none] [&::-webkit-scrollbar]:hidden xl:hidden"
        >
          {links.map(([label, href]) => {
            const active =
              href === '/' ? pathname === '/' : pathname.startsWith(href)
            return (
              <Link
                key={href}
                href={href}
                className={`whitespace-nowrap rounded-lg px-3 py-1.5 transition ${
                  active
                    ? 'bg-emerald-950 text-amber-300'
                    : 'text-stone-700 hover:bg-white hover:text-emerald-800'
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
