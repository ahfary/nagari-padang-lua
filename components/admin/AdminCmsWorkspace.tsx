'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowUpRight,
  BarChart3,
  Building2,
  FileText,
  Landmark,
  LogOut,
  MapPinned,
  MessageSquareText,
  Newspaper,
  ShieldCheck,
  Users,
  WalletCards,
} from 'lucide-react'
import { logoutAdminAction } from '@/app/admin/actions'
import type { AdminSession } from '@/lib/auth'
import { computeJorongTotals, type AdminDashboardData } from '@/lib/cms-types'
import { ApplicationsPanel } from './ApplicationsPanel'
import { ReportsPanel } from './ReportsPanel'
import { BeritaPanel } from './BeritaPanel'
import { ProfilePanel } from './ProfilePanel'
import { JorongPanel } from './JorongPanel'
import { BudgetSdgsPanel } from './BudgetSdgsPanel'
import { AdminUsersPanel } from './AdminUsersPanel'

type TabId =
  | 'layanan'
  | 'aspirasi'
  | 'berita'
  | 'profil'
  | 'jorong'
  | 'anggaran'
  | 'akun'

const navTabs: { id: TabId; label: string; icon: typeof FileText }[] = [
  { id: 'layanan', label: 'Layanan Surat', icon: FileText },
  { id: 'aspirasi', label: 'Aspirasi Warga', icon: MessageSquareText },
  { id: 'berita', label: 'Berita & Konten', icon: Newspaper },
  { id: 'profil', label: 'Profil Nagari', icon: Landmark },
  { id: 'jorong', label: 'Data Jorong', icon: Building2 },
  { id: 'anggaran', label: 'APBNagari & SDGs', icon: BarChart3 },
  { id: 'akun', label: 'Akun Admin', icon: ShieldCheck },
]

export function AdminCmsWorkspace({
  session,
  data,
}: {
  session: AdminSession
  data: AdminDashboardData
}) {
  const [activeTab, setActiveTab] = useState<TabId>('layanan')
  const totals = computeJorongTotals(data.jorong)
  const pendingCount = data.applications.filter(
    (item) => item.status === 'Menunggu',
  ).length

  const summary = [
    {
      label: 'Total Penduduk',
      value: totals.penduduk.toLocaleString('id-ID'),
      note: `${data.jorong.length} jorong · ${data.profile.kepalaKeluarga.toLocaleString('id-ID')} KK`,
      icon: Users,
    },
    {
      label: 'Permohonan Surat',
      value: String(data.applications.length),
      note: `${pendingCount} menunggu verifikasi`,
      icon: FileText,
    },
    {
      label: 'Publikasi Berita',
      value: String(data.berita.length),
      note: 'Artikel & pengumuman aktif',
      icon: Newspaper,
    },
    {
      label: `APBNagari ${data.apbNagari.tahun}`,
      value: data.apbNagari.totalBelanjaLabel,
      note: `Indeks SDGs ${data.sdgs.skorUtama.toFixed(1).replace('.', ',')}`,
      icon: WalletCards,
    },
  ]

  return (
    <main className="animate-page-enter bg-[#f6f3ec]">
      <section className="page-hero-pattern bg-emerald-950 py-14 text-white">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-amber-400">
                <ShieldCheck size={15} /> Sistem Manajemen Konten (CMS) Nagari
              </div>
              <h1 className="font-serif text-4xl font-bold sm:text-5xl">
                Portal Admin {data.profile.namaNagari}
              </h1>
              <p className="mt-3 max-w-2xl text-sm text-stone-200">
                Perbarui profil nagari, data kependudukan per jorong, berita,
                APBNagari, SDGs, serta status permohonan surat warga secara
                langsung.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 backdrop-blur">
              <div className="text-right">
                <p className="text-sm font-bold text-white">{session.name}</p>
                <p className="text-[11px] text-amber-300">
                  @{session.username} · {session.role}
                </p>
              </div>
              <Link
                href="/"
                className="inline-flex items-center gap-1 rounded-xl border border-white/25 px-3 py-2 text-xs font-bold text-white transition hover:bg-white/15"
              >
                Lihat Web <ArrowUpRight size={14} />
              </Link>
              <form action={logoutAdminAction}>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-bold text-emerald-950 transition hover:bg-amber-300"
                >
                  <LogOut size={14} /> Keluar
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-7 px-5 py-10">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {summary.map(({ label, value, note, icon: Icon }) => (
            <article key={label} className="panel">
              <Icon className="text-emerald-700" size={21} />
              <p className="mt-4 text-sm font-semibold text-slate-500">
                {label}
              </p>
              <p className="mt-1 text-2xl font-black text-slate-900">{value}</p>
              <p className="mt-1.5 text-xs text-slate-400">{note}</p>
            </article>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
          <nav
            aria-label="Modul CMS Admin"
            className="flex flex-wrap gap-1.5"
          >
            {navTabs.map(({ id, label, icon: Icon }) => {
              const active = activeTab === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                    active
                      ? 'bg-emerald-800 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-emerald-50 hover:text-emerald-900'
                  }`}
                >
                  <Icon size={15} />
                  {label}
                </button>
              )
            })}
          </nav>

          <div className="hidden items-center gap-2 pr-2 lg:flex">
            <Link
              href="/peta"
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold text-slate-500 hover:text-emerald-800"
            >
              <MapPinned size={13} /> WebGIS
            </Link>
            <Link
              href="/data"
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold text-slate-500 hover:text-emerald-800"
            >
              Infografis <ArrowUpRight size={13} />
            </Link>
            <Link
              href="/berita"
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold text-slate-500 hover:text-emerald-800"
            >
              Berita <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>

        {activeTab === 'layanan' ? (
          <ApplicationsPanel applications={data.applications} />
        ) : null}
        {activeTab === 'aspirasi' ? (
          <ReportsPanel reports={data.reports} />
        ) : null}
        {activeTab === 'berita' ? <BeritaPanel docs={data.berita} /> : null}
        {activeTab === 'profil' ? (
          <ProfilePanel profile={data.profile} />
        ) : null}
        {activeTab === 'jorong' ? (
          <JorongPanel jorongList={data.jorong} />
        ) : null}
        {activeTab === 'anggaran' ? (
          <BudgetSdgsPanel apbNagari={data.apbNagari} sdgs={data.sdgs} />
        ) : null}
        {activeTab === 'akun' ? (
          <AdminUsersPanel session={session} admins={data.admins} />
        ) : null}
      </section>
    </main>
  )
}
