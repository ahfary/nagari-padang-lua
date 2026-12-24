import { BarChart3 } from 'lucide-react'
import { DataDashboard } from '@/components/data/DataDashboard'
import { Reveal } from '@/components/ui/Reveal'
import { getPublicCmsData } from '@/lib/cms-store'
import { computeJorongTotals } from '@/lib/cms-types'

export default async function DataPage() {
  const { jorong, sdgs, profile } = await getPublicCmsData()
  const totals = computeJorongTotals(jorong)

  return (
    <main className="animate-page-enter">
      <section className="page-hero page-hero-pattern">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal variant="up" immediate>
            <p className="section-kicker-dark">
              <BarChart3 size={14} /> Satu Data Nagari
            </p>
            <h1 className="font-serif text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Infografis &amp; Statistik Data
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-stone-200">
              Jelajahi data kependudukan, wilayah administratif, bantuan sosial,
              capaian SDGs, dan potensi unggulan di {jorong.length} jorong{' '}
              {profile.namaNagari}.
            </p>
            <div className="mt-7 flex flex-wrap gap-3 text-xs font-extrabold">
              <span className="rounded-full border border-amber-400/40 bg-amber-400/15 px-4 py-1.5 text-amber-300">
                Total Penduduk: {totals.penduduk.toLocaleString('id-ID')} jiwa
              </span>
              <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-white">
                Skor SDGs: {sdgs.skorUtama.toFixed(1).replace('.', ',')}
              </span>
              <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-white">
                Filter Interaktif per Jorong
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="page-shell">
        <DataDashboard
          jorongList={jorong}
          sdgs={sdgs}
          luasWilayah={profile.luasWilayah}
          kepalaKeluarga={profile.kepalaKeluarga}
        />
      </section>
    </main>
  )
}
