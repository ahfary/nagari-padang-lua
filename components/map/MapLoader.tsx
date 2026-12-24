'use client'

import dynamic from 'next/dynamic'

const NagariMap = dynamic(() => import('./NagariMap'), {
  ssr: false,
  loading: () => (
    <div className="grid h-[680px] place-items-center rounded-2xl border border-stone-200 bg-emerald-950 font-bold text-amber-300">
      Memuat peta interaktif Nagari Padang Lua…
    </div>
  ),
})

export function MapLoader() {
  return <NagariMap />
}
