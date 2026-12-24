import { Newspaper } from 'lucide-react'
import { getPublicCmsData } from '@/lib/cms-store'
import { BeritaExplorer } from '@/components/berita/BeritaExplorer'
import { Reveal } from '@/components/ui/Reveal'

export default async function NewsPage() {
  const { berita: docs, apbNagari } = await getPublicCmsData()

  return (
    <main className="animate-page-enter">
      <section className="page-hero page-hero-pattern">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal variant="up" immediate>
            <p className="section-kicker-dark">
              <Newspaper size={14} /> Informasi Publik &amp; Anggaran
            </p>
            <h1 className="font-serif text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Berita &amp; Transparansi
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-stone-200">
              Ikuti perkembangan pembangunan, kegiatan masyarakat empat jorong,
              pengumuman resmi, serta keterbukaan alokasi APBNagari Padang Lua.
            </p>
            <div className="mt-7 flex flex-wrap gap-3 text-xs font-extrabold">
              <span className="rounded-full border border-amber-400/40 bg-amber-400/15 px-4 py-1.5 text-amber-300">
                {docs.length} Publikasi Aktif
              </span>
              <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-white">
                APBNagari {apbNagari.tahun}: {apbNagari.totalBelanjaLabel}
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="page-shell">
        <BeritaExplorer docs={docs} apbNagari={apbNagari} />
      </section>
    </main>
  )
}
