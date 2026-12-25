'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { Camera, Expand, X } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { StackedCardCarousel } from '@/components/ui/StackedCardCarousel'

type GalleryPhoto = {
  id: string
  src: string
  title: string
  tag: string
  caption: string
}

const galleryPhotos: GalleryPhoto[] = [
  {
    id: 'lanskap-padang-lua',
    src: '/images/padang-lua-hero.png',
    title: 'Panorama Persawahan Nagari Padang Lua',
    tag: 'Lanskap',
    caption:
      'Hamparan lahan pertanian dan permukiman hijau Nagari Padang Lua di Kecamatan Banuhampu dengan latar pegunungan Agam.',
  },
  {
    id: 'hortikultura-marapi',
    src: '/images/carousel-hortikultura.jpg',
    title: 'Sentra Hortikultura Kaki Marapi',
    tag: 'Pertanian',
    caption:
      'Lahan terasering cabai merah dan sayuran segar yang menjadi tulang punggung ekonomi petani Padang Lua I dan Salimpariak.',
  },
  {
    id: 'rumah-gadang-marawa',
    src: '/images/carousel-budaya-marawa.jpg',
    title: 'Warisan Adat & Bendera Marawa',
    tag: 'Budaya',
    caption:
      'Arsitektur Rumah Gadang dan marawa triwarna Hitam–Kuning–Merah yang melambangkan kearifan adat Minangkabau di Padang Lua.',
  },
  {
    id: 'peta-administrasi',
    src: '/images/peta-resmi-padang-lua.webp',
    title: 'Peta Batas Administrasi Resmi 2024',
    tag: 'WebGIS',
    caption:
      'Hasil pemetaan batas empat jorong kolaborasi Pemerintah Nagari Padang Lua bersama LPPM Universitas Andalas (skala 1:5.500).',
  },
]

export function GalleryShowcase() {
  const [selected, setSelected] = useState<GalleryPhoto | null>(null)

  useEffect(() => {
    if (!selected) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selected])

  return (
    <section className="border-y border-stone-200/80 bg-white py-11 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-5">
        <Reveal variant="up">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="section-kicker">
                <Camera size={14} /> Dokumentasi Visual
              </p>
              <h2 className="section-title">Galeri &amp; Pesona Nagari</h2>
            </div>
            <p className="text-[11px] font-bold text-stone-600 sm:text-xs">
              <span className="md:hidden">Geser tumpukan foto · ketuk untuk perbesar</span>
              <span className="hidden md:inline">
                Arahkan kursor untuk keterangan · klik foto untuk memperbesar
              </span>
            </p>
          </div>
        </Reveal>

        <Reveal variant="up" delay={70}>
          <StackedCardCarousel
            ariaLabel="Galeri Dokumentasi Nagari Padang Lua"
            desktopGridClassName="md:grid-cols-2 md:gap-5 lg:grid-cols-4"
            className="mt-6 sm:mt-10"
          >
            {galleryPhotos.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setSelected(photo)}
                className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border-2 border-stone-200 bg-stone-950 text-left shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-800 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  unoptimized
                  sizes="(max-width:768px) 100vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0a09] via-[#0c0a09]/35 to-transparent transition-opacity duration-300 group-hover:from-[#0c0a09] group-hover:via-[#0c0a09]/75" />

                <span className="absolute left-3.5 top-3.5 rounded-full bg-emerald-950/90 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-300 backdrop-blur-sm">
                  {photo.tag}
                </span>
                <span className="absolute right-3.5 top-3.5 grid size-8 place-items-center rounded-full bg-black/60 text-white opacity-0 transition group-hover:opacity-100">
                  <Expand size={14} />
                </span>

                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <h3 className="font-serif text-base font-bold leading-snug text-white">
                    {photo.title}
                  </h3>
                  <div className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-300 group-hover:grid-rows-[1fr] group-hover:opacity-100">
                    <div className="min-h-0 overflow-hidden">
                      <p className="mt-1.5 text-[11px] leading-4 text-stone-200">
                        {photo.caption}
                      </p>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </StackedCardCarousel>
        </Reveal>
      </div>

      {selected && typeof document !== 'undefined'
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={selected.title}
              onClick={() => setSelected(null)}
              className="fixed inset-0 z-[1350] grid place-items-center bg-black/85 p-4 backdrop-blur-sm"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="animate-fade-slide-up relative w-full max-w-4xl overflow-hidden rounded-3xl border border-stone-700 bg-[#0c0a09] text-white shadow-2xl"
              >
                <div className="marawa-rule h-1.5" />
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Tutup pratinjau galeri"
                  className="absolute right-4 top-5 z-10 grid size-10 place-items-center rounded-full bg-black/75 text-white transition hover:bg-emerald-800"
                >
                  <X size={18} />
                </button>
                <div className="relative aspect-[16/9] w-full bg-black">
                  <Image
                    src={selected.src}
                    alt={selected.title}
                    fill
                    unoptimized
                    className="object-contain"
                  />
                </div>
                <div className="p-6">
                  <span className="rounded-full bg-amber-400 px-3 py-0.5 text-[10px] font-black uppercase tracking-wider text-stone-950">
                    {selected.tag}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-bold text-white">
                    {selected.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-stone-300">
                    {selected.caption}
                  </p>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </section>
  )
}
