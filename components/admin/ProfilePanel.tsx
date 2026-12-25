'use client'

import { useActionState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { CheckCircle2, Save } from 'lucide-react'
import { saveProfileAction, type ActionState } from '@/app/admin/actions'
import type { NagariProfile } from '@/lib/cms-types'

const initialState: ActionState = { ok: false, message: '' }

export function ProfilePanel({ profile }: { profile: NagariProfile }) {
  const router = useRouter()
  const [state, action, pending] = useActionState(
    saveProfileAction,
    initialState,
  )

  useEffect(() => {
    if (state.ok && state.timestamp) {
      router.refresh()
    }
  }, [state.ok, state.timestamp, router])

  return (
    <form action={action} className="space-y-6">
      {state.message ? (
        <div
          className={`flex items-center gap-2 rounded-2xl px-5 py-3.5 text-xs font-semibold ${
            state.ok
              ? 'border border-emerald-200 bg-emerald-50 text-emerald-900'
              : 'border border-rose-200 bg-rose-50 text-rose-800'
          }`}
        >
          <CheckCircle2 size={16} /> {state.message}
        </div>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="panel space-y-4">
          <h2 className="border-b border-slate-100 pb-3 font-serif text-xl font-bold text-emerald-950">
            Identitas &amp; Wilayah Nagari
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-600">
                Nama Nagari
              </label>
              <input
                name="namaNagari"
                required
                defaultValue={profile.namaNagari}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-700 focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-600">
                Kecamatan
              </label>
              <input
                name="kecamatan"
                defaultValue={profile.kecamatan}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-700 focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-600">
                Kabupaten
              </label>
              <input
                name="kabupaten"
                defaultValue={profile.kabupaten}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-700 focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-600">
                Luas Wilayah
              </label>
              <input
                name="luasWilayah"
                defaultValue={profile.luasWilayah}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-700 focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-600">
                Jumlah Kepala Keluarga (KK)
              </label>
              <input
                name="kepalaKeluarga"
                type="number"
                min={0}
                defaultValue={profile.kepalaKeluarga}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-700 focus:bg-white"
              />
            </div>
          </div>

          <h3 className="pt-2 text-xs font-black uppercase tracking-wider text-amber-600">
            Struktur Pemerintahan &amp; Bamus
          </h3>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-600">
                Wali Nagari
              </label>
              <input
                name="waliNagari"
                required
                defaultValue={profile.waliNagari}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-emerald-700 focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-600">
                Sekretaris Nagari
              </label>
              <input
                name="sekretarisNagari"
                defaultValue={profile.sekretarisNagari}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-emerald-700 focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-600">
                Ketua Bamus
              </label>
              <input
                name="ketuaBamus"
                defaultValue={profile.ketuaBamus}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-emerald-700 focus:bg-white"
              />
            </div>
            <div className="sm:col-span-3 grid gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">
                  URL Foto Resmi Wali Nagari (Opsional)
                </label>
                <input
                  name="fotoWaliNagari"
                  defaultValue={profile.fotoWaliNagari ?? ''}
                  placeholder="/images/wali-nagari.jpg atau https://..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm outline-none focus:border-emerald-700 focus:bg-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">
                  URL Foto Resmi Sekretaris Nagari (Opsional)
                </label>
                <input
                  name="fotoSekretarisNagari"
                  defaultValue={profile.fotoSekretarisNagari ?? ''}
                  placeholder="/images/sekretaris-nagari.jpg atau https://..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm outline-none focus:border-emerald-700 focus:bg-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">
                  URL Foto Resmi Ketua Bamus (Opsional)
                </label>
                <input
                  name="fotoKetuaBamus"
                  defaultValue={profile.fotoKetuaBamus ?? ''}
                  placeholder="/images/ketua-bamus.jpg atau https://..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm outline-none focus:border-emerald-700 focus:bg-white"
                />
              </div>
            </div>
          </div>

          <h3 className="pt-2 text-xs font-black uppercase tracking-wider text-amber-600">
            Kontak Resmi (Footer)
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-bold text-slate-600">
                Alamat Kantor Nagari
              </label>
              <input
                name="kontakAlamat"
                defaultValue={profile.kontak.alamat}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm outline-none focus:border-emerald-700 focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-600">
                Telepon
              </label>
              <input
                name="kontakTelepon"
                defaultValue={profile.kontak.telepon}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm outline-none focus:border-emerald-700 focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-600">
                Email Resmi
              </label>
              <input
                name="kontakEmail"
                type="email"
                defaultValue={profile.kontak.email}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm outline-none focus:border-emerald-700 focus:bg-white"
              />
            </div>
          </div>
        </section>

        <section className="panel space-y-4">
          <h2 className="border-b border-slate-100 pb-3 font-serif text-xl font-bold text-emerald-950">
            Beranda, Sambutan, Sejarah &amp; Visi-Misi
          </h2>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-600">
              Tagline Hero Beranda
            </label>
            <input
              name="heroTagline"
              defaultValue={profile.heroTagline}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm outline-none focus:border-emerald-700 focus:bg-white"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-600">
              Deskripsi Hero Beranda
            </label>
            <textarea
              name="heroDeskripsi"
              rows={2}
              defaultValue={profile.heroDeskripsi}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm outline-none focus:border-emerald-700 focus:bg-white"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-600">
              Judul Sambutan Wali Nagari
            </label>
            <input
              name="sambutanJudul"
              defaultValue={profile.sambutanJudul}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm outline-none focus:border-emerald-700 focus:bg-white"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-600">
              Teks Sambutan Wali Nagari
            </label>
            <textarea
              name="sambutanTeks"
              rows={3}
              defaultValue={profile.sambutanTeks}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm outline-none focus:border-emerald-700 focus:bg-white"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-600">
                Sejarah (Paragraf 1)
              </label>
              <textarea
                name="sejarahParagraf1"
                rows={3}
                defaultValue={profile.sejarahParagraf1}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs leading-5 outline-none focus:border-emerald-700 focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-600">
                Sejarah (Paragraf 2)
              </label>
              <textarea
                name="sejarahParagraf2"
                rows={3}
                defaultValue={profile.sejarahParagraf2}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs leading-5 outline-none focus:border-emerald-700 focus:bg-white"
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-600">
              Visi Nagari
            </label>
            <textarea
              name="visi"
              rows={2}
              required
              defaultValue={profile.visi}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm outline-none focus:border-emerald-700 focus:bg-white"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-600">
              Misi Nagari (Satu poin per baris)
            </label>
            <textarea
              name="misi"
              rows={4}
              required
              defaultValue={profile.misi.join('\n')}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm outline-none focus:border-emerald-700 focus:bg-white"
            />
          </div>
        </section>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-800 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-emerald-900/15 transition hover:bg-emerald-900 disabled:opacity-60"
        >
          <Save size={16} />
          {pending ? 'Menyimpan...' : 'Simpan Profil & Pemerintahan Nagari'}
        </button>
      </div>
    </form>
  )
}
