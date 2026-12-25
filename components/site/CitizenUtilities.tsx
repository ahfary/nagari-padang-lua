'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  Accessibility,
  ArrowUp,
  Eye,
  Flame,
  HeartPulse,
  Link2,
  PauseCircle,
  PhoneCall,
  RotateCcw,
  ShieldAlert,
  Type,
  X,
} from 'lucide-react'

type FontScale = 100 | 112 | 122

export function CitizenUtilities({
  officePhone,
  officeAddress,
}: {
  officePhone: string
  officeAddress: string
}) {
  const [showTop, setShowTop] = useState(false)
  const [open112, setOpen112] = useState(false)
  const [openA11y, setOpenA11y] = useState(false)

  const [fontScale, setFontScale] = useState<FontScale>(100)
  const [highContrast, setHighContrast] = useState(false)
  const [highlightLinks, setHighlightLinks] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    root.style.fontSize = fontScale === 100 ? '' : `${fontScale}%`
    root.classList.toggle('a11y-high-contrast', highContrast)
    root.classList.toggle('a11y-highlight-links', highlightLinks)
    root.classList.toggle('a11y-reduce-motion', reduceMotion)
  }, [fontScale, highContrast, highlightLinks, reduceMotion])

  function resetA11y() {
    setFontScale(100)
    setHighContrast(false)
    setHighlightLinks(false)
    setReduceMotion(false)
  }

  return (
    <>
      {/* Bottom-Left: Citizen Accessibility Widget */}
      <div className="fixed bottom-3.5 left-3.5 z-[1050] sm:bottom-5 sm:left-5">
        <button
          type="button"
          onClick={() => {
            setOpenA11y((v) => !v)
            setOpen112(false)
          }}
          aria-label="Buka menu aksesibilitas warga"
          title="Aksesibilitas Warga"
          className="grid size-10 place-items-center rounded-full border-2 border-amber-400/80 bg-[#0c0a09] text-amber-300 shadow-xl shadow-black/30 transition hover:scale-105 hover:bg-emerald-800 hover:text-white sm:size-12"
        >
          <Accessibility size={18} className="sm:size-[21px]" />
        </button>

        {openA11y ? (
          <div
            role="dialog"
            aria-label="Pengaturan Aksesibilitas"
            className="animate-fade-slide-up absolute bottom-16 left-0 w-72 overflow-hidden rounded-2xl border border-stone-700 bg-[#0c0a09] text-white shadow-2xl"
          >
            <div className="marawa-rule h-1.5" />
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-300">
                <Accessibility size={15} /> Aksesibilitas Warga
              </span>
              <button
                type="button"
                onClick={() => setOpenA11y(false)}
                aria-label="Tutup panel aksesibilitas"
                className="rounded-lg p-1 text-stone-300 hover:bg-white/10 hover:text-white"
              >
                <X size={15} />
              </button>
            </div>

            <div className="space-y-3 p-4 text-xs">
              <div>
                <p className="mb-2 flex items-center gap-1.5 font-bold text-stone-200">
                  <Type size={13} className="text-amber-400" /> Ukuran Teks
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      [100, 'Normal'],
                      [112, 'Besar'],
                      [122, 'Ekstra'],
                    ] as const
                  ).map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setFontScale(val)}
                      className={`rounded-lg py-2 font-extrabold transition ${
                        fontScale === val
                          ? 'bg-amber-400 text-stone-950'
                          : 'bg-white/10 text-stone-200 hover:bg-white/20'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setHighContrast((v) => !v)}
                className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 font-bold transition ${
                  highContrast
                    ? 'border-amber-400 bg-amber-400/20 text-amber-200'
                    : 'border-white/10 bg-white/5 text-stone-200 hover:bg-white/10'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <Eye size={14} className="text-amber-400" /> Kontras Ekstra
                </span>
                <span>{highContrast ? 'Aktif' : 'Mati'}</span>
              </button>

              <button
                type="button"
                onClick={() => setHighlightLinks((v) => !v)}
                className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 font-bold transition ${
                  highlightLinks
                    ? 'border-amber-400 bg-amber-400/20 text-amber-200'
                    : 'border-white/10 bg-white/5 text-stone-200 hover:bg-white/10'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <Link2 size={14} className="text-amber-400" /> Sorot Tautan
                </span>
                <span>{highlightLinks ? 'Aktif' : 'Mati'}</span>
              </button>

              <button
                type="button"
                onClick={() => setReduceMotion((v) => !v)}
                className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 font-bold transition ${
                  reduceMotion
                    ? 'border-amber-400 bg-amber-400/20 text-amber-200'
                    : 'border-white/10 bg-white/5 text-stone-200 hover:bg-white/10'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <PauseCircle size={14} className="text-amber-400" /> Jeda
                  Animasi
                </span>
                <span>{reduceMotion ? 'Aktif' : 'Mati'}</span>
              </button>

              <button
                type="button"
                onClick={resetA11y}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/15 py-2 font-extrabold text-stone-300 transition hover:bg-white/10 hover:text-white"
              >
                <RotateCcw size={13} /> Reset Pengaturan
              </button>
            </div>
          </div>
        ) : null}
      </div>

      {/* Bottom-Right: Emergency 112 Agam + Back-to-Top */}
      <div className="fixed bottom-3.5 right-3.5 z-[1050] flex flex-col items-end gap-2 sm:bottom-5 sm:right-5 sm:gap-2.5">
        <button
          type="button"
          onClick={() => {
            setOpen112((v) => !v)
            setOpenA11y(false)
          }}
          aria-label="Layanan Tanggap Darurat 112 Kabupaten Agam"
          title="Tanggap Darurat 112 Kab. Agam"
          className="inline-flex items-center gap-1.5 rounded-full border-2 border-amber-300/90 bg-emerald-800 px-3 py-2 text-[11px] font-black tracking-wider text-white shadow-xl shadow-emerald-950/35 transition hover:scale-105 hover:bg-emerald-700 sm:px-4 sm:py-2.5 sm:text-xs"
        >
          <PhoneCall size={14} className="text-amber-300" />
          <span>112</span>
        </button>

        {showTop ? (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Kembali ke atas halaman"
            title="Kembali ke atas"
            className="grid size-10 place-items-center rounded-full border border-white/25 bg-[#0c0a09] text-amber-300 shadow-xl transition hover:-translate-y-0.5 hover:border-amber-400 hover:bg-emerald-800 hover:text-white sm:size-11"
          >
            <ArrowUp size={16} />
          </button>
        ) : null}
      </div>

      {/* Emergency 112 Modal */}
      {open112 ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Layanan Tanggap Darurat 112 Kabupaten Agam"
          onClick={() => setOpen112(false)}
          className="fixed inset-0 z-[1250] grid place-items-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-fade-slide-up relative w-full max-w-md overflow-hidden rounded-3xl border border-stone-700 bg-[#0c0a09] text-white shadow-2xl"
          >
            <div className="marawa-rule h-2" />
            <button
              type="button"
              onClick={() => setOpen112(false)}
              aria-label="Tutup info darurat 112"
              className="absolute right-4 top-5 rounded-full bg-white/10 p-1.5 text-stone-200 hover:bg-white/20"
            >
              <X size={16} />
            </button>

            <div className="p-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-800 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white">
                <ShieldAlert size={13} className="text-amber-300" /> Layanan
                Darurat 24 Jam · Gratis
              </span>
              <h2 className="mt-4 font-serif text-3xl font-bold text-white">
                Call Center <span className="text-amber-300">112</span> Kab.
                Agam
              </h2>
              <p className="mt-2 text-xs leading-6 text-stone-300">
                Nomor tunggal panggilan darurat bebas pulsa untuk penanganan
                cepat warga Nagari Padang Lua dan Kabupaten Agam.
              </p>

              <div className="mt-5 grid grid-cols-3 gap-2 text-center text-[11px] font-bold">
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <Flame size={18} className="mx-auto text-amber-400" />
                  <p className="mt-1.5 text-stone-100">Kebakaran</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <HeartPulse size={18} className="mx-auto text-emerald-600" />
                  <p className="mt-1.5 text-stone-100">Medis / Ambulans</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <ShieldAlert size={18} className="mx-auto text-amber-300" />
                  <p className="mt-1.5 text-stone-100">Bencana Alam</p>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-amber-400/30 bg-amber-400/10 p-4 text-xs">
                <p className="font-extrabold text-amber-300">
                  Kantor Wali Nagari Padang Lua
                </p>
                <p className="mt-1 text-stone-200">{officeAddress}</p>
                <p className="mt-1 font-mono font-bold text-white">
                  Telp: {officePhone}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <a
                  href="tel:112"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-800 px-4 py-3 text-xs font-extrabold text-white transition hover:bg-emerald-700"
                >
                  <PhoneCall size={15} /> Hubungi 112
                </a>
                <Link
                  href="/layanan#aspirasi-warga"
                  onClick={() => setOpen112(false)}
                  className="inline-flex flex-1 items-center justify-center rounded-xl bg-amber-400 px-4 py-3 text-xs font-extrabold text-stone-950 transition hover:bg-amber-300"
                >
                  Kirim Pengaduan
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
