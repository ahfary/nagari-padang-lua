'use client'

import { useActionState, useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import {
  CalendarDays,
  CheckCircle2,
  FilePenLine,
  Newspaper,
  Plus,
  Trash2,
  X,
} from 'lucide-react'
import {
  deleteBeritaAction,
  saveBeritaAction,
  type ActionState,
} from '@/app/admin/actions'
import type { PublicContentCategory, PublicContentDoc } from '@/lib/cms-types'

const categories: PublicContentCategory[] = [
  'Berita',
  'Pengumuman',
  'Profil',
  'UMKM',
  'Pertanian',
  'Wisata',
  'Budaya',
]

const imagePresets = [
  { label: 'Tanpa Gambar', url: '' },
  { label: 'Hero Persawahan Padang Lua', url: '/images/padang-lua-hero.png' },
  { label: 'Hortikultura Padang Lua', url: '/images/carousel-hortikultura.jpg' },
  { label: 'Budaya & Marawa', url: '/images/carousel-budaya-marawa.jpg' },
  { label: 'Peta Resmi Padang Lua', url: '/images/peta-resmi-padang-lua.webp' },
]

const initialState: ActionState = { ok: false, message: '' }

export function BeritaPanel({ docs }: { docs: PublicContentDoc[] }) {
  const router = useRouter()
  const [editing, setEditing] = useState<PublicContentDoc | null>(null)
  const [formKey, setFormKey] = useState(0)
  const [gambarUrl, setGambarUrl] = useState('')
  const [deleteFeedback, setDeleteFeedback] = useState<ActionState | null>(null)
  const [isDeleting, startDelete] = useTransition()

  const [state, formAction, pending] = useActionState(
    async (prev: ActionState, formData: FormData) => {
      const res = await saveBeritaAction(prev, formData)
      if (res.ok) {
        setEditing(null)
        setGambarUrl('')
        setFormKey((k) => k + 1)
        router.refresh()
      }
      return res
    },
    initialState,
  )

  function startEdit(doc: PublicContentDoc) {
    setEditing(doc)
    setGambarUrl(doc.gambar?.url ?? '')
    setFormKey((k) => k + 1)
    setDeleteFeedback(null)
  }

  function resetForm() {
    setEditing(null)
    setGambarUrl('')
    setFormKey((k) => k + 1)
  }

  function handleDelete(doc: PublicContentDoc) {
    if (!window.confirm(`Hapus publikasi "${doc.judul}"?`)) return
    startDelete(async () => {
      const fd = new FormData()
      fd.set('id', doc.id)
      const res = await deleteBeritaAction(fd)
      setDeleteFeedback(res)
      if (editing?.id === doc.id) {
        resetForm()
      }
      router.refresh()
    })
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <section className="panel h-fit">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <p className="text-xs font-black uppercase tracking-wider text-amber-600">
              {editing ? 'Mode Sunting' : 'Publikasi Baru'}
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-emerald-950">
              {editing ? 'Edit Berita / Konten' : 'Tambah Berita & Pengumuman'}
            </h2>
          </div>
          {editing ? (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-50"
            >
              <X size={14} /> Batal
            </button>
          ) : null}
        </div>

        <form key={formKey} action={formAction} className="mt-5 space-y-4">
          <input type="hidden" name="id" value={editing?.id ?? ''} />

          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-600">
              Judul Publikasi
            </label>
            <input
              name="judul"
              type="text"
              required
              defaultValue={editing?.judul ?? ''}
              placeholder="Contoh: Jadwal Musyawarah Nagari Padang Lua"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-700 focus:bg-white"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-600">
                Kategori
              </label>
              <select
                name="kategori"
                defaultValue={editing?.kategori ?? 'Berita'}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-700 focus:bg-white"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-600">
                Tanggal Publikasi
              </label>
              <input
                name="tanggalPublikasi"
                type="date"
                defaultValue={
                  editing?.tanggalPublikasi ??
                  new Date().toISOString().slice(0, 10)
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-700 focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-600">
              Ringkasan / Isi Singkat
            </label>
            <textarea
              name="ringkasan"
              rows={4}
              required
              defaultValue={editing?.ringkasan ?? ''}
              placeholder="Tulis informasi pokok yang akan tampil di laman Berita & Transparansi..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-700 focus:bg-white"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-600">
              URL Gambar (Opsional)
            </label>
            <input
              name="gambarUrl"
              type="text"
              value={gambarUrl}
              onChange={(e) => setGambarUrl(e.target.value)}
              placeholder="/images/padang-lua-hero.png atau https://..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-700 focus:bg-white"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {imagePresets.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setGambarUrl(preset.url)}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:border-emerald-600 hover:text-emerald-800"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-600">
              Keterangan Gambar (Alt Text)
            </label>
            <input
              name="gambarAlt"
              type="text"
              defaultValue={editing?.gambar?.alt ?? ''}
              placeholder="Deskripsi singkat gambar"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-700 focus:bg-white"
            />
          </div>

          {state.message ? (
            <div
              className={`flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold ${
                state.ok
                  ? 'border border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border border-rose-200 bg-rose-50 text-rose-800'
              }`}
            >
              <CheckCircle2 size={15} /> {state.message}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={pending}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-900 disabled:opacity-60"
          >
            <Plus size={16} />
            {pending
              ? 'Menyimpan...'
              : editing
                ? 'Simpan Perubahan Berita'
                : 'Terbitkan Berita'}
          </button>
        </form>
      </section>

      <section className="panel">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <p className="text-xs font-black uppercase tracking-wider text-emerald-800">
              Daftar Terbit ({docs.length})
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-emerald-950">
              Konten Publik Aktif
            </h2>
          </div>
          <Newspaper className="text-emerald-700" size={22} />
        </div>

        {deleteFeedback ? (
          <div
            className={`mt-4 rounded-xl px-4 py-3 text-xs font-semibold ${
              deleteFeedback.ok
                ? 'border border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border border-rose-200 bg-rose-50 text-rose-800'
            }`}
          >
            {deleteFeedback.message}
          </div>
        ) : null}

        <div className="mt-4 space-y-3">
          {docs.length ? (
            docs.map((doc) => (
              <article
                key={doc.id}
                className={`rounded-xl border p-4 transition ${
                  editing?.id === doc.id
                    ? 'border-emerald-700 bg-emerald-50/50'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-amber-800">
                      {doc.kategori}
                    </span>
                    <h3 className="mt-2 font-serif text-lg font-bold text-slate-900">
                      {doc.judul}
                    </h3>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => startEdit(doc)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:border-emerald-700 hover:text-emerald-800"
                    >
                      <FilePenLine size={13} /> Edit
                    </button>
                    <button
                      type="button"
                      disabled={isDeleting}
                      onClick={() => handleDelete(doc)}
                      className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-2.5 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-50"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
                <p className="mt-2 text-xs leading-5 text-slate-600">
                  {doc.ringkasan}
                </p>
                <p className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-400">
                  <CalendarDays size={12} /> {doc.tanggalPublikasi}
                  {doc.gambar?.url ? ` · Gambar: ${doc.gambar.url}` : ''}
                </p>
              </article>
            ))
          ) : (
            <p className="rounded-xl border border-dashed border-slate-200 p-8 text-center text-sm text-slate-500">
              Belum ada berita tersimpan.
            </p>
          )}
        </div>
      </section>
    </div>
  )
}
