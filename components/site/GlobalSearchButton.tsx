'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowRight, Search, X } from 'lucide-react'

export type SearchCatalogItem = {
  id: string
  title: string
  category: string
  description: string
  href: string
}

export function GlobalSearchButton({ items }: { items: SearchCatalogItem[] }) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((v) => !v)
      } else if (e.key === 'Escape') {
        setOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items.slice(0, 8)
    return items
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q),
      )
      .slice(0, 10)
  }, [items, query])

  function navigateTo(href: string) {
    setOpen(false)
    setQuery('')
    router.push(href)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Cari informasi di portal Nagari Padang Lua"
        className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border-2 border-stone-300 bg-[#faf7f0] px-4 py-2 text-xs font-extrabold text-stone-800 transition hover:border-emerald-800 hover:bg-white hover:text-stone-950"
      >
        <Search size={15} className="text-emerald-800" />
        <span>Cari</span>
      </button>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Pencarian cepat portal nagari"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[1300] flex items-start justify-center bg-black/75 px-4 pt-20 backdrop-blur-sm sm:pt-28"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-fade-slide-up w-full max-w-xl overflow-hidden rounded-3xl border border-stone-700 bg-[#0c0a09] text-white shadow-2xl"
          >
            <div className="marawa-rule h-1.5" />
            <div className="flex items-center gap-3 border-b border-white/15 px-5 py-4">
              <Search size={18} className="shrink-0 text-amber-400" />
              <input
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari layanan surat, berita, jorong, WebGIS, APBNagari…"
                className="w-full bg-transparent text-sm font-semibold text-white placeholder-stone-400 outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Tutup pencarian"
                className="rounded-lg bg-white/10 p-1.5 text-stone-300 hover:bg-white/20 hover:text-white"
              >
                <X size={15} />
              </button>
            </div>

            <div className="max-h-[58vh] overflow-y-auto p-3">
              {results.length ? (
                <div className="space-y-1.5">
                  {results.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigateTo(item.href)}
                      className="group flex w-full items-center justify-between gap-3 rounded-xl border border-transparent bg-white/[0.04] px-4 py-3 text-left transition hover:border-amber-400/60 hover:bg-white/[0.1]"
                    >
                      <div className="min-w-0">
                        <span className="inline-block rounded bg-amber-400/15 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                          {item.category}
                        </span>
                        <p className="mt-1 truncate text-sm font-bold text-white group-hover:text-amber-300">
                          {item.title}
                        </p>
                        <p className="truncate text-xs text-stone-400">
                          {item.description}
                        </p>
                      </div>
                      <ArrowRight
                        size={15}
                        className="shrink-0 text-stone-400 transition group-hover:translate-x-1 group-hover:text-amber-300"
                      />
                    </button>
                  ))}
                </div>
              ) : (
                <p className="py-10 text-center text-sm text-stone-400">
                  Tidak ditemukan hasil untuk &ldquo;{query}&rdquo;.
                </p>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/10 bg-black/50 px-5 py-2.5 text-[11px] text-stone-400">
              <span>Pencarian Cepat Portal Nagari Padang Lua</span>
              <span>Tekan ESC untuk tutup</span>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
