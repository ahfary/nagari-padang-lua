'use client'

import { useState, type ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronDown, Info } from 'lucide-react'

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

const accentBorder: Record<NonNullable<HoverOverlayCardProps['accent']>, string> = {
  crimson: 'border-t-emerald-800 hover:border-emerald-800',
  gold: 'border-t-amber-500 hover:border-amber-500',
  obsidian: 'border-t-stone-950 hover:border-stone-950',
}

/**
 * High-contrast interactive card that glides open a 100% opaque obsidian-and-gold
 * detail drawer on hover, keyboard focus, or tap (touch devices) with zero bleed-through
 * and zero layout shift.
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
      className={`group relative overflow-hidden rounded-2xl border border-stone-200 border-t-4 bg-white shadow-md shadow-stone-950/5 outline-none transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-stone-950/15 focus-visible:ring-2 focus-visible:ring-amber-500 ${accentBorder[accent]} ${className}`}
    >
      {/* Base Card Content (fades cleanly to 0 on hover so nothing bleeds through) */}
      <div
        className={`flex h-full flex-col justify-between p-6 transition-opacity duration-200 ${
          pinned
            ? 'opacity-0'
            : 'opacity-100 group-hover:opacity-0 group-focus-within:opacity-0'
        }`}
      >
        <div>{children}</div>
        <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-3 text-[11px] font-bold text-stone-500">
          <span className="inline-flex items-center gap-1.5">
            <Info size={13} className="text-emerald-800" />
            {hintLabel}
          </span>
          <ArrowRight size={13} className="text-amber-700" />
        </div>
      </div>

      {/* 100% Opaque High-Contrast Detail Overlay */}
      <div
        className={`absolute inset-0 z-10 flex flex-col justify-between overflow-y-auto bg-[#0c0a09] p-5 text-white transition-all duration-300 ease-out ${
          pinned
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100'
        }`}
      >
        <div className="marawa-rule absolute inset-x-0 top-0 h-1" aria-hidden="true" />
        <div className="pt-1">
          {detailBadge ? (
            <span className="inline-block rounded-full border border-amber-400/45 bg-amber-400/15 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-amber-300">
              {detailBadge}
            </span>
          ) : null}
          <h4 className="mt-2 font-serif text-base font-bold leading-snug text-white">
            {detailTitle}
          </h4>
          <p className="mt-1.5 text-xs leading-5 text-stone-200">
            {detailText}
          </p>
        </div>

        <div className="mt-3 space-y-2.5">
          {detailMetrics && detailMetrics.length > 0 ? (
            <div className="grid grid-cols-2 gap-1.5 border-t border-white/15 pt-2.5">
              {detailMetrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-lg border border-white/10 bg-white/[0.06] px-2.5 py-1.5"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-stone-300">
                    {m.label}
                  </p>
                  <p className="mt-0.5 truncate text-xs font-extrabold text-amber-300">
                    {m.value}
                  </p>
                </div>
              ))}
            </div>
          ) : null}

          {detailHref ? (
            <Link
              href={detailHref}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-amber-400 px-3 py-2 text-xs font-extrabold text-stone-950 transition hover:bg-amber-300"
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
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-amber-400 px-3 py-2 text-xs font-extrabold text-stone-950 transition hover:bg-amber-300"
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
 * Smooth vertical hover/focus/tap expandable box with proper min-h-0 grid transition
 * so text never clips or renders blank.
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
      className={`group cursor-pointer rounded-xl border p-4 outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-amber-400 ${
        dark
          ? 'border-white/15 bg-white/[0.06] hover:border-amber-400/80 hover:bg-white/[0.12]'
          : 'border-stone-200 bg-white hover:border-emerald-800 hover:bg-amber-50/40 hover:shadow-md'
      } ${className}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">{children}</div>
        <ChevronDown
          size={16}
          className={`mt-1 shrink-0 transition-transform duration-300 ${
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
            className={`mt-3 rounded-lg border-l-4 px-3.5 py-2.5 text-xs leading-relaxed ${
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
