import {
  Award,
  Building2,
  Compass,
  Flag,
  History,
  Landmark,
  MapPin,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { getPublicCmsData } from '@/lib/cms-store'
import { computeJorongTotals } from '@/lib/cms-types'
import { HoverExpandBox, HoverOverlayCard } from '@/components/ui/HoverInfoCard'

const sejarahHighlights = [
  {
    badge: 'Geografis',
    title: 'Kawasan Subur Kaki Gunung Marapi',
    summary: 'Dataran tinggi beriklim sejuk di Kecamatan Banuhampu.',
    detail:
      'Tanah vulkanik yang subur menjadikan wilayah Nagari Padang Lua ideal bagi pertanian hortikultura bernilai ekonomi tinggi sepanjang tahun.',
  },
  {
    badge: 'Ekonomi & Niaga',
    title: 'Simpul Perdagangan Strategis',
    summary: 'Berdekatan langsung dengan Kota Bukittinggi.',
    detail:
      'Kedekatan akses jalan lintas utama menjadikan Pasar Padang Lua salah satu pusat distribusi sayuran dan komoditas lokal terpenting di Kabupaten Agam.',
  },
  {
    badge: 'Adat & Kebersamaan',
    title: 'Empat Jorong dalam Semangat Saiyo Sakato',
    summary: 'Sinergi pemerintahan nagari, Bamus, dan lembaga adat.',
    detail:
      'Padang Lua I, Padang Lua II, Salimpariak, dan Bintuangan bergerak bersama dalam perencanaan musrenbang, pelayanan publik, dan pelestarian tradisi Minangkabau.',
  },
]

const misiDetails = [
  'Mempercepat layanan surat menyurat daring, keterbukaan informasi, dan standar waktu layanan yang ramah serta bebas pungutan.',
  'Mendorong produktivitas petani hortikultura, penguatan UMKM pasar nagari, serta akses permodalan dan pemasaran hasil lokal.',
  'Melibatkan Bamus, kepala jorong, tokoh adat, dan pemuda secara aktif melalui Musrenbang dan keterbukaan APBNagari.',
  'Menjaga nilai Adat Basandi Syarak, menghidupkan kegiatan surau, serta mengelola lingkungan dan tata ruang permukiman berkelanjutan.',
]

const visiPillars = [
  {
    word: 'Maju',
    desc: 'Infrastruktur nagari, layanan digital, dan kualitas SDM terus berkembang mengikuti kebutuhan zaman.',
  },
  {
    word: 'Mandiri',
    desc: 'Ekonomi lokal berbasis pertanian hortikultura dan UMKM tumbuh kuat menopang kesejahteraan warga.',
  },
  {
    word: 'Beradat',
    desc: 'Nilai luhur Minangkabau dan gotong royong tetap menjadi landasan kehidupan bermasyarakat.',
  },
  {
    word: 'Sejahtera',
    desc: 'Peningkatan kelayakan hunian (RLH), kesehatan, pendidikan, dan perlindungan sosial yang merata.',
  },
  {
    word: 'Transparan',
    desc: 'Keterbukaan data kependudukan, WebGIS, dan realisasi APBNagari dapat diakses publik kapan saja.',
  },
]

export default async function ProfilePage() {
  const { profile, jorong } = await getPublicCmsData()
  const totals = computeJorongTotals(jorong)

  const leadership = [
    {
      role: 'Wali Nagari',
      name: profile.waliNagari,
      icon: Landmark,
      accent: 'crimson' as const,
      badge: 'Pimpinan Pemerintahan',
      detail:
        'Memimpin penyelenggaraan pemerintahan nagari, pelaksanaan pembangunan, pembinaan kemasyarakatan, dan pemberdayaan masyarakat Nagari Padang Lua.',
      metrics: [
        { label: 'Fokus', value: 'Kebijakan & Pelayanan' },
        { label: 'Koordinasi', value: `${jorong.length} Kepala Jorong` },
      ],
    },
    {
      role: 'Sekretaris Nagari',
      name: profile.sekretarisNagari,
      icon: ShieldCheck,
      accent: 'gold' as const,
      badge: 'Sekretariat Nagari',
      detail:
        'Mengkoordinasikan administrasi pemerintahan, tata kelola persuratan warga, perencanaan APBNagari, serta pelaporan satu data nagari.',
      metrics: [
        { label: 'Fokus', value: 'Tata Usaha & Data' },
        { label: 'Layanan', value: 'Surat & Arsip' },
      ],
    },
    {
      role: 'Ketua Bamus',
      name: profile.ketuaBamus,
      icon: Award,
      accent: 'obsidian' as const,
      badge: 'Badan Permusyawaratan',
      detail:
        'Menampung dan menyalurkan aspirasi anak nagari, membahas Peraturan Nagari, serta melakukan pengawasan kinerja pemerintahan nagari secara partisipatif.',
      metrics: [
        { label: 'Fokus', value: 'Aspirasi & Pengawasan' },
        { label: 'Forum', value: 'Musyawarah Nagari' },
      ],
    },
  ]

  return (
    <main>
      <section className="page-hero page-hero-pattern">
        <div className="mx-auto max-w-7xl px-5">
          <p className="section-kicker-dark">
            <Compass size={14} /> Mengenal Nagari
          </p>
          <h1 className="font-serif text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Profil {profile.namaNagari}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-stone-200">
            Gambaran sejarah, visi dan misi pembangunan, pembagian wilayah empat
            jorong, serta struktur pemerintahan {profile.namaNagari},{' '}
            {profile.kecamatan}, {profile.kabupaten}.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 text-xs font-extrabold">
            <span className="rounded-full border border-amber-400/40 bg-amber-400/15 px-4 py-1.5 text-amber-300">
              Kode Wilayah: 13.06.06.2001
            </span>
            <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-white">
              Luas: {profile.luasWilayah}
            </span>
            <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-white">
              Penduduk: {totals.penduduk.toLocaleString('id-ID')} jiwa
            </span>
            <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-white">
              {jorong.length} Wilayah Jorong
            </span>
          </div>
        </div>
      </section>

      <div className="page-shell space-y-20">
        {/* Sejarah & Poin Sorotan Interaktif */}
        <section className="grid gap-10 lg:grid-cols-[1.05fr_.95fr] lg:items-start">
          <div className="panel-elevated border-l-4 border-l-emerald-800 p-8">
            <div className="inline-flex rounded-xl bg-emerald-950 p-3 text-amber-300">
              <History size={22} />
            </div>
            <p className="section-kicker mt-5">Sejarah &amp; Identitas</p>
            <h2 className="section-title text-3xl sm:text-4xl">
              Jejak sejarah di kaki Marapi.
            </h2>
            <div className="mt-6 space-y-4 text-base leading-8 text-stone-700">
              <p>{profile.sejarahParagraf1}</p>
              <p>{profile.sejarahParagraf2}</p>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-stone-600">
              Arahkan kursor pada setiap poin untuk penjelasan lengkap
            </p>
            {sejarahHighlights.map((item) => (
              <HoverExpandBox
                key={item.title}
                detailBadge={item.badge}
                detailText={item.detail}
              >
                <span className="inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-900">
                  {item.badge}
                </span>
                <h3 className="mt-2 font-serif text-xl font-bold text-stone-950">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-stone-600">{item.summary}</p>
              </HoverExpandBox>
            ))}
          </div>
        </section>

        {/* Visi & Misi */}
        <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <article className="relative overflow-hidden rounded-3xl border border-stone-800 bg-emerald-950 p-8 text-white shadow-xl sm:p-10">
            <div className="marawa-rule absolute inset-x-0 top-0 h-1.5" />
            <div className="inline-flex rounded-2xl border border-amber-400/40 bg-amber-400/15 p-3 text-amber-300">
              <Flag size={24} />
            </div>
            <p className="section-kicker-dark mt-6">Arah Pembangunan</p>
            <h2 className="font-serif text-3xl font-bold text-white sm:text-4xl">
              Visi Nagari
            </h2>
            <p className="mt-5 font-serif text-xl leading-9 text-amber-100">
              &ldquo;{profile.visi}&rdquo;
            </p>

            <div className="mt-8 space-y-2.5 border-t border-white/15 pt-6">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-amber-300">
                Pilar Visi (Arahkan kursor untuk makna)
              </p>
              <div className="grid gap-2">
                {visiPillars.map((pillar) => (
                  <HoverExpandBox
                    key={pillar.word}
                    dark
                    detailText={pillar.desc}
                    className="py-3"
                  >
                    <span className="text-sm font-extrabold text-white">
                      {pillar.word}
                    </span>
                  </HoverExpandBox>
                ))}
              </div>
            </div>
          </article>

          <article className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm sm:p-10">
            <div className="inline-flex rounded-2xl bg-emerald-800 p-3 text-white">
              <Building2 size={24} />
            </div>
            <p className="section-kicker mt-6">Langkah Strategis</p>
            <h2 className="font-serif text-3xl font-bold text-stone-950 sm:text-4xl">
              Misi Nagari
            </h2>
            <p className="mt-2 text-sm text-stone-600">
              Arahkan kursor pada tiap poin misi untuk melihat fokus programnya.
            </p>
            <div className="mt-6 space-y-3">
              {profile.misi.map((item, idx) => (
                <HoverExpandBox
                  key={`${idx}-${item}`}
                  detailBadge={`Fokus Pelaksanaan Misi 0${idx + 1}`}
                  detailText={
                    misiDetails[idx] ??
                    'Dijalankan secara terpadu oleh Pemerintah Nagari bersama perangkat jorong dan masyarakat.'
                  }
                >
                  <div className="flex items-start gap-3">
                    <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-emerald-950 text-xs font-extrabold text-amber-300">
                      0{idx + 1}
                    </span>
                    <p className="pt-0.5 text-sm font-bold leading-6 text-stone-900">
                      {item}
                    </p>
                  </div>
                </HoverExpandBox>
              ))}
            </div>
          </article>
        </section>

        {/* Empat Jorong Interaktif */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="section-kicker">Pemerintahan Wilayah</p>
              <h2 className="section-title">Empat jorong, satu tujuan.</h2>
            </div>
            <p className="text-xs font-bold uppercase tracking-wider text-stone-600">
              Arahkan kursor pada kotak jorong untuk statistik lengkap
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {jorong.map((item, index) => {
              const penduduk = item.lakiLaki + item.perempuan
              const totalHouses = Math.max(1, item.rlh + item.rtlh)
              const rlhPct = Math.round((item.rlh / totalHouses) * 100)
              const accents = ['crimson', 'gold', 'obsidian', 'crimson'] as const
              return (
                <HoverOverlayCard
                  key={item.id}
                  accent={accents[index % accents.length]}
                  detailBadge={`Statistik ${item.nama}`}
                  detailTitle={`Kepala Jorong: ${item.kepalaJorong}`}
                  detailText={`Total ${penduduk.toLocaleString('id-ID')} jiwa dengan tingkat kelayakan hunian ${rlhPct}% (${item.rlh} RLH dan ${item.rtlh} RTLH).`}
                  detailMetrics={[
                    {
                      label: 'Laki / Perempuan',
                      value: `${item.lakiLaki} / ${item.perempuan}`,
                    },
                    {
                      label: 'RLH · PKH',
                      value: `${rlhPct}% · ${item.pkh} KK`,
                    },
                  ]}
                  detailHref="/data"
                  detailHrefLabel="Lihat di Infografis"
                  className="min-h-[275px]"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-xl bg-emerald-950 p-2.5 text-amber-300">
                      <Users size={18} />
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-2.5 py-1 text-[11px] font-bold text-stone-700">
                      <MapPin size={11} className="text-emerald-800" /> Jorong 0
                      {index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-bold text-stone-950">
                    {item.nama}
                  </h3>
                  <p className="mt-2 text-3xl font-black text-emerald-800">
                    {penduduk.toLocaleString('id-ID')}{' '}
                    <span className="text-sm font-bold text-stone-600">
                      jiwa
                    </span>
                  </p>
                  <p className="mt-4 border-t border-stone-200 pt-3 text-xs text-stone-600">
                    Kepala Jorong
                    <br />
                    <b className="text-sm text-stone-950">{item.kepalaJorong}</b>
                  </p>
                </HoverOverlayCard>
              )
            })}
          </div>
        </section>

        {/* Struktur Organisasi */}
        <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm sm:p-12">
          <p className="section-kicker">Struktur Organisasi</p>
          <h2 className="font-serif text-3xl font-bold text-stone-950 sm:text-4xl">
            Pemerintahan Nagari &amp; Bamus
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-stone-600">
            Arahkan kursor pada masing-masing jabatan untuk melihat tugas pokok
            dan fungsi dalam pelayanan masyarakat.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {leadership.map((leader) => {
              const Icon = leader.icon
              return (
                <HoverOverlayCard
                  key={leader.role}
                  accent={leader.accent}
                  detailBadge={leader.badge}
                  detailTitle={leader.role}
                  detailText={leader.detail}
                  detailMetrics={leader.metrics}
                  className="min-h-[250px]"
                >
                  <div className="inline-flex rounded-xl bg-emerald-950 p-3 text-amber-300">
                    <Icon size={20} />
                  </div>
                  <p className="mt-4 text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                    {leader.role}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-bold text-stone-950">
                    {leader.name}
                  </h3>
                </HoverOverlayCard>
              )
            })}
          </div>
        </section>
      </div>
    </main>
  )
}
