'use client'

import dynamic from 'next/dynamic'

const NagariMap = dynamic(() => import('./NagariMap'), {
  ssr: false,
  loading: () => (
    <div className="grid h-[680px] place-items-center rounded-2xl bg-emerald-50 font-bold text-emerald-800">
      Memuat peta nagari…
    </div>
  ),
})

export function MapLoader() {
  return <NagariMap />
}
