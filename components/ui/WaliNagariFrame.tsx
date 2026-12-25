'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Award, Info, Landmark, ShieldCheck, X } from 'lucide-react'

type WaliNagariFrameProps = {
  name: string
  nagariName: string
  fotoUrl?: string | null
  title?: string
  badge?: string
  quote?: string
  mandate?: string
  compact?: boolean
}

/**
 * Architectural Minangkabau Marawa portrait frame for Nagari leadership
 * (Wali Nagari & Ketua Bamus).
 * Name and official title are cleanly placed BELOW the portrait image.
 */
export function WaliNagariFrame({
  name,
  nagariName,
  fotoUrl,
  title = 'Wali Nagari Padang Lua',
  badge = 'Pimpinan Nagari',
  quote = 'Melayani dengan integritas, data terbuka, dan semangat saiyo sakato untuk kemajuan seluruh warga empat jorong.',
  mandate = 'Pelayanan & Pembangunan',
  compact = false,
}: WaliNagariFrameProps) {
  const [pinned, setPinned] = useState(false)
  const shortNagari = nagariName.replace(/^Nagari\s+/i, '')

  return (
    <div
      tabIndex={0}
      onClick={() => setPinned((p) => !p)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          setPinned((p) => !p)
        } else if (e.key === 'Escape') {
          setPinned(false)
        }
      }}
      className={`group relative mx-auto w-full cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
        compact
          ? 'max-w-[235px] sm:max-w-[280px]'
          : 'max-w-[240px] sm:max-w-[335px]'
      }`}
    >
      {/* Decorative architectural offset backdrop (Marawa Crimson + Gold) */}
      <div
        aria-hidden="true"
        className="absolute -bottom-2 -right-2 inset-0 rounded-[1.5rem] border border-amber-400/50 bg-gradient-to-br from-emerald-800 via-[#380b12] to-[#0c0a09] transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1 sm:-bottom-3 sm:-right-3 sm:rounded-[1.85rem]"
      />

      {/* Main Card: Framed Portrait on Top + Nameplate Cleanly Below */}
      <div className="relative overflow-hidden rounded-[1.45rem] border-2 border-amber-400/75 bg-[#0c0a09] p-2 shadow-2xl shadow-stone-950/30 sm:rounded-[1.75rem] sm:p-3">
        {/* Top Marawa Tricolor Accent */}
        <div
          className="marawa-rule absolute inset-x-0 top-0 h-1.5"
          aria-hidden="true"
        />

        {/* Portrait Image Area */}
        <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-amber-300/35 bg-gradient-to-b from-[#1e1514] via-[#130e0d] to-[#0a0808]">
          {/* Subtle gold corner brackets */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-3 z-20 size-5 border-l-2 border-t-2 border-amber-400/80"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-3 z-20 size-5 border-r-2 border-t-2 border-amber-400/80"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-3 z-20 size-5 border-b-2 border-l-2 border-amber-400/80"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 z-20 size-5 border-b-2 border-r-2 border-amber-400/80"
          />

          {fotoUrl ? (
            <Image
              src={fotoUrl}
              alt={`Foto Resmi ${title} - ${name}`}
              fill
              unoptimized
              sizes="(max-width:768px) 90vw, 350px"
              className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="relative flex h-full w-full flex-col items-center justify-center px-5 text-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(245,184,46,0.22),transparent_58%),radial-gradient(circle_at_50%_95%,rgba(159,18,35,0.4),transparent_55%)]"
              />
              <div className="relative z-10 flex flex-col items-center">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/45 bg-amber-400/10 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-amber-300">
                  <Landmark size={11} /> Nagari {shortNagari}
                </span>

                <div
                  className={`grid place-items-center rounded-full border-2 border-amber-400/60 bg-gradient-to-b from-white/10 to-black/50 shadow-xl shadow-black/40 ring-8 ring-amber-400/10 ${
                    compact ? 'mt-5 size-24' : 'mt-6 size-28'
                  }`}
                >
                  <svg
                    viewBox="0 0 80 80"
                    className={
                      compact
                        ? 'size-14 text-amber-300/90'
                        : 'size-16 text-amber-300/90'
                    }
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M27 22C27 17.5 31 15 40 15C49 15 53 17.5 53 22V26H27V22Z"
                      fill="currentColor"
                    />
                    <circle
                      cx="40"
                      cy="33"
                      r="10.5"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      fill="rgba(245,184,46,0.12)"
                    />
                    <path
                      d="M18 66C19.5 53 28.5 47 40 47C51.5 47 60.5 53 62 66"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      fill="rgba(245,184,46,0.1)"
                    />
                    <path
                      d="M35 48L40 56L45 48"
                      stroke="#b91c2e"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <p className="mt-5 text-[11px] font-extrabold uppercase tracking-[0.22em] text-amber-300">
                  Foto Resmi
                </p>
              </div>
            </div>
          )}

          {/* High-Contrast Hover Overlay (100% Opaque, Covers Portrait Cleanly) */}
          <div
            className={`absolute inset-0 z-30 flex flex-col justify-between overflow-y-auto bg-[#0c0a09] p-3.5 text-left text-white transition-all duration-300 sm:p-5 ${
              pinned
                ? 'pointer-events-auto translate-y-0 opacity-100'
                : 'pointer-events-none translate-y-4 opacity-0 md:group-hover:pointer-events-auto md:group-hover:translate-y-0 md:group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100'
            }`}
          >
            <div className="marawa-rule absolute inset-x-0 top-0 h-1.5" />
            <div className="pt-1.5 sm:pt-2">
              <div className="flex items-start justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/45 bg-amber-400/15 px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.14em] text-amber-300 sm:gap-1.5 sm:px-3 sm:py-1 sm:text-[10px]">
                  <Award size={11} /> {badge}
                </span>
                {pinned && (
                  <button
                    type="button"
                    aria-label="Tutup profil singkat"
                    onClick={(e) => {
                      e.stopPropagation()
                      setPinned(false)
                    }}
                    className="grid size-6 shrink-0 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 md:hidden"
                  >
                    <X size={13} />
                  </button>
                )}
              </div>
              <h4 className="mt-2.5 font-serif text-base font-bold text-white sm:mt-3.5 sm:text-lg">
                {name}
              </h4>
              <p className="mt-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-300 sm:text-[11px]">
                {title}
              </p>
              <p className="mt-2.5 border-l-2 border-emerald-700 pl-2.5 text-[11px] italic leading-4 text-stone-200 sm:mt-3.5 sm:pl-3 sm:text-xs sm:leading-5">
                &ldquo;{quote}&rdquo;
              </p>
            </div>

            <div className="mt-2.5 space-y-1.5 border-t border-white/15 pt-2.5 text-[11px] sm:pt-3 sm:text-xs">
              <div className="flex items-center justify-between gap-2 rounded-lg bg-white/[0.06] px-2.5 py-1.5 sm:px-3 sm:py-2">
                <span className="text-stone-300">Mandat</span>
                <b className="truncate text-amber-300">{mandate}</b>
              </div>
              <div className="flex items-center justify-between gap-2 rounded-lg bg-white/[0.06] px-2.5 py-1.5 sm:px-3 sm:py-2">
                <span className="inline-flex items-center gap-1 text-stone-300">
                  <ShieldCheck size={12} className="text-amber-400" /> Wilayah
                </span>
                <b className="text-white">4 Jorong</b>
              </div>
            </div>
          </div>
        </div>

        {/* Name & Official Title Placed Cleanly BELOW the Photo */}
        <div className="px-2 pb-1.5 pt-3 text-center sm:px-3 sm:pb-2 sm:pt-4">
          <div className="mx-auto mb-2 h-0.5 w-10 rounded-full bg-amber-400 sm:mb-2.5 sm:w-12" />
          <p className="font-serif text-base font-bold leading-snug text-white sm:text-xl">
            {name}
          </p>
          <p className="mt-0.5 truncate text-[10px] font-extrabold uppercase tracking-[0.1em] text-amber-300 sm:mt-1 sm:text-[10.5px]">
            {title}
          </p>
          <p className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-semibold text-stone-400 transition group-hover:text-amber-200 sm:mt-2">
            <Info size={11} className="text-amber-400" />
            <span className="md:hidden">Ketuk untuk profil</span>
            <span className="hidden md:inline">
              Arahkan kursor untuk profil singkat
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}
