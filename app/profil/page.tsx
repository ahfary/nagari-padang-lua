import { Building2, Flag, History, Users } from 'lucide-react'

const jorong = [
  ['Padang Lua I', '1.984 jiwa', 'Rinaldi Dt. Marajo'],
  ['Padang Lua II', '1.763 jiwa', 'Zulkifli Sutan Mudo'],
  ['Salimpariak', '1.587 jiwa', 'Armen Dt. Bandaro'],
  ['Bintuangan', '1.508 jiwa', 'M. Irwan Dt. Rajo'],
] as const

export default function ProfilePage() {
  return (
    <main>
      <section className="bg-emerald-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-5">
          <p className="section-kicker">Mengenal nagari</p>
          <h1 className="font-serif text-5xl font-bold">
            Profil Nagari Padang Lua
          </h1>
        </div>
      </section>

      <div className="page-shell space-y-20">
        <section className="grid gap-10 lg:grid-cols-2">
          <div>
            <History className="text-amber-600" />
            <h2 className="mt-5 section-title">
              Jejak sejarah di kaki Marapi.
            </h2>
          </div>
          <div className="space-y-4 leading-8 text-slate-600">
            <p>
              Padang Lua tumbuh sebagai kawasan permukiman dan perdagangan
              penting di Banuhampu. Kedekatannya dengan Bukittinggi, lahan
              pertanian yang subur, dan kekuatan adat Minangkabau membentuk
              karakter nagari yang terbuka namun tetap berakar.
            </p>
            <p>
              Empat jorong bergerak dalam satu pemerintahan nagari untuk
              mengelola pelayanan, pembangunan, pemberdayaan, dan perlindungan
              sosial secara gotong royong.
            </p>
          </div>
        </section>

        <section className="grid gap-5 md:grid-cols-2">
          <article className="rounded-3xl bg-emerald-900 p-8 text-white">
            <Flag className="text-amber-300" />
            <h2 className="mt-5 font-serif text-3xl font-bold">Visi</h2>
            <p className="mt-4 leading-7 text-emerald-50/80">
              Terwujudnya Nagari Padang Lua yang maju, mandiri, beradat,
              sejahtera, dan transparan.
            </p>
          </article>
          <article className="rounded-3xl border border-slate-200 p-8">
            <Building2 className="text-emerald-700" />
            <h2 className="mt-5 font-serif text-3xl font-bold">Misi</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-600">
              <li>Meningkatkan kualitas pelayanan publik.</li>
              <li>Menguatkan ekonomi berbasis potensi lokal.</li>
              <li>Mewujudkan tata kelola yang partisipatif.</li>
              <li>Melestarikan adat dan lingkungan nagari.</li>
            </ol>
          </article>
        </section>

        <section>
          <p className="section-kicker">Pemerintahan wilayah</p>
          <h2 className="section-title">Empat jorong, satu tujuan.</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {jorong.map(([name, population, head]) => (
              <article key={name} className="panel">
                <Users className="text-emerald-700" />
                <h3 className="mt-5 font-serif text-xl font-bold">{name}</h3>
                <p className="mt-2 text-2xl font-black text-emerald-900">
                  {population}
                </p>
                <p className="mt-4 border-t border-slate-200 pt-4 text-xs text-slate-500">
                  Kepala Jorong
                  <br />
                  <b className="text-slate-800">{head}</b>
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-amber-50 p-8 sm:p-12">
          <p className="section-kicker">Struktur organisasi</p>
          <h2 className="font-serif text-3xl font-bold text-emerald-950">
            Pemerintahan Nagari &amp; Bamus
          </h2>
          <div className="mt-8 grid gap-3 text-center sm:grid-cols-3">
            <div className="rounded-xl bg-white p-5">
              <b>Wali Nagari</b>
              <p className="text-sm text-slate-500">H. Yusrizal, S.Ag.</p>
            </div>
            <div className="rounded-xl bg-white p-5">
              <b>Sekretaris Nagari</b>
              <p className="text-sm text-slate-500">Rina Fitriani, S.AP.</p>
            </div>
            <div className="rounded-xl bg-white p-5">
              <b>Ketua Bamus</b>
              <p className="text-sm text-slate-500">H. Masril Dt. Rajo</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
