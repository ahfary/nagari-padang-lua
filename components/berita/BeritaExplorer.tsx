'use client'

import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import {
  BarChart3,
  CalendarDays,
  Newspaper,
  Search,
  Sparkles,
  X,
} from 'lucide-react'
import type { ApbNagariData, PublicContentDoc } from '@/lib/cms-types'
import { HoverExpandBox } from '@/components/ui/HoverInfoCard'
import { Reveal } from '@/components/ui/Reveal'

const budgetDetails: Record<string, string> = {
  'Pembangunan Nagari':
    'Dialokasikan untuk perbaikan jalan tani, jaringan irigasi persawahan, drainase permukiman, serta dukungan peningkatan Rumah Layak Huni (RLH) di empat jorong.',
  'Penyelenggaraan Pemerintahan':
    'Mendukung operasional Kantor Nagari, sistem layanan surat daring, pemutakhiran Satu Data & WebGIS, serta koordinasi empat kepala jorong dan Bamus.',
  'Pemberdayaan Masyarakat':
    'Pelatihan pascapanen hortikultura kelompok tani, penguatan UMKM Pasar Padang Lua, posyandu, dan peningkatan kapasitas pemuda nagari.',
  'Pembinaan Kemasyarakatan':
    'Pembinaan lembaga adat, kegiatan surau dan TPA, gotong royong massal, festival budaya anak nagari, serta ketertiban lingkungan.',
}

