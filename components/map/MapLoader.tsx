'use client'

import dynamic from 'next/dynamic'

const NagariMap = dynamic(() => import('./NagariMap'), {
  ssr: false,
  loading: () => (
    <div className="grid h-[430px] place-items-center rounded-2xl border border-stone-200 bg-emerald-950 text-sm font-bold text-amber-300 sm:h-[560px] lg:h-[680px]">
      Memuat peta interaktif Nagari Padang Lua…
    </div>
  ),
})

export function MapLoader() {
  return <NagariMap />
}
