'use client'

import { useState, type ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronDown, Info, X } from 'lucide-react'

export type HoverDetailMetric = {
  label: string
  value: string
}

type HoverOverlayCardProps = {
  children: ReactNode
  detailTitle: string
  detailText: string
  detailBadge?: string
  detailMetrics?: HoverDetailMetric[]
  detailHref?: string
  detailHrefLabel?: string
  detailAction?: {
    label: string
    onClick: () => void
  }
  accent?: 'crimson' | 'gold' | 'obsidian'
  className?: string
  hintLabel?: string
}

const accentBorder: Record<
  NonNullable<HoverOverlayCardProps['accent']>,
  string
> = {
  crimson: 'border-t-emerald-800 hover:border-emerald-800',
  gold: 'border-t-amber-500 hover:border-amber-500',
  obsidian: 'border-t-stone-950 hover:border-stone-950',
}

/**
 * High-contrast interactive card: compact and tap-friendly on mobile,
 * expansive hover-detail drawer on desktop, with zero bleed-through.
 */
export function HoverOverlayCard({
  children,
  detailTitle,
  detailText,
  detailBadge,
  detailMetrics,
  detailHref,
  detailHrefLabel = 'Selengkapnya',
  detailAction,
  accent = 'crimson',
  className = '',
  hintLabel = 'Arahkan kursor untuk detail',
}: HoverOverlayCardProps) {
  const [pinned, setPinned] = useState(false)

  return (
    <article
      tabIndex={0}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('a,button')) return
        setPinned((prev) => !prev)
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          if ((e.target as HTMLElement).closest('a,button')) return
          e.preventDefault()
          setPinned((prev) => !prev)
        } else if (e.key === 'Escape') {
          setPinned(false)
        }
      }}
      className={`group relative overflow-hidden rounded-2xl border border-stone-200 border-t-4 bg-white shadow-md shadow-stone-950/5 outline-none transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-stone-950/15 focus-visible:ring-2 focus-visible:ring-amber-500 ${accentBorder[accent]} ${className}`}
    >
      {/* Base Card Content */}
      <div
        className={`flex h-full flex-col justify-between p-4 transition-opacity duration-200 sm:p-6 ${
          pinned
            ? 'opacity-0'
            : 'opacity-100 md:group-hover:opacity-0 md:group-focus-within:opacity-0'
        }`}
      >
        <div>{children}</div>
        <div className="mt-3.5 flex items-center justify-between border-t border-stone-100 pt-2.5 text-[10px] font-bold text-stone-500 sm:mt-5 sm:pt-3 sm:text-[11px]">
          <span className="inline-flex items-center gap-1">
            <Info size={12} className="shrink-0 text-emerald-800" />
            <span className="md:hidden">Ketuk detail</span>
            <span className="hidden md:inline">{hintLabel}</span>
          </span>
          <ArrowRight size={12} className="shrink-0 text-amber-700" />
        </div>
      </div>

      {/* 100% Opaque High-Contrast Detail Overlay */}
      <div
        className={`absolute inset-0 z-10 flex flex-col justify-between overflow-y-auto bg-[#0c0a09] p-4 text-white transition-all duration-300 ease-out sm:p-5 ${
          pinned
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0 md:group-hover:pointer-events-auto md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-within:pointer-events-auto md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100'
        }`}
      >
        <div
          className="marawa-rule absolute inset-x-0 top-0 h-1"
          aria-hidden="true"
        />

        {pinned ? (
          <button
            type="button"
            aria-label="Tutup detail kartu"
            onClick={(e) => {
              e.stopPropagation()
              setPinned(false)
            }}
            className="absolute right-2.5 top-2.5 z-20 grid size-7 place-items-center rounded-full bg-white/15 text-white hover:bg-emerald-800 md:hidden"
          >
            <X size={14} />
          </button>
        ) : null}

        <div className="pt-1">
          {detailBadge ? (
            <span className="inline-block rounded-full border border-amber-400/45 bg-amber-400/15 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-amber-300">
              {detailBadge}
            </span>
          ) : null}
          <h4 className="mt-1.5 font-serif text-sm font-bold leading-snug text-white sm:mt-2 sm:text-base">
            {detailTitle}
          </h4>
          <p className="mt-1.5 text-[11px] leading-5 text-stone-200 sm:text-xs">
            {detailText}
          </p>
        </div>

        <div className="mt-3 space-y-2">
          {detailMetrics && detailMetrics.length > 0 ? (
            <div className="grid grid-cols-2 gap-1.5 border-t border-white/15 pt-2">
              {detailMetrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-lg border border-white/10 bg-white/[0.06] px-2 py-1.5"
                >
                  <p className="truncate text-[9px] font-semibold uppercase tracking-wider text-stone-300 sm:text-[10px]">
                    {m.label}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] font-extrabold text-amber-300 sm:text-xs">
                    {m.value}
                  </p>
                </div>
              ))}
            </div>
          ) : null}

          {detailHref ? (
            <Link
              href={detailHref}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-amber-400 px-3 py-2 text-[11px] font-extrabold text-stone-950 transition hover:bg-amber-300 sm:text-xs"
            >
              {detailHrefLabel} <ArrowRight size={13} />
            </Link>
          ) : null}

          {detailAction ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                detailAction.onClick()
                setPinned(false)
              }}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-amber-400 px-3 py-2 text-[11px] font-extrabold text-stone-950 transition hover:bg-amber-300 sm:text-xs"
            >
              {detailAction.label} <ArrowRight size={13} />
            </button>
          ) : null}
        </div>
      </div>
    </article>
  )
}

