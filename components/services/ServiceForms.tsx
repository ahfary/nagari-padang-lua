'use client'

import { useActionState, useEffect, useState } from 'react'
import {
  BriefcaseBusiness,
  CheckCircle2,
  FileBadge2,
  HandHeart,
  Home,
  MessageSquarePlus,
  Search,
  Send,
} from 'lucide-react'
import {
  submitApplication,
  submitCitizenReport,
  trackApplication,
  type ServiceResult,
} from '@/app/layanan/actions'
import { HoverExpandBox, HoverOverlayCard } from '@/components/ui/HoverInfoCard'
import { Reveal } from '@/components/ui/Reveal'
import { StackedCardCarousel } from '@/components/ui/StackedCardCarousel'

const initial: ServiceResult = { ok: false, message: '' }

const letterGuides = [
  {
    type: 'Surat Keterangan Domisili',
    short: 'Bukti tempat tinggal sah warga di salah satu jorong Nagari Padang Lua.',
    icon: Home,
    accent: 'crimson' as const,
    badge: 'Administrasi Umum',
    detail:
      'Digunakan untuk pendaftaran sekolah, melamar pekerjaan, pembukaan rekening bank, atau kebutuhan legalitas tempat tinggal.',
    metrics: [
      { label: 'Syarat', value: 'KTP & KK Aktif' },
      { label: 'Proses', value: '± 1 Hari Kerja' },
    ],
  },
  {
    type: 'SKTM',
    short: 'Surat Keterangan Tidak Mampu untuk keringanan biaya pendidikan & kesehatan.',
    icon: HandHeart,
    accent: 'gold' as const,
    badge: 'Perlindungan Sosial',
    detail:
      'Digunakan untuk pengajuan beasiswa, KIP Kuliah, bantuan kesehatan/BPJS PBI, dan keringanan biaya rumah sakit.',
    metrics: [
      { label: 'Syarat', value: 'KTP, KK & Pengantar Jorong' },
      { label: 'Biaya', value: 'Gratis (Rp 0)' },
    ],
  },
  {
    type: 'Surat Keterangan Usaha',
    short: 'Legalisasi usaha mikro, petani hortikultura, dan pedagang pasar nagari.',
    icon: BriefcaseBusiness,
    accent: 'obsidian' as const,
    badge: 'UMKM & Ekonomi',
    detail:
      'Diperlukan pelaku UMKM dan kelompok tani untuk pengajuan kredit usaha rakyat (KUR), kemitraan pasar, atau NIB usaha mikro.',
    metrics: [
      { label: 'Syarat', value: 'KTP, KK & Jenis Usaha' },
      { label: 'Proses', value: '± 1 Hari Kerja' },
    ],
  },
  {
    type: 'Pengantar KTP/KK',
    short: 'Surat pengantar resmi pengurusan KTP elektronik dan pembaruan Kartu Keluarga.',
    icon: FileBadge2,
    accent: 'crimson' as const,
    badge: 'Kependudukan',
    detail:
      'Digunakan sebagai pengantar resmi dari Nagari menuju Dinas Dukcapil Kabupaten Agam untuk perekaman KTP baru, pindah datang, atau pecah KK.',
    metrics: [
      { label: 'Syarat', value: 'KK Lama / Akta Terkait' },
      { label: 'Tujuan', value: 'Dukcapil Agam' },
    ],
  },
] as const

const processSteps = [
  {
    step: '01',
    title: 'Isi Formulir Online',
    sub: 'Lengkapi identitas & jenis surat.',
    detail:
      'Masukkan Nama Lengkap sesuai KTP, NIK 16 digit, wilayah jorong, jenis surat, dan keperluan. Sistem akan menerbitkan kode tiket unik.',
  },
  {
    step: '02',
    title: 'Verifikasi Operator Nagari',
    sub: 'Pengecekan data & validasi jorong.',
    detail:
      'Petugas Kantor Nagari memeriksa kelengkapan data pemohon dan memperbarui status permohonan menjadi Diproses.',
  },
  {
    step: '03',
    title: 'Pengambilan Surat Resmi',
    sub: 'Cek status Selesai via kode tiket.',
    detail:
      'Setelah status berubah menjadi Selesai, pemohon cukup membawa KTP/KK asli ke Kantor Nagari Padang Lua untuk mengambil surat yang telah ditandatangani.',
  },
]

