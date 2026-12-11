'use client'

import { useActionState, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { BarChart3, CheckCircle2, Plus, Save, Target, Trash2 } from 'lucide-react'
import {
  saveApbNagariAction,
  saveSdgsAction,
  type ActionState,
} from '@/app/admin/actions'
import type { ApbNagariData, SdgsData } from '@/lib/cms-types'

const initialState: ActionState = { ok: false, message: '' }

export function BudgetSdgsPanel({
  apbNagari,
  sdgs,
}: {
  apbNagari: ApbNagariData
  sdgs: SdgsData
}) {
  const router = useRouter()
  const [alokasi, setAlokasi] = useState(apbNagari.alokasi)
  const [sdgItems, setSdgItems] = useState(sdgs.items)

  const [apbState, apbAction, apbPending] = useActionState(
    saveApbNagariAction,
    initialState,
  )
  const [sdgState, sdgAction, sdgPending] = useActionState(
    saveSdgsAction,
    initialState,
  )

  useEffect(() => {
    if (
      (apbState.ok && apbState.timestamp) ||
      (sdgState.ok && sdgState.timestamp)
    ) {
      router.refresh()
    }
  }, [apbState.ok, apbState.timestamp, sdgState.ok, sdgState.timestamp, router])

  const totalPersen = alokasi.reduce(
    (sum, item) => sum + (Number(item.persentase) || 0),
    0,
  )

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="panel">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <p className="text-xs font-black uppercase tracking-wider text-amber-600">
              Transparansi Anggaran
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-emerald-950">
              APBNagari
            </h2>
          </div>
          <BarChart3 className="text-emerald-700" size={22} />
        </div>

        <form action={apbAction} className="mt-5 space-y-4">
          <input
            type="hidden"
            name="alokasiJson"
            value={JSON.stringify(alokasi)}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                Tahun Anggaran
              </label>
              <input
                name="tahun"
                type="number"
                required
                defaultValue={apbNagari.tahun}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-700 focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                Total Belanja (Label)
              </label>
              <input
                name="totalBelanjaLabel"
                required
                defaultValue={apbNagari.totalBelanjaLabel}
                placeholder="Rp 2,84 Miliar"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-700 focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
              Ringkasan APBNagari
            </label>
            <textarea
              name="deskripsi"
              rows={2}
              defaultValue={apbNagari.deskripsi}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm outline-none focus:border-emerald-700 focus:bg-white"
            />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-slate-600">
                Alokasi Bidang (Total:{' '}
                <b
                  className={
                    totalPersen === 100 ? 'text-emerald-700' : 'text-amber-600'
                  }
                >
                  {totalPersen}%
                </b>
                )
              </span>
              <button
                type="button"
                onClick={() =>
                  setAlokasi((prev) => [
                    ...prev,
                    {
                      id: `alokasi-${Date.now()}`,
                      bidang: 'Bidang Baru',
                      persentase: 0,
                    },
                  ])
                }
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:border-emerald-700 hover:text-emerald-800"
              >
                <Plus size={12} /> Tambah Bidang
              </button>
            </div>

            <div className="space-y-2">
              {alokasi.map((item, idx) => (
                <div key={item.id} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={item.bidang}
                    onChange={(e) => {
                      const val = e.target.value
                      setAlokasi((prev) =>
                        prev.map((row, i) =>
                          i === idx ? { ...row, bidang: val } : row,
                        ),
                      )
                    }}
                    className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold outline-none focus:border-emerald-700 focus:bg-white"
                  />
                  <div className="flex items-center gap-1">
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={item.persentase}
                      onChange={(e) => {
                        const val = Number(e.target.value)
                        setAlokasi((prev) =>
                          prev.map((row, i) =>
                            i === idx ? { ...row, persentase: val } : row,
                          ),
                        )
                      }}
                      className="w-16 rounded-xl border border-slate-200 bg-slate-50 px-2 py-2 text-center text-xs font-bold outline-none focus:border-emerald-700 focus:bg-white"
                    />
                    <span className="text-xs font-bold text-slate-400">%</span>
                  </div>
                  {alokasi.length > 1 ? (
                    <button
                      type="button"
                      onClick={() =>
                        setAlokasi((prev) => prev.filter((_, i) => i !== idx))
                      }
                      className="rounded-lg border border-rose-200 p-2 text-rose-700 hover:bg-rose-50"
                      title="Hapus bidang"
                    >
                      <Trash2 size={13} />
                    </button>
                  ) : null}
                </div>
              ))}
            </div>
          </div>

          {apbState.message ? (
            <div
              className={`flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold ${
                apbState.ok
                  ? 'border border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border border-rose-200 bg-rose-50 text-rose-800'
              }`}
            >
              <CheckCircle2 size={15} /> {apbState.message}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={apbPending}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-900 disabled:opacity-60"
          >
            <Save size={16} />
            {apbPending ? 'Menyimpan...' : 'Simpan Data APBNagari'}
          </button>
        </form>
      </section>

      <section className="panel">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <p className="text-xs font-black uppercase tracking-wider text-emerald-800">
              Indikator Pembangunan
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-emerald-950">
              Capaian SDGs Nagari
            </h2>
          </div>
          <Target className="text-emerald-700" size={22} />
        </div>

        <form action={sdgAction} className="mt-5 space-y-4">
          <input
            type="hidden"
            name="sdgsJson"
            value={JSON.stringify(sdgItems)}
          />

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
              Skor Indeks SDGs Nagari (0 - 100)
            </label>
            <input
              name="skorUtama"
              type="number"
              step="0.1"
              min={0}
              max={100}
              required
              defaultValue={sdgs.skorUtama}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-bold outline-none focus:border-emerald-700 focus:bg-white"
            />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-slate-600">
                Daftar Tujuan SDGs ({sdgItems.length})
              </span>
              <button
                type="button"
                onClick={() =>
                  setSdgItems((prev) => [
                    ...prev,
                    {
                      id: `sdg-${Date.now()}`,
                      nama: 'Tujuan SDGs Baru',
                      skor: 75,
                    },
                  ])
                }
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:border-emerald-700 hover:text-emerald-800"
              >
                <Plus size={12} /> Tambah Indikator
              </button>
            </div>

            <div className="space-y-2">
              {sdgItems.map((item, idx) => (
                <div key={item.id} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={item.nama}
                    onChange={(e) => {
                      const val = e.target.value
                      setSdgItems((prev) =>
                        prev.map((row, i) =>
                          i === idx ? { ...row, nama: val } : row,
                        ),
                      )
                    }}
                    className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold outline-none focus:border-emerald-700 focus:bg-white"
                  />
                  <div className="flex items-center gap-1">
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={item.skor}
                      onChange={(e) => {
                        const val = Number(e.target.value)
                        setSdgItems((prev) =>
                          prev.map((row, i) =>
                            i === idx ? { ...row, skor: val } : row,
                          ),
                        )
                      }}
                      className="w-16 rounded-xl border border-slate-200 bg-slate-50 px-2 py-2 text-center text-xs font-bold outline-none focus:border-emerald-700 focus:bg-white"
                    />
                    <span className="text-xs font-bold text-slate-400">%</span>
                  </div>
                  {sdgItems.length > 1 ? (
                    <button
                      type="button"
                      onClick={() =>
                        setSdgItems((prev) => prev.filter((_, i) => i !== idx))
                      }
                      className="rounded-lg border border-rose-200 p-2 text-rose-700 hover:bg-rose-50"
                      title="Hapus indikator"
                    >
                      <Trash2 size={13} />
                    </button>
                  ) : null}
                </div>
              ))}
            </div>
          </div>

          {sdgState.message ? (
            <div
              className={`flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold ${
                sdgState.ok
                  ? 'border border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border border-rose-200 bg-rose-50 text-rose-800'
              }`}
            >
              <CheckCircle2 size={15} /> {sdgState.message}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={sdgPending}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-900 disabled:opacity-60"
          >
            <Save size={16} />
            {sdgPending ? 'Menyimpan...' : 'Simpan Data SDGs Nagari'}
          </button>
        </form>
      </section>
    </div>
  )
}
