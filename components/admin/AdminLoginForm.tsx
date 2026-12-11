'use client'

import { useActionState } from 'react'
import Link from 'next/link'
import { ArrowLeft, KeyRound, LockKeyhole, ShieldCheck, User } from 'lucide-react'
import { loginAdminAction, type ActionState } from '@/app/admin/actions'

const initialState: ActionState = { ok: false, message: '' }

export function AdminLoginForm() {
  const [state, action, pending] = useActionState(
    loginAdminAction,
    initialState,
  )

  return (
    <div className="w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-emerald-950/10">
      <div className="marawa-rule h-1.5" aria-hidden="true" />
      <div className="bg-emerald-950 px-8 py-7 text-white">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/35 bg-amber-300/10 px-3 py-1 text-[11px] font-black uppercase tracking-[0.18em] text-amber-300">
          <ShieldCheck size={14} /> Autentikasi Operator
        </div>
        <h1 className="mt-4 font-serif text-3xl font-bold">
          Masuk CMS Nagari
        </h1>
        <p className="mt-2 text-sm text-emerald-100/70">
          Kelola data Nagari Padang Lua, publikasi berita, APBNagari, dan
          antrean layanan surat.
        </p>
      </div>

      <form action={action} className="space-y-5 p-8">
        <div>
          <label
            htmlFor="username"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600"
          >
            Username Admin
          </label>
          <div className="relative">
            <User
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              id="username"
              name="username"
              type="text"
              required
              autoComplete="username"
              placeholder="admin"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm font-medium text-slate-900 outline-none transition focus:border-emerald-700 focus:bg-white"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="password"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600"
          >
            Kata Sandi
          </label>
          <div className="relative">
            <KeyRound
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              placeholder="••••••••••••"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm font-medium text-slate-900 outline-none transition focus:border-emerald-700 focus:bg-white"
            />
          </div>
        </div>

        {state.message && !state.ok ? (
          <div
            role="alert"
            className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-800"
          >
            {state.message}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={pending}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-800 px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-emerald-900/15 transition hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <LockKeyhole size={16} />
          {pending ? 'Memverifikasi...' : 'Masuk ke Portal Admin'}
        </button>

        <div className="rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4 text-xs text-slate-700">
          <p className="font-bold text-emerald-950">Akun bawaan pengembangan:</p>
          <p className="mt-1 font-mono text-[11px] text-slate-600">
            Username: <b className="text-slate-900">admin</b> · Kata sandi:{' '}
            <b className="text-slate-900">padanglua2025</b>
          </p>
          <p className="mt-1 text-[11px] text-slate-500">
            Ubah kata sandi segera melalui tab <b>Akun Admin</b> setelah masuk.
          </p>
        </div>

        <div className="pt-1 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 transition hover:text-emerald-800"
          >
            <ArrowLeft size={14} /> Kembali ke Beranda Nagari
          </Link>
        </div>
      </form>
    </div>
  )
}
