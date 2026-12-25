'use client'

import { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPinned,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react'

export type CarouselSlide = {
  id: string
  tabLabel: string
  kicker: string
  titleLead: string
  titleHighlight: string
  description: string
  image: string
  imageAlt: string
  primaryCta: { label: string; href: string }
  secondaryCta: { label: string; href: string }
  spotlights: { label: string; value: string }[]
}

const AUTO_INTERVAL_MS = 6500

export function HeroCarousel({ slides }: { slides: CarouselSlide[] }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)

  const total = slides.length
  const next = useCallback(
    () => setActive((idx) => (idx + 1) % total),
    [total],
  )
  const prev = useCallback(
    () => setActive((idx) => (idx - 1 + total) % total),
    [total],
  )

  useEffect(() => {
    if (paused || hovered || total <= 1) return
    const timer = window.setInterval(next, AUTO_INTERVAL_MS)
    return () => window.clearInterval(timer)
  }, [paused, hovered, total, next])

  const current = slides[active] ?? slides[0]

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Sorotan Utama Nagari Padang Lua"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') next()
        if (e.key === 'ArrowLeft') prev()
      }}
      tabIndex={0}
      className="relative min-h-[440px] overflow-hidden bg-[#0c0a09] outline-none sm:min-h-[600px] lg:min-h-[690px]"
    >
      {/* Background slides with crossfade and subtle zoom */}
      {slides.map((slide, index) => {
        const isCurrent = index === active
        return (
          <div
            key={slide.id}
            aria-hidden={!isCurrent}
            className={`absolute inset-0 transition-all duration-700 ease-out ${
              isCurrent
                ? 'z-0 scale-100 opacity-100'
                : 'pointer-events-none z-0 scale-105 opacity-0'
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.imageAlt}
              fill
              priority={index === 0}
              loading="eager"
              unoptimized
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0c0a09] via-[#0c0a09]/82 to-[#0c0a09]/35" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0c0a09] via-transparent to-[#0c0a09]/35" />
          </div>
        )
      })}

      {/* Slide Content */}
      <div className="relative z-10 mx-auto flex min-h-[440px] max-w-7xl flex-col justify-between px-4 pb-6 pt-6 sm:min-h-[600px] sm:px-5 sm:pb-16 sm:pt-14 lg:min-h-[690px] lg:pb-24 lg:pt-18">
        {/* Top bar controls */}
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex max-w-[70%] items-center gap-1.5 truncate rounded-full border border-amber-400/50 bg-[#0c0a09]/75 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-amber-300 backdrop-blur-md sm:max-w-none sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.18em]">
            <MapPinned size={13} className="shrink-0 text-amber-400" />
            <span className="truncate">{current.kicker}</span>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Putar otomatis carousel' : 'Jeda carousel'}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#0c0a09]/70 px-2.5 py-1.5 text-xs font-bold text-white backdrop-blur-md transition hover:border-amber-400 hover:text-amber-300 sm:px-3.5 sm:py-2"
            >
              {paused ? <Play size={12} /> : <Pause size={12} />}
              <span className="hidden sm:inline">
                {paused ? 'Putar' : 'Jeda'}
              </span>
            </button>
            <button
              type="button"
              onClick={prev}
              aria-label="Slide sebelumnya"
              className="grid size-8 place-items-center rounded-full border border-white/25 bg-[#0c0a09]/70 text-white backdrop-blur-md transition hover:border-amber-400 hover:bg-emerald-800 sm:size-10"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Slide berikutnya"
              className="grid size-8 place-items-center rounded-full border border-white/25 bg-[#0c0a09]/70 text-white backdrop-blur-md transition hover:border-amber-400 hover:bg-emerald-800 sm:size-10"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Main Hero Grid */}
        <div
          key={current.id}
          className="animate-fade-slide-up my-5 grid items-end gap-8 sm:my-10 lg:grid-cols-[1.25fr_.75fr]"
        >
          <div className="max-w-3xl text-white">
            <h1 className="font-serif text-3xl font-bold leading-[1.08] tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-[4.25rem]">
              {current.titleLead}
              <br />
              <span className="text-amber-300">{current.titleHighlight}</span>
            </h1>
            <p className="mt-3.5 max-w-2xl text-sm leading-6 text-stone-100 sm:mt-6 sm:text-lg sm:leading-8">
              {current.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5 sm:mt-8 sm:gap-3.5">
              <Link
                href={current.primaryCta.href}
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-extrabold text-stone-950 shadow-lg shadow-amber-500/20 transition hover:-translate-y-0.5 hover:bg-amber-300 sm:px-6 sm:py-3.5 sm:text-sm"
              >
                {current.primaryCta.label} <ArrowRight size={16} />
              </Link>
              <Link
                href={current.secondaryCta.href}
                className="inline-flex items-center gap-1.5 rounded-xl border-2 border-white/45 bg-white/10 px-4 py-2.5 text-xs font-extrabold text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:border-amber-300 hover:bg-white/20 sm:px-6 sm:py-3.5 sm:text-sm"
              >
                {current.secondaryCta.label}
              </Link>
            </div>
          </div>

          {/* Right Spotlight Glass Panel (Desktop) */}
          <div className="hidden rounded-2xl border border-white/20 bg-[#0c0a09]/80 p-5 text-white shadow-2xl backdrop-blur-md lg:block">
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-amber-300">
                <Sparkles size={13} /> Ringkasan Sorotan
              </span>
              <span className="font-mono text-xs font-bold text-stone-300">
                0{active + 1} / 0{total}
              </span>
            </div>
            <div className="mt-4 grid gap-3">
              {current.spotlights.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3"
                >
                  <span className="text-xs font-semibold text-stone-200">
                    {item.label}
                  </span>
                  <b className="text-sm font-extrabold text-amber-300">
                    {item.value}
                  </b>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Slide Selector Strip: Horizontal Pills on Mobile, 4-Col Bar on sm+ */}
        <div className="flex gap-2 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-4 sm:gap-2.5">
          {slides.map((slide, idx) => {
            const isCurrent = idx === active
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActive(idx)}
                className={`group relative shrink-0 overflow-hidden rounded-xl border px-3 py-2 text-left transition-all sm:px-4 sm:py-3 ${
                  isCurrent
                    ? 'border-amber-400 bg-white/15 text-white shadow-lg backdrop-blur-md'
                    : 'border-white/15 bg-[#0c0a09]/65 text-stone-300 backdrop-blur-sm hover:border-white/40 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="block font-mono text-[9px] font-extrabold tracking-widest text-amber-300 sm:text-[10px]">
                  0{idx + 1}
                </span>
                <span className="mt-0.5 block whitespace-nowrap text-[11px] font-bold sm:truncate sm:text-sm">
                  {slide.tabLabel}
                </span>
                <span className="mt-1.5 hidden h-1 w-full overflow-hidden rounded-full bg-white/15 sm:mt-2.5 sm:block">
                  <span
                    className={`block h-full origin-left rounded-full bg-amber-400 transition-all ${
                      isCurrent ? 'w-full opacity-100' : 'w-0 opacity-0'
                    }`}
                  />
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
