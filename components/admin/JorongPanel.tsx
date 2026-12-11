'use client'

import { useActionState, useEffect, useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Building2, CheckCircle2, Plus, Save, Trash2 } from 'lucide-react'
import {
  deleteJorongAction,
  saveJorongAction,
  type ActionState,
} from '@/app/admin/actions'
import { computeJorongTotals, type JorongRecord } from '@/lib/cms-types'

const initialState: ActionState = { ok: false, message: '' }

function JorongRowForm({
  item,
  canDelete,
  onSaved,
}: {
  item?: JorongRecord
  canDelete: boolean
  onSaved: () => void
}) {
  const [state, action, pending] = useActionState(
    saveJorongAction,
    initialState,
  )
  const [isDeleting, startDelete] = useTransition()
  const [deleteMsg, setDeleteMsg] = useState<string | null>(null)

  useEffect(() => {
    if (state.ok && state.timestamp) {
      onSaved()
    }
  }, [state.ok, state.timestamp, onSaved])

  function handleDelete() {
    if (!item) return
    if (!window.confirm(`Hapus data Jorong ${item.nama}?`)) return
    startDelete(async () => {
      const fd = new FormData()
      fd.set('id', item.id)
      const res = await deleteJorongAction(fd)
      setDeleteMsg(res.message)
      if (res.ok) onSaved()
    })
  }

  const totalJiwa = item ? item.lakiLaki + item.perempuan : 0

  return (
    <form
      action={action}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <input type="hidden" name="id" value={item?.id ?? ''} />
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <Building2 size={18} className="text-emerald-700" />
          <h3 className="font-serif text-lg font-bold text-emerald-950">
            {item ? item.nama : 'Tambah Jorong Baru'}
          </h3>
          {item ? (
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
              {totalJiwa.toLocaleString('id-ID')} jiwa
            </span>
          ) : null}
        </div>
        {item && canDelete ? (
          <button
            type="button"
            disabled={isDeleting}
            onClick={handleDelete}
            className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-2.5 py-1 text-xs font-bold text-rose-700 hover:bg-rose-50"
          >
            <Trash2 size={13} /> Hapus
          </button>
        ) : null}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
        <div className="lg:col-span-2">
          <label className="mb-1 block text-[11px] font-bold uppercase text-slate-500">
            Nama Jorong
          </label>
          <input
            name="nama"
            required
            defaultValue={item?.nama ?? ''}
            placeholder="Nama Jorong"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-emerald-700 focus:bg-white"
          />
        </div>
        <div className="lg:col-span-2">
          <label className="mb-1 block text-[11px] font-bold uppercase text-slate-500">
            Kepala Jorong
          </label>
          <input
            name="kepalaJorong"
            required
            defaultValue={item?.kepalaJorong ?? ''}
            placeholder="Nama Kepala Jorong"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-emerald-700 focus:bg-white"
          />
        </div>
        <div>
          <label className="mb-1 block text-[11px] font-bold uppercase text-slate-500">
            Laki-laki
          </label>
          <input
            name="lakiLaki"
            type="number"
            min={0}
            required
            defaultValue={item?.lakiLaki ?? 0}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-emerald-700 focus:bg-white"
          />
        </div>
        <div>
          <label className="mb-1 block text-[11px] font-bold uppercase text-slate-500">
            Perempuan
          </label>
          <input
            name="perempuan"
            type="number"
            min={0}
            required
            defaultValue={item?.perempuan ?? 0}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-emerald-700 focus:bg-white"
          />
        </div>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-4">
        <div>
          <label className="mb-1 block text-[11px] font-bold uppercase text-slate-500">
            Rumah Layak (RLH)
          </label>
          <input
            name="rlh"
            type="number"
            min={0}
            required
            defaultValue={item?.rlh ?? 0}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-emerald-700 focus:bg-white"
          />
        </div>
        <div>
          <label className="mb-1 block text-[11px] font-bold uppercase text-slate-500">
            Rumah Tdk Layak (RTLH)
          </label>
          <input
            name="rtlh"
            type="number"
            min={0}
            required
            defaultValue={item?.rtlh ?? 0}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-emerald-700 focus:bg-white"
          />
        </div>
        <div>
          <label className="mb-1 block text-[11px] font-bold uppercase text-slate-500">
            Penerima PKH
          </label>
          <input
            name="pkh"
            type="number"
            min={0}
            required
            defaultValue={item?.pkh ?? 0}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-emerald-700 focus:bg-white"
          />
        </div>
        <div className="flex items-end">
          <button
            type="submit"
            disabled={pending}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-800 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-900 disabled:opacity-60"
          >
            {item ? <Save size={14} /> : <Plus size={14} />}
            {pending
              ? 'Menyimpan...'
              : item
                ? 'Simpan Jorong'
                : 'Tambah Jorong'}
          </button>
        </div>
      </div>

      {state.message || deleteMsg ? (
        <p
          className={`mt-3 flex items-center gap-1.5 text-xs font-semibold ${
            state.ok ? 'text-emerald-800' : 'text-rose-700'
          }`}
        >
          <CheckCircle2 size={14} /> {deleteMsg || state.message}
        </p>
      ) : null}
    </form>
  )
}

export function JorongPanel({ jorongList }: { jorongList: JorongRecord[] }) {
  const router = useRouter()
  const [showAdd, setShowAdd] = useState(false)
  const totals = computeJorongTotals(jorongList)

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-emerald-950 p-5 text-white">
        <div className="flex flex-wrap gap-6 text-xs">
          <div>
            <p className="text-emerald-100/60">Total Penduduk</p>
            <p className="mt-1 text-xl font-black text-amber-300">
              {totals.penduduk.toLocaleString('id-ID')} jiwa
            </p>
          </div>
          <div>
            <p className="text-emerald-100/60">Laki-laki / Perempuan</p>
            <p className="mt-1 text-lg font-bold">
              {totals.lakiLaki.toLocaleString('id-ID')} /{' '}
              {totals.perempuan.toLocaleString('id-ID')}
            </p>
          </div>
          <div>
            <p className="text-emerald-100/60">RLH / RTLH</p>
            <p className="mt-1 text-lg font-bold">
              {totals.rlh.toLocaleString('id-ID')} /{' '}
              {totals.rtlh.toLocaleString('id-ID')}
            </p>
          </div>
          <div>
            <p className="text-emerald-100/60">Total PKH</p>
            <p className="mt-1 text-lg font-bold">
              {totals.pkh.toLocaleString('id-ID')} KK
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowAdd((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-bold text-emerald-950 transition hover:bg-amber-300"
        >
          <Plus size={15} /> {showAdd ? 'Tutup Form' : 'Tambah Jorong'}
        </button>
      </div>

      {showAdd ? (
        <JorongRowForm
          canDelete={false}
          onSaved={() => {
            setShowAdd(false)
            router.refresh()
          }}
        />
      ) : null}

      <div className="space-y-4">
        {jorongList.map((item) => (
          <JorongRowForm
            key={item.id}
            item={item}
            canDelete={jorongList.length > 1}
            onSaved={() => router.refresh()}
          />
        ))}
      </div>
    </div>
  )
}
