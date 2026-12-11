import { MapLoader } from '@/components/map/MapLoader'

export default function MapPage() {
  return (
    <main className="bg-slate-50">
      <section className="relative overflow-hidden bg-emerald-950 py-14 text-white after:absolute after:inset-y-0 after:right-0 after:w-1/3 after:bg-gradient-to-l after:from-red-800/30 after:to-transparent">
        <div className="relative z-10 mx-auto max-w-7xl px-5">
          <p className="section-kicker">WebGIS Interaktif · Peta Resmi 2024</p>
          <h1 className="font-serif text-4xl font-bold sm:text-6xl">
            Peta &amp; Data Rumah Padang Lua
          </h1>
          <p className="mt-4 max-w-3xl text-white/65">
            Batas wilayah mengacu pada Peta Batas Administrasi Nagari Padang Lua
            hasil kerja sama Pemerintah Nagari dan LPPM Universitas Andalas.
          </p>
        </div>
      </section>
      <section className="page-shell">
        <MapLoader />
        <p className="mt-4 text-xs leading-5 text-slate-500">
          Sumber batas: Peta Batas Administrasi Nagari Padang Lua, kode wilayah
          13.06.06.2001, skala 1:5.500, tahun 2024. Zona jorong, titik, nama, dan
          indikator rumah pada prototipe masih berupa data simulasi dan perlu
          verifikasi lapangan sebelum penggunaan operasional.
        </p>
      </section>
    </main>
  )
}
