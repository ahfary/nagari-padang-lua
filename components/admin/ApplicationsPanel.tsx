'use client'

import { useMemo, useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { CheckCircle2, Search, Trash2 } from 'lucide-react'
import {
  deleteApplicationAction,
  updateApplicationStatusAction,
} from '@/app/admin/actions'
import type { ApplicationStatus, ServiceApplication } from '@/lib/cms-types'

const statuses: ApplicationStatus[] = ['Menunggu', 'Diproses', 'Selesai']

const statusBadge: Record<ApplicationStatus, string> = {
  Menunggu: 'bg-amber-100 text-amber-800',
  Diproses: 'bg-blue-100 text-blue-800',
  Selesai: 'bg-emerald-50 text-emerald-800 border border-emerald-200',
}

export function ApplicationsPanel({
  applications,
}: {
  applications: ServiceApplication[]
}) {
  const router = useRouter()
  const [filter, setFilter] = useState<'Semua' | ApplicationStatus>('Semua')
  const [query, setQuery] = useState('')
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(
    null,
  )
  const [isPending, startTransition] = useTransition()

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return applications.filter((item) => {
      const matchStatus = filter === 'Semua' || item.status === filter
      const matchQuery =
        !q ||
        item.kodeTiket.toLowerCase().includes(q) ||
        item.namaPemohon.toLowerCase().includes(q) ||
        item.jenisSurat.toLowerCase().includes(q) ||
        item.jorong.toLowerCase().includes(q)
      return matchStatus && matchQuery
    })
  }, [applications, filter, query])

  function handleStatusChange(kodeTiket: string, status: ApplicationStatus) {
    startTransition(async () => {
      const fd = new FormData()
      fd.set('kodeTiket', kodeTiket)
      fd.set('status', status)
      const res = await updateApplicationStatusAction(fd)
      setFeedback(res)
      router.refresh()
    })
  }

  function handleDelete(kodeTiket: string) {
    if (!window.confirm(`Hapus permohonan dengan tiket ${kodeTiket}?`)) return
    startTransition(async () => {
      const fd = new FormData()
      fd.set('kodeTiket', kodeTiket)
      const res = await deleteApplicationAction(fd)
      setFeedback(res)
      router.refresh()
    })
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 p-5">
        <div>
          <p className="text-xs font-black uppercase tracking-wider text-emerald-800">
            Antrean Pelayanan Warga
          </p>
          <h2 className="mt-1 font-serif text-2xl font-bold text-emerald-950">
            Kelola Permohonan Surat
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search
              size={15}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari tiket, nama, jorong..."
              className="rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs font-medium text-slate-800 outline-none focus:border-emerald-700 focus:bg-white"
            />
          </div>
          {(['Semua', ...statuses] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={`rounded-lg px-3 py-2 text-xs font-bold transition ${
                filter === st
                  ? 'bg-emerald-950 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {feedback ? (
        <div
          className={`flex items-center gap-2 border-b px-5 py-3 text-xs font-semibold ${
            feedback.ok
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : 'border-rose-200 bg-rose-50 text-rose-800'
          }`}
        >
          <CheckCircle2 size={15} /> {feedback.message}
        </div>
      ) : null}

      <div className="overflow-x-auto">
        <table className="w-full min-w-[780px] text-left text-sm">
          <thead className="bg-emerald-950 text-xs uppercase tracking-wider text-white">
            <tr>
              <th className="px-5 py-3.5">Tiket &amp; Tanggal</th>
              <th className="px-5 py-3.5">Pemohon &amp; NIK</th>
              <th className="px-5 py-3.5">Surat &amp; Keperluan</th>
              <th className="px-5 py-3.5">Jorong</th>
              <th className="px-5 py-3.5">Status Proses</th>
              <th className="px-5 py-3.5 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.length ? (
              filtered.map((item) => (
                <tr key={item.kodeTiket} className="hover:bg-amber-50/40">
                  <td className="px-5 py-4 align-top">
                    <p className="font-mono text-xs font-bold text-slate-900">
                      {item.kodeTiket}
                    </p>
                    <p className="mt-1 text-[11px] text-slate-400">
                      {item.tanggalPengajuan}
                    </p>
                  </td>
                  <td className="px-5 py-4 align-top">
                    <p className="font-semibold text-slate-900">
                      {item.namaPemohon}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                      NIK: {item.nik}
                    </p>
                  </td>
                  <td className="max-w-xs px-5 py-4 align-top">
                    <p className="font-semibold text-slate-800">
                      {item.jenisSurat}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      {item.keperluan}
                    </p>
                  </td>
                  <td className="px-5 py-4 align-top text-xs font-semibold text-slate-700">
                    {item.jorong}
                  </td>
                  <td className="px-5 py-4 align-top">
                    <div className="flex flex-col gap-1.5">
                      <span
                        className={`inline-block w-fit rounded-full px-2.5 py-0.5 text-[11px] font-bold ${statusBadge[item.status]}`}
                      >
                        {item.status}
                      </span>
                      <select
                        aria-label={`Ubah status ${item.kodeTiket}`}
                        disabled={isPending}
                        value={item.status}
                        onChange={(e) =>
                          handleStatusChange(
                            item.kodeTiket,
                            e.target.value as ApplicationStatus,
                          )
                        }
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 outline-none focus:border-emerald-700"
                      >
                        {statuses.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-right align-top">
                    <button
                      type="button"
                      disabled={isPending}
                      onClick={() => handleDelete(item.kodeTiket)}
                      title="Hapus permohonan"
                      className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-2.5 py-1.5 text-xs font-bold text-rose-700 transition hover:bg-rose-50 disabled:opacity-50"
                    >
                      <Trash2 size={13} /> Hapus
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="px-5 py-10 text-center text-sm text-slate-500"
                >
                  Tidak ada permohonan surat yang cocok dengan filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}
