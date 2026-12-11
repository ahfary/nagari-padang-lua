'use client'

import { useActionState, useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import {
  CheckCircle2,
  KeyRound,
  ShieldCheck,
  Trash2,
  UserPlus,
} from 'lucide-react'
import {
  changePasswordAction,
  createAdminAccountAction,
  deleteAdminAccountAction,
  type ActionState,
} from '@/app/admin/actions'
import type { AdminSession } from '@/lib/auth'
import type { PublicAdminAccount } from '@/lib/cms-types'

const initialState: ActionState = { ok: false, message: '' }

export function AdminUsersPanel({
  session,
  admins,
}: {
  session: AdminSession
  admins: PublicAdminAccount[]
}) {
  const router = useRouter()
  const [deleteFeedback, setDeleteFeedback] = useState<ActionState | null>(null)
  const [isDeleting, startDelete] = useTransition()

  const [pwState, pwAction, pwPending] = useActionState(
    changePasswordAction,
    initialState,
  )
  const [addState, addAction, addPending] = useActionState(
    async (prev: ActionState, formData: FormData) => {
      const res = await createAdminAccountAction(prev, formData)
      if (res.ok) {
        router.refresh()
      }
      return res
    },
    initialState,
  )

  function handleDelete(acc: PublicAdminAccount) {
    if (!window.confirm(`Hapus akun operator "${acc.username}"?`)) return
    startDelete(async () => {
      const fd = new FormData()
      fd.set('id', acc.id)
      const res = await deleteAdminAccountAction(fd)
      setDeleteFeedback(res)
      router.refresh()
    })
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="panel h-fit">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <p className="text-xs font-black uppercase tracking-wider text-amber-600">
              Keamanan Akun Anda
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-emerald-950">
              Ubah Kata Sandi
            </h2>
          </div>
          <KeyRound className="text-emerald-700" size={22} />
        </div>

        <form
          key={pwState.ok ? String(pwState.timestamp) : 'pw-form'}
          action={pwAction}
          className="mt-5 space-y-4"
        >
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
              Kata Sandi Saat Ini
            </label>
            <input
              name="currentPassword"
              type="password"
              required
              autoComplete="current-password"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-700 focus:bg-white"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
              Kata Sandi Baru (Min. 6 Karakter)
            </label>
            <input
              name="newPassword"
              type="password"
              required
              minLength={6}
              autoComplete="new-password"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-700 focus:bg-white"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
              Konfirmasi Kata Sandi Baru
            </label>
            <input
              name="confirmPassword"
              type="password"
              required
              minLength={6}
              autoComplete="new-password"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-700 focus:bg-white"
            />
          </div>

          {pwState.message ? (
            <div
              className={`flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold ${
                pwState.ok
                  ? 'border border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border border-rose-200 bg-rose-50 text-rose-800'
              }`}
            >
              <CheckCircle2 size={15} /> {pwState.message}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={pwPending}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-900 disabled:opacity-60"
          >
            <KeyRound size={16} />
            {pwPending ? 'Memperbarui...' : 'Simpan Kata Sandi Baru'}
          </button>
        </form>
      </section>

      <section className="panel space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <p className="text-xs font-black uppercase tracking-wider text-emerald-800">
              Daftar Operator ({admins.length})
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-emerald-950">
              Manajemen Akses Admin
            </h2>
          </div>
          <ShieldCheck className="text-emerald-700" size={22} />
        </div>

        {deleteFeedback ? (
          <div
            className={`rounded-xl px-4 py-3 text-xs font-semibold ${
              deleteFeedback.ok
                ? 'border border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border border-rose-200 bg-rose-50 text-rose-800'
            }`}
          >
            {deleteFeedback.message}
          </div>
        ) : null}

        <div className="space-y-2.5">
          {admins.map((acc) => (
            <div
              key={acc.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 px-4 py-3"
            >
              <div>
                <p className="text-sm font-bold text-slate-900">
                  {acc.name}{' '}
                  {acc.id === session.userId ? (
                    <span className="ml-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                      Anda
                    </span>
                  ) : null}
                </p>
                <p className="text-xs text-slate-500">
                  @{acc.username} · <b>{acc.role}</b> · sejak {acc.createdAt}
                </p>
              </div>
              {session.role === 'Super Admin' && acc.id !== session.userId ? (
                <button
                  type="button"
                  disabled={isDeleting}
                  onClick={() => handleDelete(acc)}
                  className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-2.5 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-50"
                >
                  <Trash2 size={13} /> Hapus
                </button>
              ) : null}
            </div>
          ))}
        </div>

        {session.role === 'Super Admin' ? (
          <form
            key={addState.ok ? String(addState.timestamp) : 'add-form'}
            action={addAction}
            className="space-y-3 border-t border-slate-100 pt-5"
          >
            <h3 className="flex items-center gap-1.5 text-sm font-bold text-emerald-950">
              <UserPlus size={16} className="text-emerald-700" /> Tambah Operator
              Baru
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                name="name"
                required
                placeholder="Nama Lengkap Operator"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-emerald-700 focus:bg-white"
              />
              <input
                name="username"
                required
                placeholder="Username (cth: operator1)"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-emerald-700 focus:bg-white"
              />
              <select
                name="role"
                defaultValue="Operator"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-emerald-700 focus:bg-white"
              >
                <option value="Operator">Operator</option>
                <option value="Super Admin">Super Admin</option>
              </select>
              <input
                name="password"
                type="password"
                required
                minLength={6}
                placeholder="Kata sandi awal (min. 6)"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-emerald-700 focus:bg-white"
              />
            </div>

            {addState.message ? (
              <p
                className={`text-xs font-semibold ${
                  addState.ok ? 'text-emerald-800' : 'text-rose-700'
                }`}
              >
                {addState.message}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={addPending}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-950 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-800 disabled:opacity-60"
            >
              <UserPlus size={14} />
              {addPending ? 'Menambahkan...' : 'Buat Akun Operator'}
            </button>
          </form>
        ) : (
          <p className="rounded-xl bg-slate-50 p-3 text-xs text-slate-500">
            Penambahan atau penghapusan operator hanya tersedia untuk peran{' '}
            <b>Super Admin</b>.
          </p>
        )}
      </section>
    </div>
  )
}
