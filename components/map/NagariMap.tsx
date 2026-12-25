'use client'

import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ChevronDown,
  FileDown,
  Filter,
  Home,
  Layers3,
  MapPin,
  Search,
  X,
} from 'lucide-react'

type Status = 'Layak' | 'Perlu Renovasi' | 'Tidak Layak'
type House = {
  id: number
  name: string
  jorong: string
  status: Status
  lat: number
  lng: number
  aid: boolean
}

const jorongs = [
  {
    name: 'Padang Lua I',
    color: '#b51f2e',
    population: '1.984',
    polygon: [
      [-0.339, 100.376],
      [-0.338, 100.382],
      [-0.345, 100.383],
      [-0.347, 100.377],
    ] as [number, number][],
  },
  {
    name: 'Padang Lua II',
    color: '#e0a800',
    population: '1.763',
    polygon: [
      [-0.338, 100.382],
      [-0.339, 100.39],
      [-0.346, 100.389],
      [-0.345, 100.383],
    ] as [number, number][],
  },
  {
    name: 'Salimpariak',
    color: '#292524',
    population: '1.587',
    polygon: [
      [-0.347, 100.377],
      [-0.345, 100.383],
      [-0.353, 100.382],
      [-0.356, 100.373],
    ] as [number, number][],
  },
  {
    name: 'Bintuangan',
    color: '#e86b25',
    population: '1.508',
    polygon: [
      [-0.345, 100.383],
      [-0.346, 100.389],
      [-0.354, 100.388],
      [-0.353, 100.382],
    ] as [number, number][],
  },
]

const names = [
  'Zainal',
  'Marlis',
  'Yusman',
  'Ernawati',
  'Syafruddin',
  'Desmawati',
  'Hendra',
]

const houses: House[] = jorongs.flatMap((j, ji) =>
  Array.from({ length: 7 }, (_, i) => {
    const centerLat = ji < 2 ? -0.343 : -0.351
    const centerLng = ji % 2 === 0 ? 100.3795 : 100.385
    return {
      id: ji * 7 + i + 1,
      name: `${names[i]} Dt. ${['Rajo', 'Marajo', 'Bandaro'][i % 3]}`,
      jorong: j.name,
      status: (i === 2 || i === 6
        ? 'Tidak Layak'
        : i === 4
          ? 'Perlu Renovasi'
          : 'Layak') as Status,
      lat: centerLat + ((i % 3) - 1) * 0.0011,
      lng: centerLng + ((i % 4) - 1.5) * 0.001,
      aid: i % 2 === 0,
    }
  }),
)

const outer: [number, number][] = [
  [-0.3375, 100.379],
  [-0.338, 100.389],
  [-0.352, 100.389],
  [-0.361, 100.367],
  [-0.374, 100.354],
  [-0.3934, 100.3331],
  [-0.385, 100.342],
  [-0.368, 100.353],
  [-0.354, 100.37],
  [-0.3375, 100.379],
]

const officialBounds: L.LatLngBoundsExpression = [
  [-0.3935, 100.333],
  [-0.3374, 100.3918],
]

const layerLabels = {
  official: 'Peta Resmi 2024',
  nagari: 'Batas Nagari',
  jorong: 'Zona 4 Jorong',
  houses: 'Titik Rumah',
} as const

const statusColor = (s: Status) =>
  s === 'Layak' ? '#059669' : s === 'Tidak Layak' ? '#dc2626' : '#eab308'

