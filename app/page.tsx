import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  BarChart3,
  Building2,
  CalendarDays,
  FileText,
  Home,
  Landmark,
  Map,
  MapPinned,
  Newspaper,
  Sprout,
  Store,
  Users,
  WalletCards,
} from 'lucide-react'
import { getPublicCmsData } from '@/lib/cms-store'
import { computeJorongTotals } from '@/lib/cms-types'
import { HeroCarousel, type CarouselSlide } from '@/components/home/HeroCarousel'
import { HoverOverlayCard } from '@/components/ui/HoverInfoCard'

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
        { label: 'Indeks SDGs Nagari', value: `${sdgs.skorUtama.toFixed(1).replace('.', ',')} / 100` },
        { label: 'Penerima PKH Aktif', value: `${totals.pkh.toLocaleString('id-ID')} KK` },
        { label: 'Sentra Ekonomi', value: 'Pasar Padang Lua' },
      ],
    },
    {
      id: 'budaya-marawa',
      tabLabel: 'Adat & Budaya',
      kicker: 'Adat Basandi Syarak · Saiyo Sakato',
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
        { label: 'Rumah Layak Huni', value: `${totals.rlh.toLocaleString('id-ID')} (${rlhPercent}%)` },
        { label: 'Perlu Intervensi', value: `${totals.rtlh.toLocaleString('id-ID')} RTLH` },
        { label: 'Skala Peta Resmi', value: '1 : 5.500 (2024)' },
      ],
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
      detailText: `Penduduk Nagari Padang Lua terdata sebanyak ${totals.penduduk.toLocaleString('id-ID')} jiwa dengan komposisi seimbang antara laki-laki dan perempuan di seluruh jorong.`,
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
      detailText: `Rata-rata ${avgPerKk} jiwa per Kepala Keluarga. Data KK menjadi rujukan utama layanan surat administrasi dan penyaluran bantuan sosial tepat sasaran.`,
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
        'Terletak di kaki Gunung Marapi dan berbatasan langsung dengan jalur utama menuju Bukittinggi. Batas administrasi resmi ditetapkan melalui pemetaan bersama LPPM UNAND 2024.',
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
        'Penilaian kelayakan mencakup kondisi atap, dinding, lantai, sanitasi, dan akses air bersih untuk menentukan prioritas program bedah rumah nagari.',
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
      desc: 'Ajukan kebutuhan administrasi tanpa antre panjang.',
      icon: FileText,
      href: '/layanan',
      accent: 'crimson' as const,
      detailBadge: 'Pelayanan Satu Pintu',
      detailText:
        'Melayani Surat Domisili, SKTM, Surat Keterangan Usaha (SKU), dan Pengantar KTP/KK secara daring lengkap dengan kode tiket pelacakan status.',
      detailMetrics: [
        { label: 'Biaya Layanan', value: 'Gratis (Rp 0)' },
        { label: 'Estimasi Verifikasi', value: '1 Hari Kerja' },
      ],
    },
    {
      title: 'WebGIS Kelayakan Rumah',
      desc: 'Pantau sebaran RLH dan RTLH di setiap jorong.',
      icon: MapPinned,
      href: '/peta',
      accent: 'gold' as const,
      detailBadge: 'Peta Interaktif 2024',
      detailText:
        'Menampilkan lapisan peta resmi 2024, poligon 4 jorong, filter status hunian, dan ringkasan indikator rumah secara visual dan interaktif.',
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
        'Menyajikan porsi belanja pemerintahan, pembangunan, pemberdayaan, dan pembinaan masyarakat bersama kabar kegiatan nagari terkini.',
      detailMetrics: [
        { label: 'Total Belanja', value: apbNagari.totalBelanjaLabel },
        { label: 'Bidang Alokasi', value: `${apbNagari.alokasi.length} Sektor` },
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
        'Pasar Padang Lua merupakan pusat transaksi sayur-mayur dan UMKM strategis yang menghubungkan petani dataran tinggi dengan pedagang lintas kabupaten/kota.',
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
        'Filosofi Adat Basandi Syarak, Syarak Basandi Kitabullah serta semangat Saiyo Sakato menggerakkan kegiatan gotong royong, pendidikan surau, dan festival anak nagari.',
      detailMetrics: [
        { label: 'Kelembagaan', value: 'Bamus & KAN' },
        { label: 'Aktivitas', value: 'Gotong Royong' },
      ],
      detailHref: '/profil',
      detailHrefLabel: 'Pelajari Sejarah Nagari',
    },
  ]

  const latestNews = berita.slice(0, 3)

  return (
    <main>
      <HeroCarousel slides={slides} />

      {/* Floating High-Contrast KPI Cards */}
      <section className="relative z-20 mx-auto -mt-12 grid max-w-7xl gap-5 px-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon
          return (
            <HoverOverlayCard
              key={item.label}
              accent={item.accent}
              detailBadge={item.detailBadge}
              detailTitle={item.detailTitle}
              detailText={item.detailText}
              detailMetrics={item.detailMetrics}
              detailHref={item.detailHref}
              detailHrefLabel={item.detailHrefLabel}
              className="min-h-[265px]"
            >
              <div className="flex items-start justify-between">
                <p className="text-xs font-extrabold uppercase tracking-wider text-stone-600">
                  {item.label}
                </p>
                <span className="rounded-xl bg-emerald-950 p-2.5 text-amber-300 shadow-sm">
                  <Icon size={18} />
                </span>
              </div>
              <p className="mt-4 text-3xl font-black tracking-tight text-stone-950">
                {item.value}
              </p>
              <p className="mt-1.5 text-xs font-semibold text-stone-600">
                {item.note}
              </p>
            </HoverOverlayCard>
          )
        })}
      </section>

      {/* Sambutan Wali Nagari + 4 Layanan Cepat */}
      <section className="mt-16 bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
          <div className="relative rounded-3xl border border-stone-200 bg-[#faf7f0] p-8 shadow-sm sm:p-10">
            <div className="marawa-rule absolute inset-x-8 top-0 h-1.5 rounded-b-full" />
            <p className="section-kicker">Sambutan Wali Nagari</p>
            <h2 className="section-title text-3xl sm:text-4xl">
              {profile.sambutanJudul}
            </h2>
            <p className="mt-6 text-base leading-8 text-stone-700">
              {profile.sambutanTeks}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-stone-200 pt-6">
              <div>
                <p className="font-serif text-xl font-bold text-stone-950">
                  {profile.waliNagari}
                </p>
                <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                  Wali Nagari {profile.namaNagari.replace(/^Nagari\s+/i, '')}
                </p>
              </div>
              <Link
                href="/profil"
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-950 px-4 py-2.5 text-xs font-extrabold text-amber-300 transition hover:bg-emerald-800 hover:text-white"
              >
                Profil Lengkap <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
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
                  className="min-h-[270px]"
                >
                  <span className="inline-flex rounded-xl bg-emerald-800 p-3 text-white shadow-md shadow-emerald-950/15">
                    <Icon size={22} />
                  </span>
                  <h3 className="mt-5 font-serif text-xl font-bold text-stone-950">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-stone-600">
                    {service.desc}
                  </p>
                </HoverOverlayCard>
              )
            })}
          </div>
        </div>
      </section>

      {/* Potensi Unggulan Nagari */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="section-kicker">Potensi Unggulan</p>
              <h2 className="section-title">
                Dari nagari, untuk masa depan.
              </h2>
            </div>
            <Link
              href="/data"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-stone-950 bg-white px-5 py-2.5 text-sm font-extrabold text-stone-950 transition hover:bg-stone-950 hover:text-amber-300"
            >
              Lihat semua data potensi <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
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
                  className="min-h-[295px]"
                >
                  <span className="inline-block rounded-full border border-amber-500/40 bg-amber-100 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-900">
                    {item.tag}
                  </span>
                  <div className="mt-6 inline-flex rounded-2xl bg-emerald-950 p-3.5 text-amber-300">
                    <Icon size={28} />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-bold text-stone-950">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-7 text-stone-700">
                    {item.desc}
                  </p>
                </HoverOverlayCard>
              )
            })}
          </div>
        </div>
      </section>

      {/* Kabar Terbaru & Ringkasan Transparansi */}
      <section className="bg-emerald-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="section-kicker-dark">Informasi Publik Terkini</p>
              <h2 className="font-serif text-3xl font-bold leading-tight text-white sm:text-5xl">
                Kabar Nagari &amp; Transparansi
              </h2>
            </div>
            <Link
              href="/berita"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-extrabold text-stone-950 transition hover:bg-amber-300"
            >
              Semua Berita &amp; APBNagari <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {latestNews.map((doc) => (
              <Link
                key={doc.id}
                href="/berita"
                className="group overflow-hidden rounded-2xl border border-white/15 bg-[#191412] transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-400/80 hover:shadow-2xl"
              >
                {doc.gambar?.url ? (
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={doc.gambar.url}
                      alt={doc.gambar.alt || doc.judul}
                      fill
                      unoptimized
                      sizes="(max-width:768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#191412] via-transparent to-transparent" />
                  </div>
                ) : (
                  <div className="grid h-48 place-items-center bg-gradient-to-br from-emerald-800/35 to-amber-500/15 text-amber-300">
                    <Newspaper size={42} />
                  </div>
                )}
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-amber-400/40 bg-amber-400/15 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                      {doc.kategori}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-stone-300">
                      <CalendarDays size={13} className="text-amber-400" />
                      {doc.tanggalPublikasi}
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-bold leading-snug text-white transition group-hover:text-amber-300">
                    {doc.judul}
                  </h3>
                  <p className="mt-2.5 line-clamp-3 text-sm leading-6 text-stone-300">
                    {doc.ringkasan}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* 4 Jorong Interactive Quick Strip */}
          <div className="mt-10 grid gap-4 rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:grid-cols-2 lg:grid-cols-4">
            {jorong.map((item) => {
              const jiwa = item.lakiLaki + item.perempuan
              const rlhPct = Math.round(
                (item.rlh / Math.max(1, item.rlh + item.rtlh)) * 100,
              )
              return (
                <div
                  key={item.id}
                  tabIndex={0}
                  className="group rounded-xl border border-white/15 bg-[#0c0a09]/80 p-4 outline-none transition-all duration-300 hover:-translate-y-1 hover:border-amber-400 hover:bg-[#191412] focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-base font-bold text-white">
                      {item.nama}
                    </span>
                    <Building2 size={16} className="text-amber-400" />
                  </div>
                  <p className="mt-2 text-2xl font-black text-amber-300">
                    {jiwa.toLocaleString('id-ID')}{' '}
                    <span className="text-xs font-semibold text-stone-300">
                      jiwa
                    </span>
                  </p>
                  <p className="mt-1 text-xs text-stone-300">
                    Kepala Jorong:{' '}
                    <b className="text-white">{item.kepalaJorong}</b>
                  </p>
                  <div className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-300 group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-within:grid-rows-[1fr] group-focus-within:opacity-100">
                    <div className="overflow-hidden">
                      <div className="mt-3 grid grid-cols-2 gap-1.5 border-t border-white/15 pt-3 text-[11px]">
                        <span className="rounded-md bg-white/5 px-2 py-1 text-stone-200">
                          L/P: <b className="text-white">{item.lakiLaki}/{item.perempuan}</b>
                        </span>
                        <span className="rounded-md bg-white/5 px-2 py-1 text-stone-200">
                          RLH: <b className="text-amber-300">{rlhPct}%</b>
                        </span>
                        <span className="rounded-md bg-white/5 px-2 py-1 text-stone-200">
                          RTLH: <b className="text-rose-300">{item.rtlh}</b>
                        </span>
                        <span className="rounded-md bg-white/5 px-2 py-1 text-stone-200">
                          PKH: <b className="text-amber-300">{item.pkh} KK</b>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </main>
  )
}
