import {
  CheckCircle2,
  Home,
  Layers3,
  MapPinned,
  ShieldAlert,
} from 'lucide-react'
import { MapLoader } from '@/components/map/MapLoader'
import { HoverOverlayCard } from '@/components/ui/HoverInfoCard'
import { Reveal } from '@/components/ui/Reveal'
import { StackedCardCarousel } from '@/components/ui/StackedCardCarousel'

const mapLegendCards = [
  {
    title: 'Rumah Layak Huni (RLH)',
    badge: 'Status Baik',
    summary: 'Memenuhi standar keselamatan bangunan, sanitasi, dan air bersih.',
    icon: CheckCircle2,
    accent: 'obsidian' as const,
    detail:
      'Hunian berkategori Layak Huni memiliki konstruksi atap, dinding, dan lantai yang kokoh serta akses jamban sehat dan air bersih yang memadai.',
    metrics: [
      { label: 'Indikator Warna', value: 'Hijau (Baik)' },
      { label: 'Prioritas', value: 'Pemantauan Berkala' },
    ],
  },
  {
    title: 'Perlu Renovasi',
    badge: 'Intervensi Ringan',
    summary: 'Sebagian komponen fisik rumah memerlukan perbaikan bertahap.',
    icon: Home,
    accent: 'gold' as const,
    detail:
      'Hunian dengan 1–2 komponen bangunan atau sanitasi mulai menurun kualitasnya sehingga masuk daftar pembinaan dan perbaikan swadaya.',
    metrics: [
      { label: 'Indikator Warna', value: 'Kuning (Sedang)' },
      { label: 'Tindakan', value: 'Perbaikan Parsial' },
    ],
  },
  {
    title: 'Tidak Layak Huni (RTLH)',
    badge: 'Prioritas Utama',
    summary: 'Prioritas program bedah rumah nagari dan bantuan stimulan.',
    icon: ShieldAlert,
    accent: 'crimson' as const,
    detail:
      'Kondisi atap, dinding, lantai, atau sanitasi tergolong kurang layak. Titik ini menjadi dasar usulan prioritas bantuan perumahan tepat sasaran.',
    metrics: [
      { label: 'Indikator Warna', value: 'Merah (Prioritas)' },
      { label: 'Tindakan', value: 'Bedah Rumah / Bansos' },
    ],
  },
  {
    title: 'Peta Batas Resmi 2024',
    badge: 'Sumber Geospasial',
    summary: 'Kolaborasi Pemerintah Nagari & LPPM Universitas Andalas.',
    icon: Layers3,
    accent: 'obsidian' as const,
    detail:
      'Mengacu pada Peta Batas Administrasi Nagari Padang Lua tahun 2024 (kode wilayah 13.06.06.2001, skala 1:5.500) yang dapat diunduh dalam format PDF.',
    metrics: [
      { label: 'Skala Peta', value: '1 : 5.500' },
      { label: 'Cakupan', value: '4 Wilayah Jorong' },
    ],
  },
]

export default function MapPage() {
  return (
    <main className="animate-page-enter">
      <section className="page-hero page-hero-pattern">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal variant="up" immediate>
            <p className="section-kicker-dark">
              <MapPinned size={14} /> WebGIS Interaktif · Peta Resmi 2024
            </p>
            <h1 className="font-serif text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Peta &amp; Data Rumah Padang Lua
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-stone-200">
              Batas wilayah mengacu pada Peta Batas Administrasi Nagari Padang
              Lua hasil kerja sama Pemerintah Nagari dan LPPM Universitas
              Andalas. Gunakan filter jorong, status hunian, dan kontrol layer
              untuk eksplorasi interaktif.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="page-shell space-y-7 sm:space-y-10">
        {/* 4 Interactive Legend & Methodology Cards (Horizontal Swipe Rail on Mobile) */}
        <div>
          <Reveal variant="up">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-2 sm:mb-5">
              <div>
                <p className="section-kicker">Panduan Indikator WebGIS</p>
                <h2 className="font-serif text-xl font-bold text-stone-950 sm:text-3xl">
                  Kategori Kelayakan Hunian
                </h2>
              </div>
              <p className="text-[11px] font-bold text-stone-600 sm:text-xs">
                <span className="md:hidden">Geser tumpukan panduan · ketuk detail</span>
                <span className="hidden md:inline">
                  Arahkan kursor pada kotak untuk penjelasan kriteria
                </span>
              </p>
            </div>
          </Reveal>

          <Reveal variant="up" delay={70}>
            <StackedCardCarousel
              ariaLabel="Panduan Indikator WebGIS"
              desktopGridClassName="md:grid-cols-2 md:gap-4 lg:grid-cols-4"
            >
              {mapLegendCards.map((item) => {
                const Icon = item.icon
                return (
                  <HoverOverlayCard
                    key={item.title}
                    accent={item.accent}
                    detailBadge={item.badge}
                    detailTitle={item.title}
                    detailText={item.detail}
                    detailMetrics={item.metrics}
                    className="min-h-[210px] md:min-h-[255px]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-xl bg-emerald-950 p-2 text-amber-300 sm:p-2.5">
                        <Icon size={17} />
                      </span>
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-amber-900">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="mt-3 font-serif text-base font-bold text-stone-950 sm:mt-4 sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-stone-600 sm:mt-1.5">
                      {item.summary}
                    </p>
                  </HoverOverlayCard>
                )
              })}
            </StackedCardCarousel>
          </Reveal>
        </div>

        <Reveal variant="scale">
          <MapLoader />
        </Reveal>

        <Reveal variant="fade">
          <div className="rounded-2xl border border-stone-200 bg-white p-5 text-xs leading-6 text-stone-700 shadow-sm">
            <b className="text-stone-950">Catatan Sumber &amp; Verifikasi:</b>{' '}
            Sumber batas mengacu pada Peta Batas Administrasi Nagari Padang Lua,
            kode wilayah{' '}
            <span className="font-mono font-bold">13.06.06.2001</span>, skala
            1:5.500, tahun 2024. Zona jorong, titik, nama, dan indikator rumah
            pada prototipe masih berupa data simulasi dan memerlukan verifikasi
            lapangan sebelum penggunaan operasional penuh.
          </div>
        </Reveal>
      </section>
    </main>
  )
}
