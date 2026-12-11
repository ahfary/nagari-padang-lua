import Link from 'next/link'
import {
  ArrowUpRight,
  Building2,
  FileText,
  MapPinned,
  Newspaper,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { listApplications } from '@/lib/services-store'
import { getPublicContent } from '@/lib/public-content'

const statusBadge = {
  Menunggu: 'bg-amber-100 text-amber-800',
  Diproses: 'bg-blue-100 text-blue-800',
  Selesai: 'bg-emerald-50 text-emerald-800',
} as const

export default async function AdminPage() {
  const applications = listApplications()
  const { docs } = await getPublicContent()

  const summary = [
    { label: 'Total Penduduk', value: '6.842', note: '4 jorong aktif', icon: Users },
    {
      label: 'Permohonan Surat',
      value: String(applications.length),
      note: 'Tercatat di sistem layanan',
      icon: FileText,
    },
    {
      label: 'Publikasi Berita',
      value: String(docs.length),
      note: 'Artikel & pengumuman aktif',
      icon: Newspaper,
    },
    {
      label: 'Wilayah Jorong',
      value: '4',
      note: 'Padang Lua I, II, Salimpariak, Bintuangan',
      icon: Building2,
    },
  ] as const

  return (
    <main className="bg-slate-50">
      <section className="bg-emerald-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-5">
          <div className="mb-3 inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-amber-400">
            <ShieldCheck size={15} /> Portal Operator Nagari
          </div>
          <h1 className="font-serif text-4xl font-bold sm:text-6xl">
            Portal Admin Nagari
          </h1>
          <p className="mt-4 max-w-2xl text-emerald-100/70">
            Ringkasan operasional layanan surat, publikasi informasi, dan data
            wilayah Nagari Padang Lua.
          </p>
        </div>
      </section>

      <section className="page-shell space-y-8">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {summary.map(({ label, value, note, icon: Icon }) => (
            <article key={label} className="panel">
              <Icon className="text-emerald-700" size={21} />
              <p className="mt-5 text-sm font-semibold text-slate-500">
                {label}
              </p>
              <p className="mt-1 text-3xl font-black text-slate-900">{value}</p>
              <p className="mt-2 text-xs text-slate-400">{note}</p>
            </article>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.35fr_.65fr]">
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-200 p-5">
              <div>
                <p className="text-xs font-black uppercase tracking-wider text-emerald-800">
                  Antrean Layanan
                </p>
                <h2 className="mt-1 font-serif text-2xl font-bold text-emerald-950">
                  Permohonan Surat Terbaru
                </h2>
              </div>
              <Link
                href="/layanan"
                className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 hover:underline"
              >
                Buka Layanan <ArrowUpRight size={14} />
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead className="bg-emerald-950 text-xs uppercase tracking-wider text-white">
                  <tr>
                    <th className="px-5 py-3.5">Tiket</th>
                    <th className="px-5 py-3.5">Pemohon</th>
                    <th className="px-5 py-3.5">Jenis Surat</th>
                    <th className="px-5 py-3.5">Jorong</th>
                    <th className="px-5 py-3.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {applications.map((item) => (
                    <tr key={item.kodeTiket} className="hover:bg-amber-50/50">
                      <td className="px-5 py-3.5 font-mono text-xs font-bold text-slate-800">
                        {item.kodeTiket}
                      </td>
                      <td className="px-5 py-3.5 font-semibold text-slate-900">
                        {item.namaPemohon}
                      </td>
                      <td className="px-5 py-3.5 text-slate-600">
                        {item.jenisSurat}
                      </td>
                      <td className="px-5 py-3.5 text-slate-600">
                        {item.jorong}
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${statusBadge[item.status]}`}
                        >
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <aside className="space-y-4">
            <div className="panel space-y-3">
              <h2 className="font-serif text-xl font-bold text-emerald-950">
                Pintasan Modul
              </h2>
              <Link
                href="/peta"
                className="flex items-center justify-between rounded-xl border border-slate-200 p-4 text-sm font-bold text-slate-800 transition hover:border-emerald-300 hover:bg-emerald-50/50"
              >
                <span className="flex items-center gap-2">
                  <MapPinned size={16} className="text-emerald-700" /> WebGIS
                  Rumah
                </span>
                <ArrowUpRight size={15} className="text-amber-600" />
              </Link>
              <Link
                href="/data"
                className="flex items-center justify-between rounded-xl border border-slate-200 p-4 text-sm font-bold text-slate-800 transition hover:border-emerald-300 hover:bg-emerald-50/50"
              >
                <span className="flex items-center gap-2">
                  <Users size={16} className="text-emerald-700" /> Infografis
                  &amp; SDGs
                </span>
                <ArrowUpRight size={15} className="text-amber-600" />
              </Link>
              <Link
                href="/berita"
                className="flex items-center justify-between rounded-xl border border-slate-200 p-4 text-sm font-bold text-slate-800 transition hover:border-emerald-300 hover:bg-emerald-50/50"
              >
                <span className="flex items-center gap-2">
                  <Newspaper size={16} className="text-emerald-700" /> Berita
                  &amp; APBNagari
                </span>
                <ArrowUpRight size={15} className="text-amber-600" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </main>
  )
}
