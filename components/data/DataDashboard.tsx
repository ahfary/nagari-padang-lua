'use client'

import { useMemo, useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  Building2,
  HeartHandshake,
  Home,
  Landmark,
  MapPin,
  Sprout,
  Store,
  Target,
  Users,
} from 'lucide-react'
import type { JorongRecord, SdgsData } from '@/lib/cms-types'
import { HoverExpandBox, HoverOverlayCard } from '@/components/ui/HoverInfoCard'
import { Reveal } from '@/components/ui/Reveal'
import { StackedCardCarousel } from '@/components/ui/StackedCardCarousel'

const tabs = [
  'Kependudukan',
  'Wilayah Administratif',
  'Kemiskinan & Bansos',
  'SDGs Nagari',
  'Potensi Nagari',
] as const

type TabName = (typeof tabs)[number]

const sdgDescriptions: Record<string, string> = {
  'Desa Tanpa Kemiskinan':
    'Menurunkan persentase rumah tangga prasejahtera melalui pendataan PKH akurat, bedah RTLH, dan pemberdayaan ekonomi produktif.',
  'Desa Sehat dan Sejahtera':
    'Peningkatan layanan posyandu, sanitasi layak, air bersih, dan pencegahan stunting di seluruh jorong.',
  'Pendidikan Desa Berkualitas':
    'Dukungan akses pendidikan dasar-menengah, kegiatan surau/TPA, serta literasi digital masyarakat.',
  'Konsumsi dan Produksi Sadar Lingkungan':
    'Pengelolaan sampah rumah tangga, praktik pertanian hortikultura ramah lingkungan, dan efisiensi irigasi.',
  'Desa Berjejaring':
    'Kolaborasi aktif nagari bersama perguruan tinggi (LPPM UNAND), Diskominfo, dan jejaring pasar regional.',
  'Kelembagaan Desa Dinamis':
    'Tata kelola pemerintahan nagari yang terbuka, layanan administrasi berbasis tiket, dan partisipasi Bamus.',
}

const potensiCards = [
  {
    title: 'Hortikultura Dataran Tinggi',
    tag: 'Pertanian Utama',
    metric: '±420 Ha',
    summary: 'Sentra cabai merah, kubis, sawi, buncis, dan tomat segar.',
    icon: Sprout,
    accent: 'crimson' as const,
    detail:
      'Lahan subur kaki Marapi di Padang Lua I dan Salimpariak menghasilkan panen hortikultura rutin sepanjang tahun yang memasok pasar Agam dan Bukittinggi.',
    metrics: [
      { label: 'Sentra Utama', value: 'Padang Lua I & Salimpariak' },
      { label: 'Rantai Pasok', value: 'Harian ke Pasar' },
    ],
  },
  {
    title: 'Pasar & Perdagangan',
    tag: 'Simpul Ekonomi',
    metric: '320+ UMKM',
    summary: 'Aktivitas perdagangan hasil bumi, kuliner, dan jasa lokal.',
    icon: Store,
    accent: 'gold' as const,
    detail:
      'Pasar Padang Lua merupakan pusat perdagangan strategis di Kecamatan Banuhampu dengan perputaran transaksi petani, pedagang pengumpul, dan UMKM warga.',
    metrics: [
      { label: 'Dukungan Surat', value: 'SKU Online' },
      { label: 'Posisi', value: 'Jalur Lintas Utama' },
    ],
  },
  {
    title: 'Pengolahan Pangan & Kerajinan',
    tag: 'UMKM & Industri',
    metric: '4 Jorong',
    summary: 'Usaha kuliner khas Minang, olahan cabai, dan bordir/jahit.',
    icon: Building2,
    accent: 'obsidian' as const,
    detail:
      'Kelompok wanita tani dan pelaku usaha rumahan mengembangkan produk olahan bernilai tambah untuk memperluas pasar hingga kota sekitar.',
    metrics: [
      { label: 'Pembinaan', value: 'Kelompok Usaha' },
      { label: 'Potensi', value: 'Oleh-oleh Agam' },
    ],
  },
  {
    title: 'Budaya & Wisata Lanskap',
    tag: 'Adat & Alam',
    metric: 'Kaki Marapi',
    summary: 'Panorama sawah berlatar Marapi serta tradisi anak nagari.',
    icon: Landmark,
    accent: 'crimson' as const,
    detail:
      'Keindahan hamparan sawah, surau, rumah adat, dan festival gotong royong berpotensi dikembangkan menjadi wisata edukasi pertanian dan budaya.',
    metrics: [
      { label: 'Daya Tarik', value: 'Agrowisata & Adat' },
      { label: 'Akses', value: '10 Menit dari Bukittinggi' },
    ],
  },
]

