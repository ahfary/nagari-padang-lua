import { DataDashboard } from '@/components/data/DataDashboard'
import { getPublicCmsData } from '@/lib/cms-store'

export default async function DataPage() {
  const { jorong, sdgs } = await getPublicCmsData()

  return (
    <main className="bg-slate-50">
      <section className="bg-emerald-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-5">
          <p className="section-kicker">Satu data nagari</p>
          <h1 className="font-serif text-4xl font-bold sm:text-6xl">
            Infografis &amp; Data
          </h1>
          <p className="mt-4 max-w-2xl text-emerald-100/70">
            Ringkasan data kependudukan, wilayah, bantuan sosial, SDGs, dan
            potensi berdasarkan empat jorong.
          </p>
        </div>
      </section>
      <section className="page-shell">
        <DataDashboard jorongList={jorong} sdgs={sdgs} />
      </section>
    </main>
  )
}
