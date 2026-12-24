'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Clock, Megaphone } from 'lucide-react'

type TickerItem = {
  id: string
  label: string
  category: string
  href: string
}

export function AnnouncementTicker({ items }: { items: TickerItem[] }) {
  const [nowText, setNowText] = useState('')

  useEffect(() => {
    const updateClock = () => {
      const now = new Date()
      const dateStr = now.toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
      const timeStr = now.toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      })
      setNowText(`${dateStr} · ${timeStr} WIB`)
    }
    updateClock()
    const id = window.setInterval(updateClock, 1000)
    return () => window.clearInterval(id)
  }, [])

  const feed = items.length
    ? items
    : [
        {
          id: 'welcome',
          category: 'Informasi',
          label:
            'Selamat datang di Portal Resmi Pemerintah Nagari Padang Lua, Kecamatan Banuhampu, Kabupaten Agam.',
          href: '/profil',
        },
      ]

  const doubled = [...feed, ...feed]

  return (
    <div
      role="status"
      aria-label="Informasi Nagari berjalan"
      className="relative z-20 border-y border-amber-400/35 bg-[#120e0d] text-white shadow-md"
    >
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2.5 sm:px-5">
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-emerald-800 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-sm">
          <Megaphone size={13} className="text-amber-300" />
          <span className="hidden sm:inline">Informasi Nagari</span>
          <span className="sm:hidden">Info</span>
        </span>

        <div className="group relative min-w-0 flex-1 overflow-hidden">
          <div className="animate-ticker flex w-max items-center gap-10 whitespace-nowrap group-hover:[animation-play-state:paused]">
            {doubled.map((item, idx) => (
              <Link
                key={`${item.id}-${idx}`}
                href={item.href}
                className="inline-flex items-center gap-2 text-xs font-semibold text-stone-100 transition hover:text-amber-300"
              >
                <span className="rounded bg-amber-400/20 px-1.5 py-0.5 text-[10px] font-extrabold uppercase text-amber-300">
                  {item.category}
                </span>
                <span>{item.label}</span>
                <span className="ml-4 text-amber-400/60" aria-hidden="true">
                  ◆
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="hidden shrink-0 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-bold text-amber-200 lg:inline-flex">
          <Clock size={12} className="text-amber-400" />
          <span className="tabular-nums">
            {nowText || 'Waktu Indonesia Barat (WIB)'}
          </span>
        </div>
      </div>
    </div>
  )
}
