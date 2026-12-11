import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  Building2,
  FileText,
  Home,
  Map,
  MapPinned,
  Sprout,
  Store,
  Users,
  WalletCards,
} from 'lucide-react'

const stats = [
  {
    label: 'Total Penduduk',
    value: '6.842',
    note: '3.411 laki-laki · 3.431 perempuan',
    icon: Users,
  },
  {
    label: 'Kepala Keluarga',
    value: '1.927',
    note: 'Tersebar di 4 jorong',
    icon: WalletCards,
  },
  {
    label: 'Luas Wilayah',
    value: '7,42 km²',
    note: 'Kawasan permukiman & pertanian',
    icon: Map,
  },
  {
    label: 'Kelayakan Rumah',
    value: '1.704 RLH',
    note: '223 rumah perlu intervensi',
    icon: Home,
  },
] as const

const quickServices = [
  {
    title: 'Layanan Surat Online',
    desc: 'Ajukan kebutuhan administrasi tanpa antre panjang.',
    icon: FileText,
    href: '/layanan',
  },
  {
    title: 'WebGIS Kelayakan Rumah',
    desc: 'Pantau sebaran RLH dan RTLH di setiap jorong.',
    icon: MapPinned,
    href: '/peta',
  },
  {
    title: 'Infografis Terbuka',
    desc: 'Data kependudukan, bansos, dan SDGs yang mudah dibaca.',
    icon: Building2,
    href: '/data',
  },
  {
    title: 'Transparansi APBNagari',
    desc: 'Lihat arah belanja dan prioritas pembangunan nagari.',
    icon: WalletCards,
    href: '/berita',
  },
] as const

const potentials = [
  {
    title: 'Hortikultura Dataran Tinggi',
    desc: 'Cabai, sayuran daun, dan komoditas segar dengan rantai pasok ke Bukittinggi.',
    icon: Sprout,
    tag: 'Pertanian',
  },
  {
    title: 'Pasar & Perdagangan',
    desc: 'Simpul ekonomi lokal yang hidup dan melayani kawasan Banuhampu.',
    icon: Store,
    tag: 'Ekonomi',
  },
  {
    title: 'Budaya Minangkabau',
    desc: 'Tradisi, surau, dan semangat gotong royong yang terus diwariskan.',
    icon: Building2,
    tag: 'Budaya',
  },
] as const

export default function HomePage() {
  return (
    <main>
      <section className="relative min-h-[650px] overflow-hidden bg-emerald-950">
        <Image
          src="/images/padang-lua-hero.png"
          alt="Hamparan persawahan dan pegunungan di Nagari Padang Lua"
          fill
          priority
          unoptimized
          className="object-cover opacity-75"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950 via-emerald-950/75 to-transparent" />
        <div className="relative mx-auto flex min-h-[650px] max-w-7xl items-center px-5 py-24">
          <div className="max-w-3xl text-white">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-300/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-200">
              <MapPinned size={15} /> Selamat datang di portal resmi
            </div>
            <h1 className="font-serif text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
              Padang Lua,
              <br />
              <span className="text-amber-300">
                Nagari yang tumbuh bersama.
              </span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-emerald-50/85">
              Akses informasi, data pembangunan, layanan administrasi, dan peta
              wilayah nagari secara terbuka dalam satu pintu.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/layanan"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 font-bold text-emerald-950 transition hover:bg-amber-300"
              >
                Ajukan Surat <ArrowRight size={18} />
              </Link>
              <Link
                href="/peta"
                className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-6 py-3.5 font-bold backdrop-blur transition hover:bg-white/20"
              >
                Jelajahi Peta
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-12 grid max-w-7xl gap-4 px-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, note, icon: Icon }) => (
          <article
            key={label}
            className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-900/8"
          >
            <div className="flex items-start justify-between">
              <p className="text-sm font-semibold text-slate-500">{label}</p>
              <span className="rounded-lg bg-emerald-50 p-2 text-emerald-700">
                <Icon size={18} />
              </span>
            </div>
            <p className="mt-3 text-3xl font-black tracking-tight text-slate-900">
              {value}
            </p>
            <p className="mt-2 text-xs text-slate-500">{note}</p>
          </article>
        ))}
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
        <div>
          <p className="section-kicker">Sambutan Wali Nagari</p>
          <h2 className="section-title">
            Melayani dengan data,
            <br />
            membangun dengan kebersamaan.
          </h2>
          <p className="mt-6 leading-8 text-slate-600">
            Assalamu&apos;alaikum Warahmatullahi Wabarakatuh. Portal ini menjadi
            ikhtiar kami menghadirkan pemerintahan nagari yang terbuka dan mudah
            dijangkau. Mari bersama menjaga semangat gotong royong serta
            mendorong kemajuan di Padang Lua.
          </p>
          <p className="mt-5 font-serif text-xl font-bold text-emerald-900">
            H. Yusrizal, S.Ag.
          </p>
          <p className="text-sm text-slate-500">Wali Nagari Padang Lua</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {quickServices.map(({ title, desc, icon: Icon, href }) => (
            <Link
              href={href}
              key={title}
              className="group rounded-2xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-xl"
            >
              <Icon className="text-emerald-700" size={26} />
              <h3 className="mt-5 font-bold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">{desc}</p>
              <ArrowRight
                className="mt-5 text-amber-600 transition group-hover:translate-x-1"
                size={18}
              />
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-emerald-50/70 py-24">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="section-kicker">Potensi Unggulan</p>
              <h2 className="section-title">
                Dari nagari, untuk masa depan.
              </h2>
            </div>
            <Link href="/data" className="font-bold text-emerald-800">
              Lihat semua potensi →
            </Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {potentials.map(({ title, desc, icon: Icon, tag }) => (
              <article
                key={title}
                className="rounded-2xl bg-white p-7 shadow-sm"
              >
                <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold uppercase text-amber-800">
                  {tag}
                </span>
                <Icon className="mt-8 text-emerald-700" size={36} />
                <h3 className="mt-5 font-serif text-2xl font-bold text-slate-900">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
  //fkasflk
}