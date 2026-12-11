'use client'

import { useActionState } from 'react'
import { Search, Send } from 'lucide-react'
import {
  submitApplication,
  trackApplication,
  type ServiceResult,
} from '@/app/layanan/actions'

const initial: ServiceResult = { ok: false, message: '' }

export function ServiceForms() {
  const [submitState, submitAction, submitPending] = useActionState(
    submitApplication,
    initial,
  )
  const [trackState, trackAction, trackPending] = useActionState(
    trackApplication,
    initial,
  )

  const input =
    'mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100'

  return (
    <div className="grid gap-6 lg:grid-cols-[1.25fr_.75fr]">
      <form action={submitAction} className="panel p-6 sm:p-8">
        <h2 className="font-serif text-2xl font-bold text-emerald-950">
          Formulir Pengajuan Surat
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Isi data sesuai dokumen kependudukan. Operator akan memverifikasi
          permohonan Anda.
        </p>
        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          <label className="text-sm font-bold text-slate-700">
            Nama lengkap
            <input
              required
              name="nama"
              className={input}
              placeholder="Nama sesuai KTP"
            />
          </label>
          <label className="text-sm font-bold text-slate-700">
            NIK
            <input
              required
              name="nik"
              pattern="\d{16}"
              maxLength={16}
              inputMode="numeric"
              className={input}
              placeholder="16 digit NIK"
            />
          </label>
          <label className="text-sm font-bold text-slate-700">
            Jorong
            <select required name="jorong" className={input}>
              <option value="">Pilih jorong</option>
              {['Padang Lua I', 'Padang Lua II', 'Salimpariak', 'Bintuangan'].map(
                (x) => (
                  <option key={x}>{x}</option>
                ),
              )}
            </select>
          </label>
          <label className="text-sm font-bold text-slate-700">
            Jenis surat
            <select required name="jenisSurat" className={input}>
              <option value="">Pilih jenis surat</option>
              {[
                'Surat Keterangan Domisili',
                'SKTM',
                'Surat Keterangan Usaha',
                'Pengantar KTP/KK',
              ].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-bold text-slate-700 sm:col-span-2">
            Keperluan
            <textarea
              required
              name="keperluan"
              rows={4}
              className={input}
              placeholder="Jelaskan keperluan pengajuan…"
            />
          </label>
        </div>

        {submitState.message && (
          <p
            className={`mt-5 rounded-xl p-4 text-sm font-semibold ${
              submitState.ok
                ? 'bg-emerald-50 text-emerald-800'
                : 'bg-rose-50 text-rose-800'
            }`}
          >
            {submitState.message}
            {submitState.ticket && (
              <b className="mt-1 block text-lg">{submitState.ticket}</b>
            )}
          </p>
        )}

        <button
          disabled={submitPending}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 font-bold text-white transition hover:bg-emerald-700 disabled:opacity-50"
        >
          <Send size={17} />
          {submitPending ? 'Mengirim…' : 'Kirim Permohonan'}
        </button>
      </form>

      <div className="space-y-6">
        <form
          action={trackAction}
          className="rounded-2xl bg-emerald-950 p-6 text-white sm:p-8"
        >
          <Search className="text-amber-300" />
          <h2 className="mt-5 font-serif text-2xl font-bold">
            Lacak Permohonan
          </h2>
          <label className="mt-6 block text-sm font-bold">
            Kode tiket
            <input
              required
              name="ticket"
              className={`${input} text-slate-900`}
              placeholder="PL-2025-A1B2C3"
            />
          </label>
          <label className="mt-4 block text-sm font-bold">
            NIK
            <input
              required
              name="nik"
              pattern="\d{16}"
              maxLength={16}
              inputMode="numeric"
              className={`${input} text-slate-900`}
              placeholder="16 digit NIK"
            />
          </label>
          <button
            disabled={trackPending}
            className="mt-5 w-full rounded-xl bg-amber-400 py-3 font-bold text-emerald-950 transition hover:bg-amber-300 disabled:opacity-50"
          >
            {trackPending ? 'Mencari…' : 'Lacak Status'}
          </button>
          {trackState.message && (
            <div className="mt-4 rounded-xl bg-white/10 p-4 text-sm">
              {trackState.message}
              {trackState.status && (
                <b className="mt-2 block text-amber-300">
                  Status: {trackState.status}
                </b>
              )}
            </div>
          )}
        </form>

        <div className="panel">
          <h3 className="font-bold">Persyaratan umum</h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-600">
            <li>Fotokopi KTP dan KK</li>
            <li>Dokumen pendukung sesuai jenis surat</li>
            <li>Data pemohon aktif di Nagari Padang Lua</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