type HoverExpandBoxProps = {
  children: ReactNode
  detailTitle?: string
  detailText: string
  detailBadge?: string
  dark?: boolean
  className?: string
}

/**
 * Smooth vertical hover/focus/tap expandable box.
 */
export function HoverExpandBox({
  children,
  detailTitle,
  detailText,
  detailBadge,
  dark = false,
  className = '',
}: HoverExpandBoxProps) {
  const [open, setOpen] = useState(false)
  const [hovered, setHovered] = useState(false)
  const expanded = open || hovered

  return (
    <div
      tabIndex={0}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => setOpen((v) => !v)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          setOpen((v) => !v)
        }
      }}
      className={`group cursor-pointer rounded-xl border p-3.5 outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-amber-400 sm:p-4 ${
        dark
          ? 'border-white/15 bg-white/[0.06] hover:border-amber-400/80 hover:bg-white/[0.12]'
          : 'border-stone-200 bg-white hover:border-emerald-800 hover:bg-amber-50/40 hover:shadow-md'
      } ${className}`}
    >
      <div className="flex items-start justify-between gap-2.5">
        <div className="min-w-0 flex-1">{children}</div>
        <ChevronDown
          size={15}
          className={`mt-0.5 shrink-0 transition-transform duration-300 ${
            dark ? 'text-amber-300' : 'text-stone-600 group-hover:text-emerald-800'
          } ${expanded ? 'rotate-180' : ''}`}
        />
      </div>

      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
          expanded
            ? 'grid-rows-[1fr] opacity-100'
            : 'grid-rows-[0fr] opacity-0 group-focus-within:grid-rows-[1fr] group-focus-within:opacity-100'
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div
            className={`mt-2.5 rounded-lg border-l-4 px-3 py-2 text-xs leading-relaxed sm:mt-3 sm:px-3.5 sm:py-2.5 ${
              dark
                ? 'border-amber-400 bg-[#0c0a09] text-stone-100'
                : 'border-emerald-800 bg-[#0c0a09] text-stone-100'
            }`}
          >
            {detailBadge ? (
              <span className="mb-1 inline-block text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                {detailBadge}
              </span>
            ) : null}
            {detailTitle ? (
              <p className="font-bold text-white">{detailTitle}</p>
            ) : null}
            <p className={detailTitle ? 'mt-1 text-stone-200' : 'text-stone-100'}>
              {detailText}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