export function BeritaExplorer({
  docs,
  apbNagari,
}: {
  docs: PublicContentDoc[]
  apbNagari: ApbNagariData
}) {
  const [category, setCategory] = useState<string>('Semua')
  const [query, setQuery] = useState('')
  const [mobileTab, setMobileTab] = useState<'berita' | 'apbn'>('berita')
  const [activeDoc, setActiveDoc] = useState<PublicContentDoc | null>(null)

  useEffect(() => {
    if (!activeDoc) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveDoc(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeDoc])

  const categories = useMemo(() => {
    const unique = Array.from(new Set(docs.map((d) => d.kategori)))
    return ['Semua', ...unique]
  }, [docs])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return docs.filter((doc) => {
      const matchCat = category === 'Semua' || doc.kategori === category
      const matchQuery =
        !q ||
        doc.judul.toLowerCase().includes(q) ||
        doc.ringkasan.toLowerCase().includes(q) ||
        doc.kategori.toLowerCase().includes(q)
      return matchCat && matchQuery
    })
  }, [docs, category, query])

  return (
    <div className="space-y-5 lg:space-y-0">
      {/* Mobile Quick Toggle between Kabar Nagari & APBNagari */}
      <div
        role="tablist"
        aria-label="Pilih tampilan Berita atau APBNagari"
        className="grid grid-cols-2 gap-1.5 rounded-2xl border border-stone-200 bg-white p-1.5 shadow-sm lg:hidden"
      >
        <button
          role="tab"
          aria-selected={mobileTab === 'berita'}
          type="button"
          onClick={() => setMobileTab('berita')}
          className={`rounded-xl py-2.5 text-xs font-extrabold transition ${
            mobileTab === 'berita'
              ? 'bg-emerald-950 text-amber-300 shadow-sm'
              : 'text-stone-700 hover:bg-[#faf7f0]'
          }`}
        >
          Kabar Nagari ({docs.length})
        </button>
        <button
          role="tab"
          aria-selected={mobileTab === 'apbn'}
          type="button"
          onClick={() => setMobileTab('apbn')}
          className={`rounded-xl py-2.5 text-xs font-extrabold transition ${
            mobileTab === 'apbn'
              ? 'bg-emerald-950 text-amber-300 shadow-sm'
              : 'text-stone-700 hover:bg-[#faf7f0]'
          }`}
        >
          APBNagari {apbNagari.tahun}
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.25fr_.75fr] lg:items-start lg:gap-8">
      <div
        className={`min-w-0 space-y-5 sm:space-y-6 ${
          mobileTab === 'berita' ? 'block' : 'hidden lg:block'
        }`}
      >
        {/* Filter & Search Bar */}
        <div className="flex min-w-0 flex-col gap-3 rounded-2xl border border-stone-200 bg-white p-3.5 shadow-sm sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:p-4">
          <div className="flex min-w-0 max-w-full flex-nowrap gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`shrink-0 whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-extrabold transition sm:px-3.5 sm:py-2 ${
                  category === cat
                    ? 'bg-emerald-950 text-amber-300 shadow-sm'
                    : 'bg-[#faf7f0] text-stone-700 hover:bg-amber-100 hover:text-stone-950'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <label className="relative w-full sm:w-64">
            <Search
              size={15}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-500"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari berita atau pengumuman…"
              className="w-full rounded-xl border-2 border-stone-200 bg-[#faf7f0] py-2 pl-10 pr-3 text-xs font-semibold text-stone-950 outline-none focus:border-emerald-800 focus:bg-white"
            />
          </label>
        </div>

        {/* Articles Grid */}
        <div className="grid gap-5 sm:grid-cols-2">
          {filtered.length ? (
            filtered.map((doc, idx) => (
              <Reveal key={doc.id} variant="up" delay={idx * 80} immediate>
                <article
                  onClick={() => setActiveDoc(doc)}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setActiveDoc(doc)
                    }
                  }}
                  className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-stone-200 border-t-4 border-t-emerald-800 bg-white shadow-md shadow-stone-950/5 outline-none transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-800 hover:shadow-2xl focus-visible:ring-2 focus-visible:ring-amber-500"
                >
                  {doc.gambar?.url ? (
                    <div className="relative h-36 overflow-hidden sm:h-48">
                      <Image
                        src={doc.gambar.url}
                        alt={doc.gambar.alt || doc.judul}
                        fill
                        unoptimized
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width:768px) 100vw, 33vw"
                      />
                      <span className="absolute left-3.5 top-3.5 rounded-full bg-emerald-950/90 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-amber-300 backdrop-blur-sm">
                        {doc.kategori}
                      </span>
                    </div>
                  ) : (
                    <div className="relative grid h-36 place-items-center bg-gradient-to-br from-emerald-950 via-[#2a1517] to-emerald-800 text-amber-300 sm:h-48">
                      <Newspaper size={36} className="sm:size-[42px]" />
                      <span className="absolute left-3.5 top-3.5 rounded-full bg-amber-400 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-stone-950">
                        {doc.kategori}
                      </span>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div>
                      <p className="flex items-center gap-1.5 text-xs font-bold text-stone-500">
                        <CalendarDays size={13} className="text-emerald-800" />
                        {doc.tanggalPublikasi
                          ? new Date(doc.tanggalPublikasi).toLocaleDateString(
                              'id-ID',
                              {
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric',
                              },
                            )
                          : 'Terbaru'}
                      </p>
                      <h3 className="mt-1.5 font-serif text-lg font-bold leading-snug text-stone-950 transition group-hover:text-emerald-800 sm:mt-2 sm:text-xl">
                        {doc.judul}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-5 text-stone-700 sm:mt-2.5 sm:line-clamp-none sm:text-sm sm:leading-6">
                        {doc.ringkasan}
                      </p>
                    </div>

                    {/* Subtle hover-revealed reading cue */}
                    <div className="mt-3 flex items-center justify-between border-t border-stone-100 pt-2.5 text-xs font-extrabold text-emerald-800 sm:mt-4 sm:pt-3">
                      <span>Klik untuk baca fokus</span>
                      <Sparkles
                        size={14}
                        className="text-amber-600 transition-transform duration-300 group-hover:rotate-12"
                      />
                    </div>
                  </div>
                </article>
              </Reveal>
            ))
          ) : (
            <div className="col-span-2 rounded-2xl border-2 border-dashed border-stone-300 bg-white p-10 text-center text-sm font-semibold text-stone-600">
              Tidak ada kabar nagari yang cocok dengan filter atau pencarian
              Anda.
            </div>
          )}
        </div>
      </div>

      {/* High-Contrast Interactive APBNagari Sidebar */}
      <Reveal
        variant="left"
        delay={120}
        immediate
        className={`min-w-0 ${mobileTab === 'apbn' ? 'block' : 'hidden lg:block'}`}
      >
        <aside className="relative overflow-hidden rounded-2xl border border-stone-800 bg-emerald-950 p-5 text-white shadow-2xl sm:rounded-3xl sm:p-7">
        <div className="marawa-rule absolute inset-x-0 top-0 h-1.5" />
        <div className="flex items-center justify-between">
          <span className="inline-flex rounded-xl border border-amber-400/40 bg-amber-400/15 p-2.5 text-amber-300">
            <BarChart3 size={22} />
          </span>
          <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
            Transparansi Publik
          </span>
        </div>

        <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.2em] text-amber-300">
          APBNagari {apbNagari.tahun}
        </p>
        <h2 className="mt-2 font-serif text-4xl font-bold text-white">
          {apbNagari.totalBelanjaLabel}
        </h2>
        <p className="mt-2 text-sm leading-6 text-stone-200">
          {apbNagari.deskripsi}
        </p>

        <p className="mt-6 text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
          Arahkan kursor pada tiap bidang belanja untuk rincian program
        </p>

        <div className="mt-3 space-y-3">
          {apbNagari.alokasi.map((item) => (
            <HoverExpandBox
              key={item.id}
              dark
              detailBadge={`Porsi ${item.persentase}% APBNagari ${apbNagari.tahun}`}
              detailText={
                budgetDetails[item.bidang] ??
                `Alokasi sebesar ${item.persentase}% digunakan untuk program prioritas bidang ${item.bidang} sesuai hasil Musrenbang Nagari Padang Lua.`
              }
            >
              <div className="mb-2 flex items-center justify-between gap-2 text-xs font-bold">
                <span className="text-white">{item.bidang}</span>
                <b className="rounded-md bg-amber-400 px-2 py-0.5 text-[11px] font-black text-stone-950">
                  {item.persentase}%
                </b>
              </div>
              <div className="h-2.5 rounded-full bg-white/15">
                <div
                  className="h-2.5 rounded-full bg-gradient-to-r from-emerald-700 via-amber-400 to-amber-300"
                  style={{
                    width: `${Math.min(100, Math.max(0, item.persentase))}%`,
                  }}
                />
              </div>
            </HoverExpandBox>
          ))}
        </div>
      </aside>
      </Reveal>
      </div>

      {/* Focused Reading Modal */}
      {activeDoc && typeof document !== 'undefined'
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={activeDoc.judul}
              onClick={() => setActiveDoc(null)}
              className="fixed inset-0 z-[1350] grid place-items-center bg-black/75 p-4 backdrop-blur-sm"
            >
              <article
                onClick={(e) => e.stopPropagation()}
                className="animate-fade-slide-up relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-stone-200 bg-white shadow-2xl"
              >
                <div className="marawa-rule h-1.5" />
                <button
                  type="button"
                  onClick={() => setActiveDoc(null)}
                  aria-label="Tutup jendela baca"
                  className="absolute right-4 top-5 z-10 grid size-9 place-items-center rounded-full bg-emerald-950 text-white shadow-lg transition hover:bg-emerald-800"
                >
                  <X size={18} />
                </button>
                {activeDoc.gambar?.url ? (
                  <div className="relative h-64 w-full">
                    <Image
                      src={activeDoc.gambar.url}
                      alt={activeDoc.gambar.alt || activeDoc.judul}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                ) : null}
                <div className="p-7 sm:p-9">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-emerald-800 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
                      {activeDoc.kategori}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-600">
                      <CalendarDays size={14} className="text-emerald-800" />
                      {activeDoc.tanggalPublikasi}
                    </span>
                  </div>
                  <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-stone-950">
                    {activeDoc.judul}
                  </h2>
                  <p className="mt-5 text-base leading-8 text-stone-700">
                    {activeDoc.ringkasan}
                  </p>
                  <div className="mt-7 flex justify-end border-t border-stone-200 pt-5">
                    <button
                      type="button"
                      onClick={() => setActiveDoc(null)}
                      className="rounded-xl bg-emerald-950 px-5 py-2.5 text-xs font-extrabold text-amber-300 transition hover:bg-emerald-800 hover:text-white"
                    >
                      Tutup Ringkasan
                    </button>
                  </div>
                </div>
              </article>
            </div>,
            document.body,
          )
        : null}
    </div>
  )
}
