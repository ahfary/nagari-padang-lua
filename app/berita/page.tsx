import Image from 'next/image'
import { BarChart3, CalendarDays, Newspaper } from 'lucide-react'
import { getPublicCmsData } from '@/lib/cms-store'

export default async function NewsPage() {
  const { berita: docs, apbNagari } = await getPublicCmsData()

  return (
    <main className="bg-slate-50">
      <section className="bg-emerald-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-5">
          <p className="section-kicker">Informasi publik</p>
          <h1 className="font-serif text-4xl font-bold sm:text-6xl">
            Berita &amp; Transparansi
          </h1>
        </div>
      </section>

      <section className="page-shell">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_.8fr]">
          <div>
            <h2 className="font-serif text-3xl font-bold text-emerald-950">
              Kabar terbaru nagari
            </h2>
            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              {docs.length ? (
                docs.map((doc) => (
                  <article
                    key={doc.id}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                  >
                    {doc.gambar?.url ? (
                      <div className="relative h-44">
                        <Image
                          src={doc.gambar.url}
                          alt={doc.gambar.alt || doc.judul}
                          fill
                          unoptimized
                          className="object-cover"
                          sizes="(max-width:768px) 100vw, 33vw"
                        />
                      </div>
                    ) : (
                      <div className="grid h-44 place-items-center bg-emerald-50 text-emerald-700">
                        <Newspaper size={40} />
                      </div>
                    )}
                    <div className="p-5">
                      <span className="text-[11px] font-black uppercase tracking-wider text-amber-600">
                        {doc.kategori}
                      </span>
                      <h3 className="mt-2 font-serif text-xl font-bold">
                        {doc.judul}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-slate-500">
                        {doc.ringkasan}
                      </p>
                      <p className="mt-4 flex items-center gap-2 text-xs text-slate-400">
                        <CalendarDays size={13} />
                        {doc.tanggalPublikasi
                          ? new Date(doc.tanggalPublikasi).toLocaleDateString(
                              'id-ID',
                            )
                          : 'Terbaru'}
                      </p>
                    </div>
                  </article>
                ))
              ) : (
                <div className="col-span-2 rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-500">
                  Belum ada berita yang diterbitkan. Tambahkan berita melalui
                  Portal Admin.
                </div>
              )}
            </div>
          </div>

          <aside className="rounded-3xl bg-emerald-900 p-7 text-white">
            <BarChart3 className="text-amber-300" />
            <p className="mt-6 text-xs font-black uppercase tracking-widest text-amber-300">
              APBNagari {apbNagari.tahun}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold">
              {apbNagari.totalBelanjaLabel}
            </h2>
            <p className="mt-2 text-sm text-emerald-100/70">
              {apbNagari.deskripsi}
            </p>
            <div className="mt-8 space-y-5">
              {apbNagari.alokasi.map((item) => (
                <div key={item.id}>
                  <div className="mb-2 flex justify-between text-xs">
                    <span>{item.bidang}</span>
                    <b>{item.persentase}%</b>
                  </div>
                  <div className="h-2 rounded-full bg-white/10">
                    <div
                      className="h-2 rounded-full bg-amber-400"
                      style={{
                        width: `${Math.min(100, Math.max(0, item.persentase))}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </main>
  )
}
