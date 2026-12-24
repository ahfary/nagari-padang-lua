'use client'

import { useMemo, useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { CheckCircle2, MessageSquareText, Trash2 } from 'lucide-react'
import {
  deleteReportAction,
  updateReportStatusAction,
} from '@/app/admin/actions'
import type { CitizenReport, ReportStatus } from '@/lib/cms-types'

const statuses: ReportStatus[] = ['Diterima', 'Ditindaklanjuti', 'Selesai']

const statusBadge: Record<ReportStatus, string> = {
  Diterima: 'bg-amber-100 text-amber-900',
  Ditindaklanjuti: 'bg-blue-100 text-blue-900',
  Selesai: 'bg-emerald-50 text-emerald-900 border border-emerald-200',
}

export function ReportsPanel({ reports }: { reports: CitizenReport[] }) {
  const router = useRouter()
  const [filter, setFilter] = useState<'Semua' | ReportStatus>('Semua')
  const [feedback, setFeedback] = useState<{
    ok: boolean
    message: string
  } | null>(null)
  const [isPending, startTransition] = useTransition()

  const filtered = useMemo(
    () =>
      filter === 'Semua'
        ? reports
        : reports.filter((r) => r.status === filter),
    [reports, filter],
  )

  function handleStatusChange(kodeLaporan: string, status: ReportStatus) {
    startTransition(async () => {
      const fd = new FormData()
      fd.set('kodeLaporan', kodeLaporan)
      fd.set('status', status)
      const res = await updateReportStatusAction(fd)
      setFeedback(res)
      router.refresh()
    })
  }

  function handleDelete(kodeLaporan: string) {
    if (!window.confirm(`Hapus laporan aspirasi ${kodeLaporan}?`)) return
    startTransition(async () => {
      const fd = new FormData()
      fd.set('kodeLaporan', kodeLaporan)
      const res = await deleteReportAction(fd)
      setFeedback(res)
      router.refresh()
    })
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 p-5">
        <div>
          <p className="text-xs font-black uppercase tracking-wider text-emerald-800">
            Partisipasi Masyarakat ({reports.length})
          </p>
          <h2 className="mt-1 font-serif text-2xl font-bold text-stone-950">
            Aspirasi &amp; Pengaduan Warga
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['Semua', ...statuses] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={`rounded-lg px-3 py-2 text-xs font-bold transition ${
                filter === st
                  ? 'bg-emerald-950 text-amber-300'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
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

      <div className="divide-y divide-stone-100 p-5">
        {filtered.length ? (
          filtered.map((item) => (
            <article
              key={item.kodeLaporan}
              className="flex flex-wrap items-start justify-between gap-4 py-4 first:pt-0 last:pb-0"
            >
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold text-stone-900">
                    {item.kodeLaporan}
                  </span>
                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-amber-900">
                    {item.kategori}
                  </span>
                  <span className="text-xs font-semibold text-stone-500">
                    {item.jorong} · {item.tanggal}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${statusBadge[item.status]}`}
                  >
                    {item.status}
                  </span>
                </div>
                <p className="mt-2 text-sm font-bold text-stone-950">
                  Pelapor: {item.namaPelapor}
                </p>
                <p className="mt-1 text-sm leading-6 text-stone-700">
                  {item.pesan}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <select
                  aria-label={`Ubah status ${item.kodeLaporan}`}
                  disabled={isPending}
                  value={item.status}
                  onChange={(e) =>
                    handleStatusChange(
                      item.kodeLaporan,
                      e.target.value as ReportStatus,
                    )
                  }
                  className="rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-bold text-stone-900 outline-none focus:border-emerald-800"
                >
                  {statuses.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  disabled={isPending}
                  onClick={() => handleDelete(item.kodeLaporan)}
                  className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-2.5 py-1.5 text-xs font-bold text-rose-700 transition hover:bg-rose-50"
                >
                  <Trash2 size={13} /> Hapus
                </button>
              </div>
            </article>
          ))
        ) : (
          <div className="py-10 text-center text-sm text-stone-500">
            <MessageSquareText className="mx-auto mb-2 text-stone-400" />
            Belum ada laporan aspirasi pada filter ini.
          </div>
        )}
      </div>
    </section>
  )
}
