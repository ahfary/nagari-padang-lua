import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  Award,
  BarChart3,
  CalendarDays,
  FileText,
  Home,
  Landmark,
  Map,
  MapPinned,
  Newspaper,
  Quote,
  ShieldCheck,
  Sprout,
  Store,
  Users,
  WalletCards,
} from 'lucide-react'
import { getPublicCmsData } from '@/lib/cms-store'
import { computeJorongTotals } from '@/lib/cms-types'
import { HeroCarousel, type CarouselSlide } from '@/components/home/HeroCarousel'
import { AnnouncementTicker } from '@/components/home/AnnouncementTicker'
import { PopulationRings } from '@/components/home/PopulationRings'
import { GalleryShowcase } from '@/components/home/GalleryShowcase'
import { HoverExpandBox, HoverOverlayCard } from '@/components/ui/HoverInfoCard'
import { Reveal } from '@/components/ui/Reveal'
import { StackedCardCarousel } from '@/components/ui/StackedCardCarousel'
import { WaliNagariFrame } from '@/components/ui/WaliNagariFrame'

export default async function HomePage() {
  const { profile, jorong, apbNagari, berita, sdgs } = await getPublicCmsData()
  const totals = computeJorongTotals(jorong)
  const totalHouses = Math.max(1, totals.rlh + totals.rtlh)
  const rlhPercent = Math.round((totals.rlh / totalHouses) * 100)
  const avgPerKk =
    profile.kepalaKeluarga > 0
      ? (totals.penduduk / profile.kepalaKeluarga).toFixed(1).replace('.', ',')
      : '3,5'

  const slides: CarouselSlide[] = [
    {
      id: 'portal-resmi',
      tabLabel: 'Beranda Nagari',
      kicker: `Portal Resmi · ${profile.kecamatan} · ${profile.kabupaten}`,
      titleLead: 'Padang Lua,',
      titleHighlight: profile.heroTagline,
      description: profile.heroDeskripsi,
      image: '/images/padang-lua-hero.png',
      imageAlt: 'Hamparan persawahan dan pegunungan di Nagari Padang Lua',
      primaryCta: { label: 'Ajukan Surat Online', href: '/layanan' },
      secondaryCta: { label: 'Jelajahi Peta WebGIS', href: '/peta' },
      spotlights: [
        {
          label: 'Total Penduduk',
          value: `${totals.penduduk.toLocaleString('id-ID')} jiwa`,
        },
        { label: 'Wilayah Administrasi', value: `${jorong.length} Jorong Aktif` },
        { label: 'Luas Wilayah', value: profile.luasWilayah },
      ],
    },
    {
      id: 'hortikultura',
      tabLabel: 'Potensi Pertanian',
      kicker: 'Hortikultura Dataran Tinggi · Kaki Marapi',
      titleLead: 'Lahan Subur,',
      titleHighlight: 'Penggerak Ekonomi Nagari.',
      description:
        'Komoditas cabai, sayuran daun, dan hasil hortikultura segar dari lahan pertanian subur Padang Lua menjadi simpul pasokan unggulan kawasan Banuhampu dan Bukittinggi.',
      image: '/images/carousel-hortikultura.jpg',
      imageAlt: 'Pertanian hortikultura subur di dataran tinggi Nagari Padang Lua',
      primaryCta: { label: 'Lihat Infografis Data', href: '/data' },
      secondaryCta: { label: 'Kenali Profil Nagari', href: '/profil' },
      spotlights: [
        {
          label: 'Indeks SDGs Nagari',
          value: `${sdgs.skorUtama.toFixed(1).replace('.', ',')} / 100`,
        },
        { label: 'Penerima PKH Aktif', value: `${totals.pkh.toLocaleString('id-ID')} KK` },
        { label: 'Sentra Ekonomi', value: 'Pasar Padang Lua' },
      ],
    },
    {
      id: 'budaya-marawa',
      tabLabel: 'Adat & Budaya',
      kicker: 'Adat Basandi Syarak · Marawa Minangkabau',
      titleLead: 'Berakar pada Adat,',
      titleHighlight: 'Maju dengan Kebersamaan.',
      description:
        'Pemerintah Nagari bersama Bamus, Niniak Mamak, dan masyarakat empat jorong merawat tradisi Minangkabau sembari membangun tata kelola pemerintahan yang modern dan terbuka.',
      image: '/images/carousel-budaya-marawa.jpg',
      imageAlt: 'Rumah Gadang dan Marawa budaya Minangkabau di Nagari Padang Lua',
      primaryCta: { label: 'Profil & Pemerintahan', href: '/profil' },
      secondaryCta: { label: 'Berita & Transparansi', href: '/berita' },
      spotlights: [
        { label: 'Wali Nagari', value: profile.waliNagari },
        { label: `APBNagari ${apbNagari.tahun}`, value: apbNagari.totalBelanjaLabel },
        { label: 'Publikasi Aktif', value: `${berita.length} Kabar Nagari` },
      ],
    },
    {
      id: 'webgis-rumah',
      tabLabel: 'WebGIS & Peta',
      kicker: 'WebGIS Interaktif · Peta Resmi 2024',
      titleLead: 'Pemetaan Wilayah,',
      titleHighlight: 'Akurat & Terbuka.',
      description:
        'Pantau batas administrasi empat jorong dan indikator kelayakan hunian (RLH/RTLH) secara interaktif berdasarkan kolaborasi Pemerintah Nagari bersama LPPM Universitas Andalas.',
      image: '/images/peta-resmi-padang-lua.webp',
      imageAlt: 'Peta Batas Administrasi Nagari Padang Lua 2024',
      primaryCta: { label: 'Buka Peta Interaktif', href: '/peta' },
      secondaryCta: { label: 'Statistik Hunian', href: '/data' },
      spotlights: [
        {
          label: 'Rumah Layak Huni',
          value: `${totals.rlh.toLocaleString('id-ID')} (${rlhPercent}%)`,
        },
        { label: 'Perlu Intervensi', value: `${totals.rtlh.toLocaleString('id-ID')} RTLH` },
        { label: 'Skala Peta Resmi', value: '1 : 5.500 (2024)' },
      ],
    },
  ]

  const tickerItems = [
    ...berita.map((b) => ({
      id: b.id,
      category: b.kategori,
      label: b.judul,
      href: '/berita',
    })),
    {
      id: 'layanan-online',
      category: 'Layanan',
      label:
        'Pengajuan Surat Domisili, SKTM, SKU & Pengantar KTP/KK kini tersedia 24 jam secara online.',
      href: '/layanan',
    },
    {
      id: 'apbn-info',
      category: `APBNagari ${apbNagari.tahun}`,
      label: `Total belanja nagari ${apbNagari.totalBelanjaLabel} — pantau alokasi secara terbuka.`,
      href: '/berita',
    },
  ]

  const stats = [
    {
      label: 'Total Penduduk',
      value: totals.penduduk.toLocaleString('id-ID'),
      note: `${totals.lakiLaki.toLocaleString('id-ID')} L · ${totals.perempuan.toLocaleString('id-ID')} P`,
      icon: Users,
      accent: 'crimson' as const,
      detailBadge: 'Demografi Nagari',
      detailTitle: 'Sebaran Penduduk 4 Jorong',
      detailText: `Penduduk Nagari Padang Lua terdata sebanyak ${totals.penduduk.toLocaleString('id-ID')} jiwa dengan komposisi seimbang di seluruh jorong.`,
      detailMetrics: [
        { label: 'Laki-laki', value: `${totals.lakiLaki.toLocaleString('id-ID')} jiwa` },
        { label: 'Perempuan', value: `${totals.perempuan.toLocaleString('id-ID')} jiwa` },
      ],
      detailHref: '/data',
      detailHrefLabel: 'Buka Infografis Penduduk',
    },
    {
      label: 'Kepala Keluarga',
      value: profile.kepalaKeluarga.toLocaleString('id-ID'),
      note: `Tersebar di ${jorong.length} jorong aktif`,
      icon: WalletCards,
      accent: 'gold' as const,
      detailBadge: 'Kependudukan & Sosial',
      detailTitle: 'Basis Keluarga Terdata',
      detailText: `Rata-rata ${avgPerKk} jiwa per Kepala Keluarga. Data KK menjadi rujukan utama layanan surat administrasi dan penyaluran bantuan sosial.`,
      detailMetrics: [
        { label: 'Jumlah Jorong', value: `${jorong.length} Wilayah` },
        { label: 'Penerima PKH', value: `${totals.pkh.toLocaleString('id-ID')} KK` },
      ],
      detailHref: '/layanan',
      detailHrefLabel: 'Akses Layanan Surat',
    },
    {
      label: 'Luas Wilayah',
      value: profile.luasWilayah,
      note: 'Permukiman, pasar & pertanian',
      icon: Map,
      accent: 'obsidian' as const,
      detailBadge: 'Geografis & Batas',
      detailTitle: 'Wilayah Strategis Banuhampu',
      detailText:
        'Terletak di kaki Gunung Marapi dan berbatasan langsung dengan jalur utama menuju Bukittinggi. Batas resmi ditetapkan bersama LPPM UNAND 2024.',
      detailMetrics: [
        { label: 'Kode Wilayah', value: '13.06.06.2001' },
        { label: 'Skala Peta', value: '1 : 5.500' },
      ],
      detailHref: '/profil',
      detailHrefLabel: 'Lihat Profil Wilayah',
    },
    {
      label: 'Kelayakan Rumah',
      value: `${totals.rlh.toLocaleString('id-ID')} RLH`,
      note: `${totals.rtlh.toLocaleString('id-ID')} rumah perlu intervensi`,
      icon: Home,
      accent: 'crimson' as const,
      detailBadge: 'Indikator Hunian',
      detailTitle: `${rlhPercent}% Hunian Layak`,
      detailText:
        'Penilaian kelayakan mencakup kondisi atap, dinding, lantai, sanitasi, dan akses air bersih untuk prioritas bedah rumah nagari.',
      detailMetrics: [
        { label: 'Layak (RLH)', value: `${totals.rlh.toLocaleString('id-ID')} unit` },
        { label: 'RTLH', value: `${totals.rtlh.toLocaleString('id-ID')} unit` },
      ],
      detailHref: '/peta',
      detailHrefLabel: 'Pantau di WebGIS',
    },
  ]

  const quickServices = [
    {
      title: 'Layanan Surat Online',
      desc: 'Ajukan surat keterangan & sampaikan aspirasi warga secara daring.',
      icon: FileText,
      href: '/layanan',
      accent: 'crimson' as const,
      detailBadge: 'Pelayanan Satu Pintu',
      detailText:
        'Melayani Surat Domisili, SKTM, Surat Keterangan Usaha (SKU), Pengantar KTP/KK, serta saluran Pengaduan & Aspirasi Warga.',
      detailMetrics: [
        { label: 'Biaya Layanan', value: 'Gratis (Rp 0)' },
        { label: 'Verifikasi', value: '1 Hari Kerja' },
      ],
    },
    {
      title: 'WebGIS Kelayakan Rumah',
      desc: 'Pantau sebaran RLH dan RTLH di setiap jorong secara visual.',
      icon: MapPinned,
      href: '/peta',
      accent: 'gold' as const,
      detailBadge: 'Peta Interaktif 2024',
      detailText:
        'Menampilkan lapisan peta resmi 2024, poligon 4 jorong, filter status hunian, dan unduhan peta PDF resmi.',
      detailMetrics: [
        { label: 'Sumber Batas', value: 'LPPM UNAND' },
        { label: 'Unduh Peta', value: 'Format PDF' },
      ],
    },
    {
      title: 'Infografis Terbuka',
      desc: 'Data kependudukan, bansos, dan SDGs yang mudah dibaca.',
      icon: BarChart3,
      href: '/data',
      accent: 'obsidian' as const,
      detailBadge: 'Satu Data Nagari',
      detailText:
        'Visualisasi grafik interaktif lintas 5 tema (Kependudukan, Wilayah, Bansos, SDGs, Potensi) dengan filter dinamis per jorong.',
      detailMetrics: [
        { label: 'Skor SDGs', value: sdgs.skorUtama.toFixed(1).replace('.', ',') },
        { label: 'Tema Data', value: '5 Modul' },
      ],
    },
    {
      title: 'Transparansi APBNagari',
      desc: 'Lihat arah belanja dan prioritas pembangunan nagari.',
      icon: WalletCards,
      href: '/berita',
      accent: 'crimson' as const,
      detailBadge: `APBNagari ${apbNagari.tahun}`,
      detailText:
        'Menyajikan porsi belanja pemerintahan, pembangunan, pemberdayaan, dan pembinaan masyarakat bersama kabar kegiatan nagari.',
      detailMetrics: [
        { label: 'Total Belanja', value: apbNagari.totalBelanjaLabel },
        { label: 'Alokasi', value: `${apbNagari.alokasi.length} Bidang` },
      ],
    },
  ]

  const potentials = [
    {
      title: 'Hortikultura Dataran Tinggi',
      desc: 'Cabai, sayuran daun, dan komoditas segar dengan rantai pasok ke Bukittinggi.',
      icon: Sprout,
      tag: 'Pertanian',
      accent: 'crimson' as const,
      detailBadge: 'Sektor Unggulan 01',
      detailText:
        'Ketinggian wilayah dan tanah vulkanik kaki Marapi menjadikan Padang Lua I dan Salimpariak sentra cabai merah, kol, sawi, serta tomat bernilai ekonomi tinggi.',
      detailMetrics: [
        { label: 'Sentra Utama', value: 'Padang Lua I & Salimpariak' },
        { label: 'Pemasaran', value: 'Agam & Bukittinggi' },
      ],
      detailHref: '/data',
      detailHrefLabel: 'Lihat Data Potensi',
    },
    {
      title: 'Pasar & Perdagangan',
      desc: 'Simpul ekonomi lokal yang hidup dan melayani kawasan Banuhampu.',
      icon: Store,
      tag: 'Ekonomi',
      accent: 'gold' as const,
      detailBadge: 'Sektor Unggulan 02',
      detailText:
        'Pasar Padang Lua merupakan pusat transaksi sayur-mayur dan UMKM strategis yang menghubungkan petani dataran tinggi dengan pedagang lintas daerah.',
      detailMetrics: [
        { label: 'Dukungan Nagari', value: 'SKU & UMKM' },
        { label: 'Jangkauan', value: 'Regional Sumbar' },
      ],
      detailHref: '/layanan',
      detailHrefLabel: 'Urus Surat Usaha',
    },
    {
      title: 'Budaya Minangkabau',
      desc: 'Tradisi, surau, dan semangat gotong royong yang terus diwariskan.',
      icon: Landmark,
      tag: 'Budaya',
      accent: 'obsidian' as const,
      detailBadge: 'Sektor Unggulan 03',
      detailText:
        'Filosofi Adat Basandi Syarak, Syarak Basandi Kitabullah serta semangat Saiyo Sakato menggerakkan gotong royong, surau, dan festival anak nagari.',
      detailMetrics: [
        { label: 'Kelembagaan', value: 'Bamus & KAN' },
        { label: 'Aktivitas', value: 'Gotong Royong' },
      ],
      detailHref: '/profil',
      detailHrefLabel: 'Pelajari Sejarah Nagari',
    },
  ]

  const aparaturList = [
    {
      role: 'Sekretaris Nagari',
      name: profile.sekretarisNagari,
      note: 'Administrasi, arsip & koordinasi layanan kantor nagari.',
      badge: 'Sekretariat',
    },
    ...jorong.map((j) => ({
      role: `Kepala Jorong ${j.nama}`,
      name: j.kepalaJorong,
      note: `Pelayanan wilayah ${(j.lakiLaki + j.perempuan).toLocaleString('id-ID')} jiwa · ${j.rlh} RLH · ${j.pkh} PKH.`,
      badge: j.nama,
    })),
  ]

  const latestNews = berita.slice(0, 3)

  return (
    <main className="animate-page-enter">
      <HeroCarousel slides={slides} />

      {/* Live Running Announcement Ticker + WIB Clock */}
      <AnnouncementTicker items={tickerItems} />

      {/* Band 2: KPI Bento Strip (Compact 2x2 on Mobile, 4-col on Desktop) */}
      <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-5 sm:pt-12">
        <div className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-4">
          {stats.map((item, idx) => {
            const Icon = item.icon
            return (
              <Reveal key={item.label} variant="up" delay={idx * 75} immediate>
                <HoverOverlayCard
                  accent={item.accent}
                  detailBadge={item.detailBadge}
                  detailTitle={item.detailTitle}
                  detailText={item.detailText}
                  detailMetrics={item.detailMetrics}
                  detailHref={item.detailHref}
                  detailHrefLabel={item.detailHrefLabel}
                  className="min-h-[168px] sm:min-h-[260px]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-stone-600 sm:text-xs">
                      {item.label}
                    </p>
                    <span className="rounded-lg bg-emerald-950 p-1.5 text-amber-300 shadow-sm sm:rounded-xl sm:p-2.5">
                      <Icon size={15} className="sm:size-[18px]" />
                    </span>
                  </div>
                  <p className="mt-2.5 text-xl font-black tracking-tight text-stone-950 sm:mt-4 sm:text-3xl">
                    {item.value}
                  </p>
                  <p className="mt-1 line-clamp-2 text-[11px] font-semibold text-stone-600 sm:mt-1.5 sm:text-xs">
                    {item.note}
                  </p>
                </HoverOverlayCard>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* Band 3: Sambutan Wali Nagari + Bingkai Foto + Bamus & Aparatur */}
      <section className="mt-7 border-y border-stone-200/80 bg-white py-8 sm:mt-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-5">
          <div className="grid items-center gap-6 sm:gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal variant="right" className="lg:col-span-5">
              <WaliNagariFrame
                name={profile.waliNagari}
                nagariName={profile.namaNagari}
                fotoUrl={profile.fotoWaliNagari}
                title={`Wali Nagari ${profile.namaNagari.replace(/^Nagari\s+/i, '')}`}
              />
            </Reveal>

            <Reveal variant="left" delay={110} className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-50 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-amber-900 sm:px-3.5 sm:py-1.5 sm:text-[11px]">
                <Landmark size={13} className="text-emerald-800" /> Sambutan
                Wali Nagari
              </div>

              <h2 className="mt-3.5 font-serif text-2xl font-bold leading-[1.15] tracking-tight text-stone-950 sm:mt-5 sm:text-4xl lg:text-5xl">
                {profile.sambutanJudul}
              </h2>

              <div className="relative mt-4 rounded-2xl border border-stone-200 bg-[#faf7f0] p-4 sm:mt-7 sm:p-8">
                <div className="marawa-vertical absolute inset-y-4 left-0 w-1.5 rounded-r-full" />
                <Quote size={20} className="mb-2 text-emerald-800/35 sm:mb-3 sm:size-[26px]" />
                <p className="text-sm leading-7 text-stone-700 sm:text-[17px] sm:leading-8">
                  {profile.sambutanTeks}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-4 sm:mt-8 sm:gap-4 sm:pt-6">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-emerald-800 sm:text-xs">
                  Pemerintah {profile.namaNagari} · {profile.kecamatan}
                </p>
                <div className="flex flex-wrap gap-2.5 sm:gap-3">
                  <Link
                    href="/profil"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-950 px-4 py-2.5 text-xs font-extrabold text-amber-300 shadow-md transition hover:-translate-y-0.5 hover:bg-emerald-800 hover:text-white sm:px-5 sm:py-3"
                  >
                    Profil &amp; Struktur <ArrowRight size={14} />
                  </Link>
                  <Link
                    href="/layanan"
                    className="inline-flex items-center gap-1.5 rounded-xl border-2 border-stone-900 bg-white px-4 py-2.5 text-xs font-extrabold text-stone-950 transition hover:-translate-y-0.5 hover:bg-stone-950 hover:text-amber-300 sm:px-5 sm:py-3"
                  >
                    Layanan Warga
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Ketua Bamus + Jajaran Aparatur & Perangkat Nagari */}
          <Reveal variant="up" delay={120} className="mt-10 sm:mt-16">
            <div className="rounded-2xl border border-stone-200 bg-[#faf7f0] p-4 sm:rounded-3xl sm:p-8 lg:p-10">
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3 sm:mb-8">
                <div>
                  <p className="section-kicker mb-1">
                    <ShieldCheck size={14} /> Bamus &amp; Perangkat Nagari
                  </p>
                  <h3 className="font-serif text-xl font-bold text-stone-950 sm:text-3xl">
                    Pimpinan Bamus &amp; Aparatur Nagari
                  </h3>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-bold text-stone-500 md:hidden">
                    Geser tumpukan kartu
                  </span>
                  <Link
                    href="/profil"
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-800 hover:underline"
                  >
                    Struktur lengkap <ArrowRight size={13} />
                  </Link>
                </div>
              </div>

              <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-12">
                {/* Ketua Bamus Portrait Frame (Name Cleanly Below Photo) */}
                <div className="lg:col-span-4">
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
                </div>

                {/* Sekretaris Nagari + 4 Kepala Jorong (Stacked Card Carousel on Mobile) */}
                <StackedCardCarousel
                  ariaLabel="Jajaran Aparatur Nagari Padang Lua"
                  desktopGridClassName="md:grid-cols-2 md:gap-3.5"
                  className="lg:col-span-8"
                >
                  {aparaturList.map((person) => {
                    const initials = person.name
                      .split(/\s+/)
                      .filter((part) => /^[A-Za-z]/.test(part))
                      .slice(0, 2)
                      .map((p) => p[0]?.toUpperCase() ?? '')
                      .join('')
                    return (
                      <HoverExpandBox
                        key={`${person.role}-${person.name}`}
                        detailBadge={person.role}
                        detailText={person.note}
                        className="h-full"
                      >
                        <div className="flex items-center gap-3">
                          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-emerald-950 font-serif text-xs font-black text-amber-300 ring-1 ring-amber-400/35 transition group-hover:bg-emerald-800 group-hover:text-white sm:size-11 sm:text-sm">
                            {initials || <Award size={15} />}
                          </span>
                          <div className="min-w-0">
                            <span className="inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-amber-900 sm:text-[10px]">
                              {person.badge}
                            </span>
                            <p className="mt-0.5 truncate font-serif text-sm font-bold text-stone-950 sm:mt-1 sm:text-base">
                              {person.name}
                            </p>
                            <p className="truncate text-[11px] font-semibold text-stone-600 sm:text-xs">
                              {person.role}
                            </p>
                          </div>
                        </div>
                      </HoverExpandBox>
                    )
                  })}
                </StackedCardCarousel>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Band 4: Layanan Cepat Satu Pintu (Horizontal Swipe Rail on Mobile) */}
      <section className="py-8 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-5">
          <Reveal variant="up">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="section-kicker">Akses Digital Nagari</p>
                <h2 className="section-title">
                  Layanan &amp; Data Satu Pintu.
                </h2>
              </div>
              <p className="text-[11px] font-bold text-stone-600 sm:text-sm sm:font-normal">
                <span className="md:hidden">Geser tumpukan layanan · ketuk detail</span>
                <span className="hidden md:inline">
                  Arahkan kursor pada tiap kotak layanan untuk rincian dan akses
                  langsung.
                </span>
              </p>
            </div>
          </Reveal>

          <Reveal variant="up" delay={70}>
            <StackedCardCarousel
              ariaLabel="Layanan dan Data Satu Pintu"
              desktopGridClassName="md:grid-cols-2 md:gap-5 lg:grid-cols-4"
              className="mt-6 sm:mt-10"
            >
              {quickServices.map((service) => {
                const Icon = service.icon
                return (
                  <HoverOverlayCard
                    key={service.title}
                    accent={service.accent}
                    detailBadge={service.detailBadge}
                    detailTitle={service.title}
                    detailText={service.detailText}
                    detailMetrics={service.detailMetrics}
                    detailHref={service.href}
                    detailHrefLabel={`Buka ${service.title}`}
                    className="min-h-[260px] md:min-h-[270px]"
                  >
                    <span className="inline-flex rounded-xl bg-emerald-800 p-2.5 text-white shadow-md shadow-emerald-950/15 sm:p-3">
                      <Icon size={20} />
                    </span>
                    <h3 className="mt-4 font-serif text-lg font-bold text-stone-950 sm:mt-5 sm:text-xl">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-5 text-stone-600 sm:mt-2 sm:text-sm sm:leading-6">
                      {service.desc}
                    </p>
                  </HoverOverlayCard>
                )
              })}
            </StackedCardCarousel>
          </Reveal>
        </div>
      </section>

      {/* Band 5: Marawa Population Ring Donut Stats Band */}
      <PopulationRings
        totalPenduduk={totals.penduduk}
        lakiLaki={totals.lakiLaki}
        perempuan={totals.perempuan}
        kepalaKeluarga={profile.kepalaKeluarga}
        jumlahJorong={jorong.length}
        rlh={totals.rlh}
        rtlh={totals.rtlh}
      />

      {/* Band 6: Galeri Dokumentasi Nagari (Interactive Lightbox) */}
      <GalleryShowcase />

      {/* Band 7: Potensi Unggulan (Horizontal Swipe Rail on Mobile) */}
      <section className="py-8 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-5">
          <Reveal variant="up">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="section-kicker">Potensi Unggulan</p>
                <h2 className="section-title">
                  Dari nagari, untuk masa depan.
                </h2>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-bold text-stone-500 md:hidden">
                  Geser tumpukan kartu
                </span>
                <Link
                  href="/data"
                  className="inline-flex items-center gap-1.5 rounded-xl border-2 border-stone-950 bg-white px-4 py-2 text-xs font-extrabold text-stone-950 transition hover:bg-stone-950 hover:text-amber-300 sm:px-5 sm:py-2.5 sm:text-sm"
                >
                  Data potensi <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal variant="up" delay={70}>
            <StackedCardCarousel
              ariaLabel="Potensi Unggulan Nagari Padang Lua"
              desktopGridClassName="md:grid-cols-3 md:gap-6"
              className="mt-6 sm:mt-10"
            >
              {potentials.map((item) => {
                const Icon = item.icon
                return (
                  <HoverOverlayCard
                    key={item.title}
                    accent={item.accent}
                    detailBadge={item.detailBadge}
                    detailTitle={item.title}
                    detailText={item.detailText}
                    detailMetrics={item.detailMetrics}
                    detailHref={item.detailHref}
                    detailHrefLabel={item.detailHrefLabel}
                    className="min-h-[250px] md:min-h-[295px]"
                  >
                    <span className="inline-block rounded-full border border-amber-500/40 bg-amber-100 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-900 sm:px-3 sm:py-1 sm:text-[11px]">
                      {item.tag}
                    </span>
                    <div className="mt-4 inline-flex rounded-xl bg-emerald-950 p-2.5 text-amber-300 sm:mt-6 sm:rounded-2xl sm:p-3.5">
                      <Icon size={22} className="sm:size-[28px]" />
                    </div>
                    <h3 className="mt-3.5 font-serif text-xl font-bold text-stone-950 sm:mt-5 sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-6 text-stone-700 sm:mt-2.5 sm:text-sm sm:leading-7">
                      {item.desc}
                    </p>
                  </HoverOverlayCard>
                )
              })}
            </StackedCardCarousel>
          </Reveal>
        </div>
      </section>

      {/* Band 8: Kabar Terbaru & Transparansi APBNagari */}
      <section className="border-t border-stone-200/80 bg-white py-9 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-5">
          <Reveal variant="up">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="section-kicker">Informasi Publik Terkini</p>
                <h2 className="section-title">
                  Kabar Nagari &amp; Transparansi
                </h2>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-bold text-stone-500 md:hidden">
                  Geser tumpukan berita
                </span>
                <Link
                  href="/berita"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-800 px-4 py-2.5 text-xs font-extrabold text-white shadow-md shadow-emerald-950/15 transition hover:-translate-y-0.5 hover:bg-emerald-700 sm:px-5 sm:py-3 sm:text-sm"
                >
                  Semua Berita <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="mt-6 grid gap-6 sm:mt-10 lg:grid-cols-12">
            {/* 3 Bright Editorial News Cards (Stacked Card Carousel on Mobile) */}
            <StackedCardCarousel
              ariaLabel="Kabar terbaru Nagari Padang Lua"
              desktopGridClassName="md:grid-cols-2 md:gap-5 lg:grid-cols-3"
              className="lg:col-span-8"
            >
              {latestNews.map((doc) => (
                <Link
                  key={doc.id}
                  href="/berita"
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 border-t-4 border-t-emerald-800 bg-[#faf7f0] shadow-md shadow-stone-950/5 transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-800 hover:bg-white hover:shadow-2xl"
                >
                  {doc.gambar?.url ? (
                    <div className="relative h-40 overflow-hidden sm:h-44">
                      <Image
                        src={doc.gambar.url}
                        alt={doc.gambar.alt || doc.judul}
                        fill
                        unoptimized
                        sizes="(max-width:768px) 85vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-emerald-950/90 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                        {doc.kategori}
                      </span>
                    </div>
                  ) : (
                    <div className="relative grid h-40 place-items-center bg-gradient-to-br from-emerald-950 via-[#2a1216] to-emerald-800 text-amber-300 sm:h-44">
                      <Newspaper size={32} />
                      <span className="absolute left-3 top-3 rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-stone-950">
                        {doc.kategori}
                      </span>
                    </div>
                  )}
                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div>
                      <p className="inline-flex items-center gap-1.5 text-[11px] font-bold text-stone-500">
                        <CalendarDays
                          size={12}
                          className="text-emerald-800"
                        />
                        {doc.tanggalPublikasi}
                      </p>
                      <h3 className="mt-1.5 line-clamp-2 font-serif text-base font-bold leading-snug text-stone-950 transition group-hover:text-emerald-800 sm:mt-2 sm:line-clamp-none sm:text-lg">
                        {doc.judul}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-stone-600 sm:mt-2 sm:line-clamp-3 sm:leading-6">
                        {doc.ringkasan}
                      </p>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-extrabold text-emerald-800 sm:mt-4">
                      Baca selengkapnya{' '}
                      <ArrowRight
                        size={13}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              ))}
            </StackedCardCarousel>

            {/* Marawa Crimson APBNagari Spotlight Card */}
            <Reveal variant="left" delay={140} className="lg:col-span-4">
              <aside className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-emerald-800/40 bg-gradient-to-br from-[#9f1223] via-[#5e0d18] to-[#1a090b] p-5 text-white shadow-xl sm:rounded-3xl sm:p-7">
                <div className="marawa-rule absolute inset-x-0 top-0 h-1.5" />
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex rounded-xl border border-amber-300/40 bg-black/25 p-2.5 text-amber-300">
                      <BarChart3 size={20} />
                    </span>
                    <span className="rounded-full bg-amber-400 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-stone-950">
                      APBNagari {apbNagari.tahun}
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-3xl font-bold text-white">
                    {apbNagari.totalBelanjaLabel}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-stone-100/90">
                    {apbNagari.deskripsi}
                  </p>

                  <div className="mt-6 space-y-3.5">
                    {apbNagari.alokasi.map((item) => (
                      <div key={item.id}>
                        <div className="mb-1.5 flex justify-between text-xs font-bold">
                          <span className="text-stone-100">{item.bidang}</span>
                          <span className="text-amber-300">
                            {item.persentase}%
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-black/35">
                          <div
                            className="h-2 rounded-full bg-gradient-to-r from-amber-400 to-amber-200"
                            style={{
                              width: `${Math.min(100, Math.max(0, item.persentase))}%`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href="/berita"
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-3 text-xs font-extrabold text-stone-950 shadow-lg transition hover:bg-amber-300"
                >
                  Lihat Rincian Transparansi <ArrowRight size={15} />
                </Link>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  )
}