export function DataDashboard({
  jorongList,
  sdgs,
  luasWilayah,
  kepalaKeluarga,
}: {
  jorongList: JorongRecord[]
  sdgs: SdgsData
  luasWilayah: string
  kepalaKeluarga: number
}) {
  const [jorong, setJorong] = useState('Semua Jorong')
  const [tab, setTab] = useState<TabName>(tabs[0])

  const rows = useMemo(
    () =>
      jorongList.map((item) => ({
        id: item.id,
        name: item.nama,
        kepalaJorong: item.kepalaJorong,
        penduduk: item.lakiLaki + item.perempuan,
        laki: item.lakiLaki,
        perempuan: item.perempuan,
        rlh: item.rlh,
        rtlh: item.rtlh,
        pkh: item.pkh,
      })),
    [jorongList],
  )

  const data = useMemo(
    () =>
      jorong === 'Semua Jorong' ? rows : rows.filter((r) => r.name === jorong),
    [jorong, rows],
  )

  const total = data.reduce((sum, r) => sum + r.penduduk, 0)
  const male = data.reduce((sum, r) => sum + r.laki, 0)
  const female = Math.max(1, total - male)
  const rlh = data.reduce((sum, r) => sum + r.rlh, 0)
  const rtlh = data.reduce((sum, r) => sum + r.rtlh, 0)
  const totalHouses = Math.max(1, rlh + rtlh)
  const rlhPercent = Math.round((rlh / totalHouses) * 100)
  const pkh = data.reduce((sum, r) => sum + r.pkh, 0)
  const genderRatio = Math.round((male / female) * 100)

  const kpis = [
    {
      label: 'Penduduk Terdata',
      value: total.toLocaleString('id-ID'),
      icon: Users,
      note:
        jorong === 'Semua Jorong'
          ? `Seluruh ${rows.length} jorong aktif`
          : `Wilayah ${jorong}`,
      accent: 'crimson' as const,
      detailBadge: 'Ringkasan Demografi',
      detailTitle: `Komposisi ${jorong}`,
      detailText: `Tercatat ${male.toLocaleString('id-ID')} jiwa laki-laki dan ${(total - male).toLocaleString('id-ID')} jiwa perempuan dari total ${total.toLocaleString('id-ID')} penduduk.`,
      detailMetrics: [
        { label: 'Laki-laki', value: `${male.toLocaleString('id-ID')}` },
        { label: 'Perempuan', value: `${(total - male).toLocaleString('id-ID')}` },
      ],
    },
    {
      label: 'Rasio Gender',
      value: `${genderRatio} : 100`,
      icon: Target,
      note: 'Laki-laki per 100 perempuan',
      accent: 'gold' as const,
      detailBadge: 'Keseimbangan Penduduk',
      detailTitle: 'Indeks Rasio Jenis Kelamin',
      detailText: `Setiap 100 penduduk perempuan di ${jorong} terdapat sekitar ${genderRatio} penduduk laki-laki, menandakan struktur demografi keluarga yang seimbang.`,
      detailMetrics: [
        { label: 'Porsi Laki-laki', value: `${Math.round((male / Math.max(1, total)) * 100)}%` },
        { label: 'Porsi Perempuan', value: `${Math.round(((total - male) / Math.max(1, total)) * 100)}%` },
      ],
    },
    {
      label: 'Rumah Layak (RLH)',
      value: rlh.toLocaleString('id-ID'),
      icon: Home,
      note: `${rlhPercent}% dari ${totalHouses.toLocaleString('id-ID')} unit rumah`,
      accent: 'obsidian' as const,
      detailBadge: 'Kualitas Hunian',
      detailTitle: `${rtlh.toLocaleString('id-ID')} Unit Perlu Intervensi`,
      detailText:
        'Rumah Layak Huni dinilai berdasarkan ketahanan atap, dinding, lantai, akses sanitasi, dan sumber air bersih. Data terhubung langsung ke WebGIS Nagari.',
      detailMetrics: [
        { label: 'Layak (RLH)', value: `${rlhPercent}%` },
        { label: 'RTLH', value: `${rtlh} unit` },
      ],
      detailHref: '/peta',
      detailHrefLabel: 'Lihat Peta Hunian',
    },
    {
      label: 'Penerima PKH',
      value: pkh.toLocaleString('id-ID'),
      icon: HeartHandshake,
      note: 'Keluarga penerima aktif',
      accent: 'crimson' as const,
      detailBadge: 'Perlindungan Sosial',
      detailTitle: 'Program Keluarga Harapan',
      detailText: `Terdapat ${pkh.toLocaleString('id-ID')} keluarga penerima manfaat aktif di ${jorong} yang diverifikasi berkala bersama kepala jorong dan dinas sosial.`,
      detailMetrics: [
        { label: 'Total KK Nagari', value: kepalaKeluarga.toLocaleString('id-ID') },
        { label: 'Status Data', value: 'Terverifikasi' },
      ],
    },
  ]

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Interactive Tab Switcher + Jorong Filter (Single-Row Swipe on Mobile) */}
      <div className="flex flex-col gap-3 rounded-2xl border border-stone-200 bg-white p-3 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Tema Infografis Nagari"
          className="flex flex-nowrap gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-wrap lg:pb-0"
        >
          {tabs.map((item) => (
            <button
              key={item}
              role="tab"
              aria-selected={tab === item}
              type="button"
              onClick={() => setTab(item)}
              className={`shrink-0 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-extrabold transition sm:px-4 sm:py-2.5 sm:text-sm ${
                tab === item
                  ? 'bg-emerald-950 text-amber-300 shadow-md'
                  : 'bg-[#faf7f0] text-stone-700 hover:bg-amber-100 hover:text-stone-950'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <label className="flex items-center justify-between gap-2.5 border-t border-stone-100 px-1 pt-2.5 text-xs font-extrabold uppercase tracking-wider text-stone-700 lg:border-t-0 lg:px-2 lg:pt-0">
          <span>Filter Wilayah</span>
          <select
            value={jorong}
            onChange={(e) => setJorong(e.target.value)}
            className="rounded-xl border-2 border-stone-900 bg-white px-3 py-1.5 text-xs font-bold text-stone-950 outline-none focus:border-emerald-800 sm:px-3.5 sm:py-2"
          >
            <option>Semua Jorong</option>
            {rows.map((r) => (
              <option key={r.name}>{r.name}</option>
            ))}
          </select>
        </label>
      </div>

      {/* Active Section Banner */}
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="section-kicker">Tema Data Aktif · {jorong}</p>
          <h2 className="section-title text-2xl sm:text-4xl">{tab}</h2>
        </div>
        <p className="text-[11px] font-bold text-stone-600 sm:text-xs">
          <span className="md:hidden">Ketuk kotak untuk rincian</span>
          <span className="hidden md:inline">
            Arahkan kursor pada tiap kotak informasi untuk melihat rincian
          </span>
        </p>
      </div>

      {/* KPI Strip (Compact 2x2 on Mobile, 4-col on Desktop) */}
      <div className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-4">
        {kpis.map((item, idx) => {
          const Icon = item.icon
          return (
            <Reveal key={item.label} variant="up" delay={idx * 70} immediate>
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
                  <span className="rounded-lg bg-emerald-950 p-1.5 text-amber-300 sm:rounded-xl sm:p-2.5">
                    <Icon size={15} className="sm:size-[18px]" />
                  </span>
                </div>
                <p className="mt-2.5 text-xl font-black text-stone-950 sm:mt-4 sm:text-3xl">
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

      {/* TAB-SPECIFIC RICH VIEWS */}
      {tab === 'Kependudukan' && (
        <div key="tab-kependudukan" className="animate-fade-slide-up grid gap-5 sm:gap-6 lg:grid-cols-[1.35fr_.85fr]">
          <div className="panel h-[330px] sm:h-[410px]">
            <div className="mb-3 flex flex-col gap-2 sm:mb-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-800">
                  Grafik Demografi
                </p>
                <h3 className="font-serif text-lg font-bold text-stone-950 sm:text-xl">
                  Komposisi Penduduk per Jorong
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold sm:gap-4">
                <span className="whitespace-nowrap text-emerald-800">● Laki-laki</span>
                <span className="whitespace-nowrap text-amber-700">● Perempuan</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height="76%">
              <BarChart data={data}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e7e5e4"
                />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#292524', fontWeight: 700 }} />
                <YAxis tick={{ fontSize: 11, fill: '#57534e' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0c0a09',
                    borderColor: '#f5b82e',
                    borderRadius: 12,
                    color: '#fff',
                  }}
                />
                <Bar
                  dataKey="laki"
                  name="Laki-laki"
                  fill="#9f1223"
                  radius={[6, 6, 0, 0]}
                />
                <Bar
                  dataKey="perempuan"
                  name="Perempuan"
                  fill="#d97706"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="panel h-[310px] sm:h-[410px]">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-800">
              Proporsi Hunian
            </p>
            <h3 className="font-serif text-xl font-bold text-stone-950">
              Kelayakan Rumah ({rlhPercent}% RLH)
            </h3>
            <ResponsiveContainer width="100%" height="68%">
              <PieChart>
                <Pie
                  data={[
                    { name: 'Rumah Layak Huni (RLH)', value: rlh },
                    { name: 'Tidak Layak Huni (RTLH)', value: rtlh },
                  ]}
                  innerRadius="55%"
                  outerRadius="82%"
                  paddingAngle={4}
                  dataKey="value"
                >
                  <Cell fill="#0c0a09" />
                  <Cell fill="#9f1223" />
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0c0a09',
                    borderColor: '#f5b82e',
                    borderRadius: 12,
                    color: '#fff',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-6 text-xs font-extrabold">
              <span className="inline-flex items-center gap-1.5 text-stone-950">
                <span className="size-2.5 rounded-full bg-stone-950" />
                {rlh.toLocaleString('id-ID')} RLH
              </span>
              <span className="inline-flex items-center gap-1.5 text-emerald-800">
                <span className="size-2.5 rounded-full bg-emerald-800" />
                {rtlh.toLocaleString('id-ID')} RTLH
              </span>
            </div>
          </div>
        </div>
      )}

      {tab === 'Wilayah Administratif' && (
        <div key="tab-wilayah" className="animate-fade-slide-up space-y-6">
          <div className="rounded-2xl bg-emerald-950 p-6 text-white">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-widest text-amber-300">
                  Batas Resmi LPPM UNAND 2024
                </p>
                <h3 className="mt-1 font-serif text-2xl font-bold">
                  Luas Nagari Padang Lua: {luasWilayah}
                </h3>
              </div>
              <span className="rounded-full border border-amber-400/40 bg-amber-400/15 px-4 py-1.5 text-xs font-extrabold text-amber-300">
                Kode Wilayah: 13.06.06.2001 · Skala 1:5.500
              </span>
            </div>
          </div>

          <StackedCardCarousel
            ariaLabel="Wilayah Administratif Jorong"
            desktopGridClassName="md:grid-cols-2 md:gap-5 lg:grid-cols-4"
          >
            {data.map((r, i) => {
              const pct = Math.round((r.penduduk / Math.max(1, rows.reduce((s, x) => s + x.penduduk, 0))) * 100)
              return (
                <HoverOverlayCard
                  key={r.id}
                  accent={i % 2 === 0 ? 'crimson' : 'gold'}
                  detailBadge="Administrasi Jorong"
                  detailTitle={r.name}
                  detailText={`Dipimpin oleh Kepala Jorong ${r.kepalaJorong}. Menyumbang sekitar ${pct}% dari total penduduk Nagari Padang Lua.`}
                  detailMetrics={[
                    { label: 'Penduduk', value: `${r.penduduk.toLocaleString('id-ID')} jiwa` },
                    { label: 'Total Rumah', value: `${r.rlh + r.rtlh} unit` },
                  ]}
                  detailHref="/peta"
                  detailHrefLabel="Buka Zona di WebGIS"
                  className="min-h-[235px] md:min-h-[270px]"
                >
                  <span className="inline-flex items-center gap-1 rounded-full bg-stone-950 px-2.5 py-1 text-[10px] font-extrabold uppercase text-amber-300">
                    <MapPin size={11} /> Wilayah 0{i + 1}
                  </span>
                  <h3 className="mt-4 font-serif text-xl font-bold text-stone-950 sm:text-2xl">
                    {r.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-stone-600">
                    Kepala Jorong: <b className="text-stone-950">{r.kepalaJorong}</b>
                  </p>
                  <p className="mt-3 text-2xl font-black text-emerald-800 sm:mt-4">
                    {pct}%{' '}
                    <span className="text-xs font-bold text-stone-600">
                      porsi penduduk
                    </span>
                  </p>
                </HoverOverlayCard>
              )
            })}
          </StackedCardCarousel>
        </div>
      )}

      {tab === 'Kemiskinan & Bansos' && (
        <div key="tab-bansos" className="animate-fade-slide-up grid gap-5 sm:gap-6 lg:grid-cols-[1.3fr_.7fr]">
          <div className="panel h-[310px] sm:h-[400px]">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-800">
              Sebaran Intervensi Sosial
            </p>
            <h3 className="mb-5 font-serif text-xl font-bold text-stone-950">
              Penerima PKH &amp; Rumah Tidak Layak Huni (RTLH)
            </h3>
            <ResponsiveContainer width="100%" height="80%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e7e5e4" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#292524', fontWeight: 700 }} />
                <YAxis tick={{ fontSize: 11, fill: '#57534e' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0c0a09',
                    borderColor: '#f5b82e',
                    borderRadius: 12,
                    color: '#fff',
                  }}
                />
                <Bar dataKey="pkh" name="Penerima PKH (KK)" fill="#0c0a09" radius={[6, 6, 0, 0]} />
                <Bar dataKey="rtlh" name="RTLH (Unit)" fill="#9f1223" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-xl font-bold text-stone-950">
              Mekanisme Penyaluran &amp; Verifikasi
            </h3>
            <StackedCardCarousel
              ariaLabel="Mekanisme Penyaluran dan Verifikasi Bantuan"
              desktopGridClassName="md:grid-cols-1 md:gap-3"
            >
              {[
                {
                  title: 'Pendataan Berbasis Jorong',
                  sub: 'Validasi berkala oleh Kepala Jorong',
                  detail:
                    'Setiap perubahan status keluarga penerima bantuan diverifikasi melalui musyawarah jorong agar tidak tumpang tindih dan tetap tepat sasaran.',
                },
                {
                  title: 'Prioritas Bedah Rumah (RTLH)',
                  sub: `${rtlh} unit terdata perlu intervensi`,
                  detail:
                    'Rumah dengan indikator atap/dinding/sanitasi kurang layak diprioritaskan pada usulan APBNagari dan program bantuan stimulan perumahan kabupaten.',
                },
                {
                  title: 'Dukungan Surat SKTM Online',
                  sub: 'Integrasi dengan Layanan Administrasi',
                  detail:
                    'Warga yang membutuhkan Surat Keterangan Tidak Mampu untuk pendidikan atau kesehatan dapat mengajukan langsung melalui laman Layanan.',
                },
              ].map((box) => (
                <HoverExpandBox
                  key={box.title}
                  detailBadge="Penjelasan Program"
                  detailText={box.detail}
                  className="h-full"
                >
                  <p className="font-bold text-stone-950">{box.title}</p>
                  <p className="mt-0.5 text-xs text-stone-600">{box.sub}</p>
                </HoverExpandBox>
              ))}
            </StackedCardCarousel>
          </div>
        </div>
      )}

      {tab === 'SDGs Nagari' && (
        <div key="tab-sdgs" className="animate-fade-slide-up panel space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-emerald-950 p-6 text-white">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-amber-300">
                Indeks Pembangunan Berkelanjutan
              </p>
              <h3 className="mt-1 font-serif text-2xl font-bold sm:text-3xl">
                Capaian Tujuan SDGs Nagari Padang Lua
              </h3>
              <p className="mt-1 text-xs text-stone-300">
                Arahkan kursor pada tiap indikator SDGs untuk melihat penjelasan
                target dan kategori capaiannya.
              </p>
            </div>
            <div className="rounded-2xl border border-amber-400/40 bg-amber-400/15 px-6 py-4 text-center">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                Skor Utama
              </p>
              <b className="font-serif text-4xl font-black text-white">
                {sdgs.skorUtama.toFixed(1).replace('.', ',')}
              </b>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {sdgs.items.map(({ id, nama, skor }, i) => {
              const tier =
                skor >= 80
                  ? 'Capaian Sangat Baik'
                  : skor >= 70
                    ? 'Capaian Baik · Terus Ditingkatkan'
                    : 'Prioritas Percepatan Program'
              return (
                <HoverExpandBox
                  key={id}
                  detailBadge={tier}
                  detailText={
                    sdgDescriptions[nama] ??
                    `Indikator "${nama}" saat ini berada pada capaian ${skor}% dan menjadi acuan perencanaan pembangunan Nagari Padang Lua.`
                  }
                >
                  <div className="mb-2.5 flex items-center justify-between gap-2 text-sm font-bold text-stone-950">
                    <span>
                      <span className="mr-1.5 inline-block rounded bg-emerald-950 px-1.5 py-0.5 text-[10px] font-extrabold text-amber-300">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {nama}
                    </span>
                    <span className="shrink-0 font-black text-emerald-800">
                      {skor}%
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-stone-200">
                    <div
                      className="h-2.5 rounded-full bg-gradient-to-r from-emerald-950 via-emerald-800 to-amber-500"
                      style={{ width: `${Math.min(100, Math.max(0, skor))}%` }}
                    />
                  </div>
                </HoverExpandBox>
              )
            })}
          </div>
        </div>
      )}

      {tab === 'Potensi Nagari' && (
        <div key="tab-potensi" className="animate-fade-slide-up">
          <StackedCardCarousel
            ariaLabel="Potensi Nagari Padang Lua"
            desktopGridClassName="md:grid-cols-2 md:gap-6"
          >
            {potensiCards.map((item) => {
              const Icon = item.icon
              return (
                <HoverOverlayCard
                  key={item.title}
                  accent={item.accent}
                  detailBadge={item.tag}
                  detailTitle={item.title}
                  detailText={item.detail}
                  detailMetrics={item.metrics}
                  className="min-h-[255px] md:min-h-[270px]"
                >
                  <div className="flex items-start justify-between">
                    <span className="rounded-full border border-amber-500/40 bg-amber-100 px-3 py-1 text-[11px] font-extrabold uppercase text-amber-900">
                      {item.tag}
                    </span>
                    <span className="rounded-xl bg-emerald-950 p-2.5 text-amber-300">
                      <Icon size={20} />
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-bold text-stone-950">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xl font-black text-emerald-800">
                    {item.metric}
                  </p>
                  <p className="mt-2 text-sm text-stone-700">{item.summary}</p>
                </HoverOverlayCard>
              )
            })}
          </StackedCardCarousel>
        </div>
      )}

      {/* Compact SDGs Summary below non-SDGs tabs so visitors always see SDGs at a glance */}
      {tab !== 'SDGs Nagari' && (
        <div className="panel">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-800">
                Ringkasan SDGs Nagari
              </p>
              <h3 className="font-serif text-2xl font-bold text-stone-950">
                Capaian Tujuan SDGs
              </h3>
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-xl bg-emerald-950 px-4 py-2 text-lg font-black text-amber-300">
                {sdgs.skorUtama.toFixed(1).replace('.', ',')}
              </span>
              <button
                type="button"
                onClick={() => setTab('SDGs Nagari')}
                className="rounded-xl border-2 border-stone-900 px-3.5 py-2 text-xs font-extrabold text-stone-950 transition hover:bg-stone-950 hover:text-amber-300"
              >
                Buka Detail SDGs
              </button>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {sdgs.items.map(({ id, nama, skor }, i) => (
              <div key={id} className={i >= 3 ? 'hidden sm:block' : ''}>
                <HoverExpandBox
                  detailBadge={`Target SDGs 0${i + 1}`}
                  detailText={
                    sdgDescriptions[nama] ??
                    `Capaian saat ini ${skor}% pada indikator pembangunan ${nama}.`
                  }
                >
                  <div className="mb-2 flex justify-between text-xs font-bold text-stone-900">
                    <span>
                      {i + 1}. {nama}
                    </span>
                    <span className="text-emerald-800">{skor}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-stone-200">
                    <div
                      className="h-2 rounded-full bg-gradient-to-r from-emerald-800 to-amber-500"
                      style={{ width: `${Math.min(100, Math.max(0, skor))}%` }}
                    />
                  </div>
                </HoverExpandBox>
              </div>
            ))}
          </div>
          {sdgs.items.length > 3 && (
            <button
              type="button"
              onClick={() => setTab('SDGs Nagari')}
              className="mt-3 w-full rounded-xl bg-[#faf7f0] py-2.5 text-center text-xs font-extrabold text-emerald-800 transition hover:bg-amber-100 sm:hidden"
            >
              Lihat semua {sdgs.items.length} indikator SDGs →
            </button>
          )}
        </div>
      )}
    </div>
  )
}
