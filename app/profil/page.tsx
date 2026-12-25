import {
  Building2,
  Compass,
  Flag,
  History,
  MapPin,
  Users,
} from 'lucide-react'
import { getPublicCmsData } from '@/lib/cms-store'
import { computeJorongTotals } from '@/lib/cms-types'
import { HoverExpandBox, HoverOverlayCard } from '@/components/ui/HoverInfoCard'
import { Reveal } from '@/components/ui/Reveal'
import { StackedCardCarousel } from '@/components/ui/StackedCardCarousel'
import { WaliNagariFrame } from '@/components/ui/WaliNagariFrame'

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

  return (
    <main className="animate-page-enter">
      <section className="page-hero page-hero-pattern">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal variant="up" immediate>
            <p className="section-kicker-dark">
              <Compass size={14} /> Mengenal Nagari
            </p>
            <h1 className="font-serif text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Profil {profile.namaNagari}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-stone-200">
              Gambaran sejarah, visi dan misi pembangunan, pembagian wilayah
              empat jorong, serta struktur pemerintahan {profile.namaNagari},{' '}
              {profile.kecamatan}, {profile.kabupaten}.
            </p>
            <div className="mt-5 flex flex-nowrap gap-2 overflow-x-auto pb-1 text-xs font-extrabold [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mt-7 sm:flex-wrap sm:gap-3 sm:pb-0">
              <span className="shrink-0 whitespace-nowrap rounded-full border border-amber-400/40 bg-amber-400/15 px-3.5 py-1.5 text-amber-300 sm:px-4">
                Kode Wilayah: 13.06.06.2001
              </span>
              <span className="shrink-0 whitespace-nowrap rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-white sm:px-4">
                Luas: {profile.luasWilayah}
              </span>
              <span className="shrink-0 whitespace-nowrap rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-white sm:px-4">
                Penduduk: {totals.penduduk.toLocaleString('id-ID')} jiwa
              </span>
              <span className="shrink-0 whitespace-nowrap rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-white sm:px-4">
                {jorong.length} Wilayah Jorong
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="page-shell space-y-11 sm:space-y-16 lg:space-y-20">
        {/* Sejarah & Poin Sorotan Interaktif */}
        <section className="grid gap-6 sm:gap-10 lg:grid-cols-[1.05fr_.95fr] lg:items-start">
          <Reveal variant="right">
            <div className="panel-elevated border-l-4 border-l-emerald-800 p-5 sm:p-8">
              <div className="inline-flex rounded-xl bg-emerald-950 p-2.5 text-amber-300 sm:p-3">
                <History size={20} />
              </div>
              <p className="section-kicker mt-4 sm:mt-5">Sejarah &amp; Identitas</p>
              <h2 className="section-title text-2xl sm:text-4xl">
                Jejak sejarah di kaki Marapi.
              </h2>
              <div className="mt-4 space-y-3 text-sm leading-7 text-stone-700 sm:mt-6 sm:space-y-4 sm:text-base sm:leading-8">
                <p>{profile.sejarahParagraf1}</p>
                <p>{profile.sejarahParagraf2}</p>
              </div>
            </div>
          </Reveal>

          <Reveal variant="left" delay={100} className="min-w-0 space-y-3 sm:space-y-4">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-stone-600 sm:text-xs">
              <span className="md:hidden">Geser tumpukan kartu · ketuk untuk detail</span>
              <span className="hidden md:inline">
                Arahkan kursor pada tiap poin untuk penjelasan
              </span>
            </p>
            <StackedCardCarousel
              ariaLabel="Sorotan sejarah Nagari Padang Lua"
              desktopGridClassName="md:grid-cols-1 md:gap-4"
            >
              {sejarahHighlights.map((item) => (
                <HoverExpandBox
                  key={item.title}
                  detailBadge={item.badge}
                  detailText={item.detail}
                  className="h-full"
                >
                  <span className="inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-900">
                    {item.badge}
                  </span>
                  <h3 className="mt-2 font-serif text-lg font-bold text-stone-950 sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-stone-600 sm:text-sm">
                    {item.summary}
                  </p>
                </HoverExpandBox>
              ))}
            </StackedCardCarousel>
          </Reveal>
        </section>

        {/* Visi & Misi */}
        <section className="grid gap-5 sm:gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal variant="up">
            <article className="relative h-full overflow-hidden rounded-2xl border border-stone-800 bg-emerald-950 p-5 text-white shadow-xl sm:rounded-3xl sm:p-10">
              <div className="marawa-rule absolute inset-x-0 top-0 h-1.5" />
              <div className="inline-flex rounded-xl border border-amber-400/40 bg-amber-400/15 p-2.5 text-amber-300 sm:rounded-2xl sm:p-3">
                <Flag size={20} />
              </div>
              <p className="section-kicker-dark mt-4 sm:mt-6">Arah Pembangunan</p>
              <h2 className="font-serif text-2xl font-bold text-white sm:text-4xl">
                Visi Nagari
              </h2>
              <p className="mt-3 font-serif text-lg leading-8 text-amber-100 sm:mt-5 sm:text-xl sm:leading-9">
                &ldquo;{profile.visi}&rdquo;
              </p>

              <div className="mt-5 space-y-2.5 border-t border-white/15 pt-4 sm:mt-8 sm:pt-6">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-amber-300 sm:text-[11px]">
                  <span className="md:hidden">Pilar Visi · Geser tumpukan kartu</span>
                  <span className="hidden md:inline">
                    Pilar Visi (Arahkan kursor untuk makna)
                  </span>
                </p>
                <StackedCardCarousel
                  dark
                  ariaLabel="Pilar Visi Nagari Padang Lua"
                  desktopGridClassName="md:grid-cols-1 md:gap-2"
                >
                  {visiPillars.map((pillar, idx) => (
                    <HoverExpandBox
                      key={pillar.word}
                      dark
                      detailText={pillar.desc}
                      className="h-full py-3"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="rounded-md bg-amber-400/20 px-2 py-0.5 text-[10px] font-black text-amber-300">
                          0{idx + 1}
                        </span>
                        <span className="text-sm font-extrabold text-white">
                          {pillar.word}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-5 text-stone-300 md:hidden">
                        {pillar.desc}
                      </p>
                    </HoverExpandBox>
                  ))}
                </StackedCardCarousel>
              </div>
            </article>
          </Reveal>

          <Reveal variant="up" delay={120}>
            <article className="h-full rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:rounded-3xl sm:p-10">
              <div className="inline-flex rounded-xl bg-emerald-800 p-2.5 text-white sm:rounded-2xl sm:p-3">
                <Building2 size={20} />
              </div>
              <p className="section-kicker mt-4 sm:mt-6">Langkah Strategis</p>
              <h2 className="font-serif text-2xl font-bold text-stone-950 sm:text-4xl">
                Misi Nagari
              </h2>
              <p className="mt-1.5 text-xs text-stone-600 sm:mt-2 sm:text-sm">
                <span className="md:hidden">
                  Geser tumpukan kartu misi · ketuk untuk rincian program.
                </span>
                <span className="hidden md:inline">
                  Arahkan kursor pada tiap poin misi untuk melihat fokus
                  programnya.
                </span>
              </p>
              <StackedCardCarousel
                ariaLabel="Misi Nagari Padang Lua"
                desktopGridClassName="md:grid-cols-1 md:gap-3"
                className="mt-4 sm:mt-6"
              >
                {profile.misi.map((item, idx) => (
                  <HoverExpandBox
                    key={`${idx}-${item}`}
                    detailBadge={`Fokus Pelaksanaan Misi 0${idx + 1}`}
                    detailText={
                      misiDetails[idx] ??
                      'Dijalankan secara terpadu oleh Pemerintah Nagari bersama perangkat jorong dan masyarakat.'
                    }
                    className="h-full"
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
              </StackedCardCarousel>
            </article>
          </Reveal>
        </section>

        {/* Empat Jorong Interaktif (Swipe Rail on Mobile) */}
        <section>
          <Reveal variant="up">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="section-kicker">Pemerintahan Wilayah</p>
                <h2 className="section-title">Empat jorong, satu tujuan.</h2>
              </div>
              <p className="text-[11px] font-bold text-stone-600 sm:text-xs">
                <span className="md:hidden">Geser tumpukan jorong · ketuk detail</span>
                <span className="hidden md:inline">
                  Arahkan kursor pada kotak jorong untuk statistik lengkap
                </span>
              </p>
            </div>
          </Reveal>

          <Reveal variant="up" delay={70}>
            <StackedCardCarousel
              ariaLabel="Empat jorong Nagari Padang Lua"
              desktopGridClassName="md:grid-cols-2 md:gap-5 lg:grid-cols-4"
              className="mt-6 sm:mt-8"
            >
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
                    className="min-h-[245px] md:min-h-[275px]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-xl bg-emerald-950 p-2.5 text-amber-300">
                        <Users size={18} />
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-2.5 py-1 text-[11px] font-bold text-stone-700">
                        <MapPin size={11} className="text-emerald-800" /> Jorong
                        0{index + 1}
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
                      <b className="text-sm text-stone-950">
                        {item.kepalaJorong}
                      </b>
                    </p>
                  </HoverOverlayCard>
                )
              })}
            </StackedCardCarousel>
          </Reveal>
        </section>

        {/* Struktur Organisasi dengan Bingkai Foto Wali Nagari & Bamus */}
        <Reveal variant="scale">
          <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:rounded-3xl sm:p-10 lg:p-12">
            <p className="section-kicker">Struktur Organisasi</p>
            <h2 className="font-serif text-2xl font-bold text-stone-950 sm:text-4xl">
              Pemerintahan Nagari &amp; Bamus
            </h2>
            <div className="mt-2 flex flex-wrap items-end justify-between gap-2">
              <p className="max-w-2xl text-xs text-stone-600 sm:text-sm">
                Ketuk atau arahkan kursor pada bingkai foto pimpinan untuk melihat
                tugas pokok dan fungsi pelayanan.
              </p>
              <span className="text-[11px] font-bold text-stone-500 md:hidden">
                Geser tumpukan pimpinan
              </span>
            </div>

            <StackedCardCarousel
              ariaLabel="Struktur Pimpinan Nagari Padang Lua"
              desktopGridClassName="md:grid-cols-2 md:items-center md:gap-8 lg:grid-cols-3"
              className="mt-6 sm:mt-10"
            >
              <WaliNagariFrame
                compact
                name={profile.waliNagari}
                nagariName={profile.namaNagari}
                fotoUrl={profile.fotoWaliNagari}
                title={`Wali Nagari ${profile.namaNagari.replace(/^Nagari\s+/i, '')}`}
              />

              <WaliNagariFrame
                compact
                name={profile.ketuaBamus}
                nagariName={profile.namaNagari}
                fotoUrl={profile.fotoKetuaBamus}
                title="Ketua Bamus Padang Lua"
                badge="Badan Permusyawaratan"
                quote="Menyalurkan aspirasi anak nagari, memperkuat musyawarah, serta mengawal tata kelola pemerintahan yang bersih dan transparan."
                mandate="Aspirasi & Pengawasan"
              />

              <WaliNagariFrame
                compact
                name={profile.sekretarisNagari}
                nagariName={profile.namaNagari}
                fotoUrl={profile.fotoSekretarisNagari}
                title="Sekretaris Nagari Padang Lua"
                badge="Sekretariat Nagari"
                quote="Mengkoordinasikan administrasi pemerintahan, tata kelola persuratan warga, perencanaan APBNagari, serta pelaporan satu data nagari."
                mandate="Tata Usaha & Satu Data"
              />
            </StackedCardCarousel>
          </section>
        </Reveal>
      </div>
    </main>
  )
}