export function ServiceForms() {
  const [selectedLetter, setSelectedLetter] = useState('')
  const [mobileView, setMobileView] = useState<'ajukan' | 'lacak' | 'aspirasi'>(
    'ajukan',
  )

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === '#aspirasi-warga') {
        setMobileView('aspirasi')
      }
    }
    const raf = window.requestAnimationFrame(syncHash)
    window.addEventListener('hashchange', syncHash)
    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener('hashchange', syncHash)
    }
  }, [])
  const [submitState, submitAction, submitPending] = useActionState(
    submitApplication,
    initial,
  )
  const [trackState, trackAction, trackPending] = useActionState(
    trackApplication,
    initial,
  )
  const [reportState, reportAction, reportPending] = useActionState(
    submitCitizenReport,
    initial,
  )

  const input =
    'mt-2 w-full rounded-xl border-2 border-stone-300 bg-white px-4 py-3 text-sm font-medium text-stone-950 outline-none transition focus:border-emerald-800 focus:ring-2 focus:ring-amber-200'

  return (
    <div className="space-y-8 sm:space-y-12">
      {/* 4 Interactive Letter Guide Boxes (Horizontal Swipe Rail on Mobile) */}
      <section>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2 sm:mb-6">
          <div>
            <p className="section-kicker">Panduan Layanan</p>
            <h2 className="font-serif text-2xl font-bold text-stone-950 sm:text-3xl">
              Jenis Surat yang Tersedia
            </h2>
          </div>
          <p className="text-[11px] font-bold text-stone-600 sm:text-xs">
            <span className="md:hidden">Geser tumpukan kartu · ketuk untuk pilih</span>
            <span className="hidden md:inline">
              Arahkan kursor untuk syarat &amp; klik kartu untuk memilih
            </span>
          </p>
        </div>

        <Reveal variant="up" immediate>
          <StackedCardCarousel
            ariaLabel="Jenis Surat yang Tersedia"
            desktopGridClassName="md:grid-cols-2 md:gap-5 lg:grid-cols-4"
          >
            {letterGuides.map((item) => {
              const Icon = item.icon
              const isPicked = selectedLetter === item.type
              return (
                <HoverOverlayCard
                  key={item.type}
                  accent={item.accent}
                  detailBadge={item.badge}
                  detailTitle={item.type}
                  detailText={item.detail}
                  detailMetrics={[...item.metrics]}
                  detailAction={{
                    label: isPicked
                      ? '✓ Jenis Surat Terpilih'
                      : 'Pilih Jenis Surat Ini',
                    onClick: () => {
                      setSelectedLetter(item.type)
                      setMobileView('ajukan')
                      document
                        .getElementById('form-pengajuan-surat')
                        ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                    },
                  }}
                  className={`min-h-[230px] md:min-h-[265px] ${
                    isPicked ? 'ring-2 ring-emerald-800' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="rounded-xl bg-emerald-950 p-2 text-amber-300 sm:p-2.5">
                      <Icon size={18} />
                    </span>
                    {isPicked ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-800 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-white">
                        <CheckCircle2 size={11} /> Dipilih
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-3.5 font-serif text-lg font-bold text-stone-950 sm:mt-4 sm:text-xl">
                    {item.type}
                  </h3>
                  <p className="mt-1.5 text-xs leading-5 text-stone-600 sm:mt-2">
                    {item.short}
                  </p>
                </HoverOverlayCard>
              )
            })}
          </StackedCardCarousel>
        </Reveal>
      </section>

      {/* Mobile Quick Switcher (Avoids Scrolling Past All 3 Forms on Phones!) */}
      <div
        role="tablist"
        aria-label="Pilih formulir layanan"
        className="grid grid-cols-3 gap-1.5 rounded-2xl border border-stone-200 bg-white p-1.5 shadow-sm lg:hidden"
      >
        {(
          [
            ['ajukan', 'Ajukan Surat'],
            ['lacak', 'Lacak Tiket'],
            ['aspirasi', 'Aspirasi'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            role="tab"
            aria-selected={mobileView === id}
            type="button"
            onClick={() => setMobileView(id)}
            className={`rounded-xl px-2 py-2.5 text-xs font-extrabold transition ${
              mobileView === id
                ? 'bg-emerald-950 text-amber-300 shadow-sm'
                : 'text-stone-700 hover:bg-[#faf7f0]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Main Submission & Tracking Grid */}
      <Reveal variant="up">
        <div
          id="form-pengajuan-surat"
          className="grid gap-7 lg:grid-cols-[1.25fr_.75fr]"
        >
        <form
          action={submitAction}
          className={`panel border-t-4 border-t-emerald-800 p-5 sm:p-8 ${
            mobileView === 'ajukan' ? 'block' : 'hidden lg:block'
          }`}
        >
          <p className="section-kicker">Pengajuan Daring</p>
          <h2 className="font-serif text-3xl font-bold text-stone-950">
            Formulir Pengajuan Surat
          </h2>
          <p className="mt-2 text-sm text-stone-600">
            Isi data sesuai dokumen kependudukan (KTP/KK). Operator Nagari akan
            segera memverifikasi permohonan Anda.
          </p>

          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <label className="text-xs font-extrabold uppercase tracking-wider text-stone-700">
              Nama lengkap
              <input
                required
                name="nama"
                className={input}
                placeholder="Nama lengkap sesuai KTP"
              />
            </label>
            <label className="text-xs font-extrabold uppercase tracking-wider text-stone-700">
              NIK (16 Digit)
              <input
                required
                name="nik"
                pattern="\d{16}"
                maxLength={16}
                inputMode="numeric"
                className={input}
                placeholder="130606xxxxxxxxxx"
              />
            </label>
            <label className="text-xs font-extrabold uppercase tracking-wider text-stone-700">
              Wilayah Jorong
              <select required name="jorong" className={input}>
                <option value="">Pilih jorong</option>
                {[
                  'Padang Lua I',
                  'Padang Lua II',
                  'Salimpariak',
                  'Bintuangan',
                ].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
            <label className="text-xs font-extrabold uppercase tracking-wider text-stone-700">
              Jenis surat
              <select
                required
                name="jenisSurat"
                value={selectedLetter}
                onChange={(e) => setSelectedLetter(e.target.value)}
                className={input}
              >
                <option value="">Pilih jenis surat</option>
                {letterGuides.map((g) => (
                  <option key={g.type} value={g.type}>
                    {g.type}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-xs font-extrabold uppercase tracking-wider text-stone-700 sm:col-span-2">
              Keperluan Pengajuan
              <textarea
                required
                name="keperluan"
                rows={4}
                className={input}
                placeholder="Jelaskan keperluan pengajuan surat Anda secara singkat dan jelas…"
              />
            </label>
          </div>

          {submitState.message && (
            <div
              role="status"
              className={`mt-5 rounded-xl border-2 p-4 text-sm font-bold ${
                submitState.ok
                  ? 'border-emerald-800 bg-[#faf7f0] text-stone-950'
                  : 'border-rose-600 bg-rose-50 text-rose-900'
              }`}
            >
              <p>{submitState.message}</p>
              {submitState.ticket && (
                <p className="mt-2 inline-block rounded-lg bg-emerald-950 px-3.5 py-1.5 font-mono text-base font-black text-amber-300">
                  {submitState.ticket}
                </p>
              )}
            </div>
          )}

          <button
            disabled={submitPending}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-800 px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-emerald-950/20 transition hover:bg-emerald-700 disabled:opacity-50"
          >
            <Send size={17} />
            {submitPending ? 'Mengirim Permohonan…' : 'Kirim Permohonan Surat'}
          </button>
        </form>

        <div
          className={`space-y-6 ${
            mobileView === 'lacak' ? 'block' : 'hidden lg:block'
          }`}
        >
          <form
            action={trackAction}
            className="relative overflow-hidden rounded-2xl border border-stone-800 bg-emerald-950 p-6 text-white shadow-xl sm:p-8"
          >
            <div className="marawa-rule absolute inset-x-0 top-0 h-1.5" />
            <div className="inline-flex rounded-xl border border-amber-400/40 bg-amber-400/15 p-2.5 text-amber-300">
              <Search size={20} />
            </div>
            <h2 className="mt-4 font-serif text-2xl font-bold text-white">
              Lacak Status Permohonan
            </h2>
            <p className="mt-1.5 text-xs text-stone-300">
              Masukkan kode tiket dan NIK Anda untuk memantau progres verifikasi
              secara langsung.
            </p>
            <label className="mt-5 block text-xs font-extrabold uppercase tracking-wider text-amber-300">
              Kode tiket
              <input
                required
                name="ticket"
                className="mt-2 w-full rounded-xl border border-white/20 bg-white px-4 py-3 text-sm font-bold text-stone-950 outline-none focus:border-amber-400"
                placeholder="PL-2025-A1B2C3"
              />
            </label>
            <label className="mt-4 block text-xs font-extrabold uppercase tracking-wider text-amber-300">
              NIK (16 Digit)
              <input
                required
                name="nik"
                pattern="\d{16}"
                maxLength={16}
                inputMode="numeric"
                className="mt-2 w-full rounded-xl border border-white/20 bg-white px-4 py-3 text-sm font-bold text-stone-950 outline-none focus:border-amber-400"
                placeholder="16 digit NIK pemohon"
              />
            </label>
            <button
              disabled={trackPending}
              className="mt-5 w-full rounded-xl bg-amber-400 py-3.5 text-sm font-extrabold text-stone-950 transition hover:bg-amber-300 disabled:opacity-50"
            >
              {trackPending ? 'Mencari Data…' : 'Lacak Status Tiket'}
            </button>
            {trackState.message && (
              <div className="mt-4 rounded-xl border border-amber-400/35 bg-white/10 p-4 text-sm text-white">
                <p>{trackState.message}</p>
                {trackState.status && (
                  <p className="mt-2 inline-block rounded-full bg-amber-400 px-3 py-1 text-xs font-black uppercase text-stone-950">
                    Status: {trackState.status}
                  </p>
                )}
              </div>
            )}
          </form>

          {/* Interactive Alur Pelayanan */}
          <div className="panel space-y-3">
            <p className="section-kicker mb-1">Alur Proses</p>
            <h3 className="font-serif text-xl font-bold text-stone-950">
              3 Langkah Mudah
            </h3>
            <StackedCardCarousel
              ariaLabel="Alur Proses Layanan"
              desktopGridClassName="md:grid-cols-1 md:gap-2.5"
              className="pt-1"
            >
              {processSteps.map((s) => (
                <HoverExpandBox
                  key={s.step}
                  detailBadge={`Tahap ${s.step}`}
                  detailText={s.detail}
                  className="h-full"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-emerald-950 text-xs font-black text-amber-300">
                      {s.step}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-stone-950">
                        {s.title}
                      </p>
                      <p className="text-xs text-stone-600">{s.sub}</p>
                    </div>
                  </div>
                </HoverExpandBox>
              ))}
            </StackedCardCarousel>
          </div>
        </div>
      </div>
      </Reveal>

      {/* Citizen Aspirasi & Pengaduan Warga Section */}
      <Reveal variant="up">
        <section
          id="aspirasi-warga"
          className={`relative overflow-hidden rounded-2xl border border-stone-200 bg-white p-5 shadow-md sm:rounded-3xl sm:p-10 ${
            mobileView === 'aspirasi' ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="marawa-rule absolute inset-x-0 top-0 h-1.5" />
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-900">
                <MessageSquarePlus size={13} className="text-emerald-800" />
                Saluran Partisipasi Warga
              </span>
              <h2 className="mt-4 font-serif text-3xl font-bold text-stone-950">
                Aspirasi &amp; Pengaduan Warga
              </h2>
              <p className="mt-3 text-sm leading-7 text-stone-600">
                Laporkan kerusakan jalan tani, irigasi, penerangan, masukan
                pelayanan, atau usulan pembangunan nagari. Setiap laporan
                tercatat langsung oleh Pemerintah Nagari Padang Lua untuk segera
                ditindaklanjuti.
              </p>
              <div className="mt-6 space-y-2.5 rounded-2xl border border-stone-200 bg-[#faf7f0] p-4 text-xs text-stone-700">
                <p className="font-extrabold text-stone-950">
                  Cakupan Laporan yang Diterima:
                </p>
                <p>• Infrastruktur jalan tani, irigasi &amp; fasilitas umum</p>
                <p>• Masukan kualitas pelayanan administrasi kantor nagari</p>
                <p>• Kebersihan lingkungan, sosial &amp; usulan Musrenbang</p>
              </div>
            </div>

            <form action={reportAction} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-xs font-extrabold uppercase tracking-wider text-stone-700">
                  Nama Pelapor
                  <input
                    required
                    name="namaPelapor"
                    className={input}
                    placeholder="Nama lengkap Anda"
                  />
                </label>
                <label className="text-xs font-extrabold uppercase tracking-wider text-stone-700">
                  Wilayah Jorong
                  <select required name="jorong" className={input}>
                    <option value="">Pilih jorong</option>
                    {[
                      'Padang Lua I',
                      'Padang Lua II',
                      'Salimpariak',
                      'Bintuangan',
                    ].map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </label>
                <label className="text-xs font-extrabold uppercase tracking-wider text-stone-700 sm:col-span-2">
                  Kategori Laporan
                  <select required name="kategori" className={input}>
                    <option value="">Pilih kategori aspirasi/pengaduan</option>
                    {[
                      'Infrastruktur',
                      'Pelayanan',
                      'Kebersihan & Lingkungan',
                      'Sosial',
                      'Usulan Pembangunan',
                    ].map((cat) => (
                      <option key={cat}>{cat}</option>
                    ))}
                  </select>
                </label>
                <label className="text-xs font-extrabold uppercase tracking-wider text-stone-700 sm:col-span-2">
                  Uraian Aspirasi / Laporan
                  <textarea
                    required
                    name="pesan"
                    rows={4}
                    className={input}
                    placeholder="Tuliskan lokasi, kondisi, atau usulan Anda dengan jelas…"
                  />
                </label>
              </div>

              {reportState.message ? (
                <div
                  role="status"
                  className={`rounded-xl border-2 p-4 text-sm font-bold ${
                    reportState.ok
                      ? 'border-emerald-800 bg-[#faf7f0] text-stone-950'
                      : 'border-rose-600 bg-rose-50 text-rose-900'
                  }`}
                >
                  <p>{reportState.message}</p>
                  {reportState.ticket ? (
                    <p className="mt-2 inline-block rounded-lg bg-emerald-950 px-3 py-1 font-mono text-sm font-black text-amber-300">
                      Kode Laporan: {reportState.ticket}
                    </p>
                  ) : null}
                </div>
              ) : null}

              <button
                type="submit"
                disabled={reportPending}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-950 px-6 py-3.5 text-sm font-extrabold text-amber-300 shadow-lg transition hover:bg-emerald-800 hover:text-white disabled:opacity-50"
              >
                <MessageSquarePlus size={17} />
                {reportPending
                  ? 'Mengirim Aspirasi…'
                  : 'Kirim Aspirasi / Pengaduan'}
              </button>
            </form>
          </div>
        </section>
      </Reveal>
    </div>
  )
}