export default function NagariMap() {
  const [jorong, setJorong] = useState('Semua Jorong')
  const [status, setStatus] = useState('Semua Status')
  const [query, setQuery] = useState('')
  const [layers, setLayers] = useState({
    official: true,
    nagari: true,
    jorong: true,
    houses: true,
  })
  const [selected, setSelected] = useState<House | null>(null)
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [showAllRows, setShowAllRows] = useState(false)

  const containerRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<L.Map | null>(null)
  const officialLayerRef = useRef<L.ImageOverlay | null>(null)
  const nagariLayerRef = useRef<L.Polygon | null>(null)
  const jorongGroupRef = useRef<L.LayerGroup | null>(null)
  const housesGroupRef = useRef<L.LayerGroup | null>(null)

  const filtered = useMemo(
    () =>
      houses.filter(
        (h) =>
          (jorong === 'Semua Jorong' || h.jorong === jorong) &&
          (status === 'Semua Status' || h.status === status) &&
          h.name.toLowerCase().includes(query.toLowerCase()),
      ),
    [jorong, status, query],
  )

  const isFiltering =
    jorong !== 'Semua Jorong' ||
    status !== 'Semua Status' ||
    query.trim().length > 0
  const visibleRows =
    showAllRows || isFiltering ? filtered : filtered.slice(0, 6)

  // Mount & cleanly dispose Leaflet instance (immune to React 19 StrictMode & Next.js <Activity>)
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const map = L.map(container, {
      scrollWheelZoom: true,
      attributionControl: false,
    })
    map.fitBounds(officialBounds, { padding: [18, 18] })

    const official = L.imageOverlay(
      '/images/peta-resmi-padang-lua.webp',
      officialBounds,
      { opacity: 0.96, zIndex: 150 },
    )

    const nagari = L.polygon(outer, {
      color: '#b51f2e',
      weight: 4,
      dashArray: '8 6',
      fillOpacity: 0.02,
    }).bindTooltip('Batas Nagari berdasarkan peta administrasi 2024', {
      sticky: true,
    })

    const jorongGroup = L.layerGroup()
    jorongs.forEach((j) => {
      const count = houses.filter((h) => h.jorong === j.name).length
      L.polygon(j.polygon, {
        color: j.color,
        weight: 2,
        fillColor: j.color,
        fillOpacity: 0.16,
      })
        .bindTooltip(`<b>${j.name}</b><br/>Klik untuk melihat wilayah`, {
          sticky: true,
        })
        .bindPopup(
          `<b>${j.name}</b><br/>Penduduk: ${j.population} jiwa<br/>Data rumah: ${count}`,
        )
        .addTo(jorongGroup)
    })

    const housesGroup = L.layerGroup()

    mapRef.current = map
    officialLayerRef.current = official
    nagariLayerRef.current = nagari
    jorongGroupRef.current = jorongGroup
    housesGroupRef.current = housesGroup

    return () => {
      map.remove()
      mapRef.current = null
      officialLayerRef.current = null
      nagariLayerRef.current = null
      jorongGroupRef.current = null
      housesGroupRef.current = null
    }
  }, [])

  // Sync static overlay/boundary/jorong layer toggles safely
  useEffect(() => {
    const map = mapRef.current
    if (!map) return

    const toggle = (layer: L.Layer | null, show: boolean) => {
      if (!layer) return
      const present = map.hasLayer(layer)
      if (show && !present) layer.addTo(map)
      if (!show && present) map.removeLayer(layer)
    }

    toggle(officialLayerRef.current, layers.official)
    toggle(nagariLayerRef.current, layers.nagari)
    toggle(jorongGroupRef.current, layers.jorong)
    toggle(housesGroupRef.current, layers.houses)
  }, [layers])

  // Sync filtered house circle markers
  useEffect(() => {
    const group = housesGroupRef.current
    if (!group) return

    group.clearLayers()
    filtered.forEach((h) => {
      L.circleMarker([h.lat, h.lng], {
        radius: 8,
        color: '#ffffff',
        weight: 2,
        fillColor: statusColor(h.status),
        fillOpacity: 1,
      })
        .bindTooltip(`${h.name}<br/><b>${h.status}</b>`)
        .on('click', () => setSelected(h))
        .addTo(group)
    })
  }, [filtered])

  return (
    <div className="space-y-7">
      <div className="grid overflow-hidden rounded-2xl border-2 border-stone-200 bg-white shadow-xl lg:grid-cols-[310px_1fr]">
        <aside className="z-10 border-b border-stone-200 bg-[#faf7f0] p-4 sm:p-5 lg:border-b-0 lg:border-r">
          <div className="flex items-center justify-between gap-2.5 lg:border-b lg:border-stone-200 lg:pb-4">
            <div className="flex items-center gap-2.5">
              <span className="rounded-lg bg-emerald-950 p-2 text-amber-300">
                <Filter size={16} />
              </span>
              <div>
                <h2 className="font-serif text-base font-bold text-stone-950 sm:text-lg">
                  Filter Data Rumah
                </h2>
                <p className="text-[11px] font-semibold text-stone-600 lg:hidden">
                  {filtered.length} titik ditampilkan · {jorong}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((v) => !v)}
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs font-extrabold text-stone-900 lg:hidden"
            >
              {mobileFiltersOpen ? 'Tutup' : 'Atur Filter'}
              <ChevronDown
                size={14}
                className={`transition-transform ${mobileFiltersOpen ? 'rotate-180' : ''}`}
              />
            </button>
          </div>

          <div className={mobileFiltersOpen ? 'mt-4 block' : 'hidden lg:block'}>

          <label className="mt-5 block text-xs font-extrabold uppercase tracking-wider text-stone-700">
            Jorong
            <select
              value={jorong}
              onChange={(e) => setJorong(e.target.value)}
              className="mt-2 w-full rounded-xl border-2 border-stone-300 bg-white p-3 text-sm font-bold text-stone-950 outline-none focus:border-emerald-800"
            >
              <option>Semua Jorong</option>
              {jorongs.map((j) => (
                <option key={j.name}>{j.name}</option>
              ))}
            </select>
          </label>

          <label className="mt-4 block text-xs font-extrabold uppercase tracking-wider text-stone-700">
            Status rumah
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="mt-2 w-full rounded-xl border-2 border-stone-300 bg-white p-3 text-sm font-bold text-stone-950 outline-none focus:border-emerald-800"
            >
              <option>Semua Status</option>
              <option>Layak</option>
              <option>Perlu Renovasi</option>
              <option>Tidak Layak</option>
            </select>
          </label>

          <div className="mt-6 border-t border-stone-200 pt-5">
            <p className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-stone-700">
              <Layers3 size={15} className="text-emerald-800" /> Kontrol Layer
            </p>
            {(Object.keys(layerLabels) as Array<keyof typeof layerLabels>).map(
              (key) => (
                <label
                  key={key}
                  className="flex cursor-pointer items-center justify-between rounded-lg px-2 py-2 text-sm font-bold text-stone-900 transition hover:bg-white"
                >
                  <span>{layerLabels[key]}</span>
                  <input
                    type="checkbox"
                    checked={layers[key]}
                    onChange={() =>
                      setLayers((l) => ({ ...l, [key]: !l[key] }))
                    }
                    className="size-4 accent-emerald-800"
                  />
                </label>
              ),
            )}
          </div>

          <div className="mt-5 rounded-xl bg-emerald-950 p-4 text-xs text-white">
            <p className="font-extrabold text-amber-300">
              {filtered.length} titik rumah ditampilkan
            </p>
            <div className="mt-3 space-y-2 font-semibold text-stone-200">
              <p className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-green-500" /> Layak
                Huni
              </p>
              <p className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-yellow-400" /> Perlu
                Renovasi
              </p>
              <p className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-red-600" /> Tidak
                Layak Huni
              </p>
            </div>
          </div>

          <a
            href="/documents/peta-batas-administrasi-padang-lua.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-emerald-800 px-4 py-3 text-xs font-extrabold text-white shadow-md transition hover:bg-emerald-700"
          >
            <FileDown size={15} /> Unduh Peta Resmi PDF
          </a>
          </div>
        </aside>

        <div className="relative isolate z-0 h-[430px] sm:h-[560px] lg:h-[680px]">
          <div ref={containerRef} className="h-full w-full bg-stone-200" />

          {selected && (
            <article className="absolute bottom-5 right-5 z-[800] w-[min(360px,calc(100%-40px))] rounded-2xl border border-stone-200 bg-white p-5 shadow-2xl">
              <button
                type="button"
                aria-label="Tutup detail rumah"
                onClick={() => setSelected(null)}
                className="absolute right-4 top-4 rounded-full bg-stone-100 p-1.5 text-stone-700 hover:bg-stone-200"
              >
                <X size={16} />
              </button>
              <div className="mb-4 grid h-28 place-items-center rounded-xl bg-gradient-to-br from-emerald-100 to-amber-50 text-emerald-700">
                <Home size={38} />
              </div>
              <p className="text-xs font-black uppercase tracking-wider text-amber-700">
                {selected.jorong}
              </p>
              <h3 className="mt-1 font-serif text-xl font-bold text-stone-950">
                {selected.name}
              </h3>
              <p className="mt-1 flex items-center gap-1 text-xs text-stone-600">
                <MapPin size={13} /> Korong {selected.id}, {selected.jorong}
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                {['Atap', 'Dinding', 'Lantai', 'Sanitasi', 'Air Bersih'].map(
                  (x, i) => (
                    <span key={x} className="rounded-lg bg-stone-100 p-2">
                      <b>{x}</b>
                      <br />
                      {selected.status === 'Tidak Layak' && i < 2
                        ? 'Kurang'
                        : 'Baik'}
                    </span>
                  ),
                )}
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-stone-200 pt-4">
                <span className="text-xs text-stone-600">
                  Bansos: <b>{selected.aid ? 'Aktif' : 'Tidak'}</b>
                </span>
                <b
                  className="rounded-full px-3 py-1 text-xs text-white"
                  style={{ backgroundColor: statusColor(selected.status) }}
                >
                  {selected.status}
                </b>
              </div>
            </article>
          )}
        </div>
      </div>

      <section className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 p-5">
          <div>
            <p className="text-xs font-black uppercase tracking-[.16em] text-emerald-800">
              Data Kelayakan Hunian
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-stone-950">
              Daftar Rumah Warga
            </h2>
          </div>
          <label className="relative block w-full sm:w-72">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400"
              size={16}
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-xl border border-stone-300 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-emerald-800"
              placeholder="Cari kepala keluarga…"
            />
          </label>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-emerald-950 text-xs uppercase tracking-wider text-white">
              <tr>
                <th className="px-5 py-4">No.</th>
                <th className="px-5 py-4">Kepala Keluarga</th>
                <th className="px-5 py-4">Jorong</th>
                <th className="px-5 py-4">Alamat</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Bansos</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {visibleRows.map((house, index) => (
                <tr
                  key={house.id}
                  tabIndex={0}
                  onClick={() => setSelected(house)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ')
                      setSelected(house)
                  }}
                  className={`cursor-pointer transition hover:bg-amber-50 focus:bg-amber-50 focus:outline-none ${
                    selected?.id === house.id ? 'bg-amber-100/70' : ''
                  }`}
                >
                  <td className="px-4 py-3.5 font-semibold text-stone-400 sm:px-5 sm:py-4">
                    {String(index + 1).padStart(2, '0')}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 font-bold text-stone-950 sm:px-5 sm:py-4">
                    {house.name}
                  </td>
                  <td className="px-4 py-3.5 sm:px-5 sm:py-4">
                    <span className="inline-block whitespace-nowrap rounded-full bg-stone-100 px-3 py-1 text-xs font-bold">
                      {house.jorong}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-stone-600 sm:px-5 sm:py-4">
                    Korong {house.id}, {house.jorong}
                  </td>
                  <td className="px-4 py-3.5 sm:px-5 sm:py-4">
                    <span
                      className="inline-block whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold text-white"
                      style={{ backgroundColor: statusColor(house.status) }}
                    >
                      {house.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 font-semibold sm:px-5 sm:py-4">
                    {house.aid ? 'Aktif' : 'Tidak'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!filtered.length && (
            <div className="p-10 text-center text-sm text-stone-500">
              Tidak ada data rumah yang sesuai dengan filter.
            </div>
          )}
        </div>

        {!isFiltering && filtered.length > 6 && (
          <div className="flex items-center justify-between border-t border-stone-200 bg-[#faf7f0] px-4 py-3 sm:px-5">
            <span className="text-xs font-semibold text-stone-600">
              Menampilkan {visibleRows.length} dari {filtered.length} rumah
            </span>
            <button
              type="button"
              onClick={() => setShowAllRows((v) => !v)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-xs font-extrabold text-stone-950 transition hover:bg-emerald-950 hover:text-amber-300"
            >
              {showAllRows
                ? 'Ringkas Daftar'
                : `Tampilkan Semua (${filtered.length})`}
            </button>
          </div>
        )}

        {selected && (
          <div className="grid gap-4 border-t-4 border-amber-400 bg-amber-50 p-5 sm:grid-cols-[1fr_auto] sm:items-center">
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-emerald-800">
                Rumah terpilih
              </p>
              <h3 className="mt-1 text-lg font-bold text-stone-950">
                {selected.name}
              </h3>
              <p className="mt-1 text-sm text-stone-700">
                Berlokasi di <b>{selected.jorong}</b>, Korong {selected.id}.
                Status akhir: <b>{selected.status}</b>.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm font-bold text-stone-900"
            >
              Tutup detail
            </button>
          </div>
        )}
      </section>
    </div>
  )
}
