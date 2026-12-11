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
import { HeartHandshake, Home, Target, Users } from 'lucide-react'

const rows = [
  {
    name: 'Padang Lua I',
    penduduk: 1984,
    laki: 991,
    perempuan: 993,
    rlh: 482,
    rtlh: 54,
    pkh: 83,
  },
  {
    name: 'Padang Lua II',
    penduduk: 1763,
    laki: 874,
    perempuan: 889,
    rlh: 441,
    rtlh: 61,
    pkh: 76,
  },
  {
    name: 'Salimpariak',
    penduduk: 1587,
    laki: 796,
    perempuan: 791,
    rlh: 402,
    rtlh: 48,
    pkh: 69,
  },
  {
    name: 'Bintuangan',
    penduduk: 1508,
    laki: 750,
    perempuan: 758,
    rlh: 379,
    rtlh: 60,
    pkh: 72,
  },
]

const tabs = [
  'Kependudukan',
  'Wilayah Administratif',
  'Kemiskinan & Bansos',
  'SDGs Nagari',
  'Potensi Nagari',
]

const sdgItems = [
  { name: 'Desa Tanpa Kemiskinan', score: 72 },
  { name: 'Desa Sehat dan Sejahtera', score: 84 },
  { name: 'Pendidikan Desa Berkualitas', score: 79 },
  { name: 'Konsumsi dan Produksi Sadar Lingkungan', score: 68 },
  { name: 'Desa Berjejaring', score: 81 },
  { name: 'Kelembagaan Desa Dinamis', score: 75 },
]

export function DataDashboard() {
  const [jorong, setJorong] = useState('Semua Jorong')
  const [tab, setTab] = useState(tabs[0])

  const data = useMemo(
    () =>
      jorong === 'Semua Jorong' ? rows : rows.filter((r) => r.name === jorong),
    [jorong],
  )
  const total = data.reduce((sum, r) => sum + r.penduduk, 0)
  const male = data.reduce((sum, r) => sum + r.laki, 0)
  const rlh = data.reduce((sum, r) => sum + r.rlh, 0)
  const rtlh = data.reduce((sum, r) => sum + r.rtlh, 0)
  const pkh = data.reduce((sum, r) => sum + r.pkh, 0)

  const kpis = [
    {
      label: 'Penduduk',
      value: total.toLocaleString('id-ID'),
      icon: Users,
      note: 'Jiwa terdata',
    },
    {
      label: 'Rasio Gender',
      value: `${Math.round((male / (total - male)) * 100)} : 100`,
      icon: Target,
      note: 'Laki-laki : perempuan',
    },
    {
      label: 'Rumah Layak',
      value: rlh.toLocaleString('id-ID'),
      icon: Home,
      note: `${Math.round((rlh / (rlh + rtlh)) * 100)}% dari total rumah`,
    },
    {
      label: 'Penerima PKH',
      value: pkh.toLocaleString('id-ID'),
      icon: HeartHandshake,
      note: 'Keluarga aktif',
    },
  ]

  return (
    <div>
      <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
        {tabs.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setTab(item)}
            className={`whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-bold transition ${
              tab === item
                ? 'bg-emerald-800 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-emerald-50'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-amber-600">
            Tampilan aktif
          </p>
          <h2 className="mt-1 font-serif text-3xl font-bold text-emerald-950">
            {tab}
          </h2>
        </div>
        <label className="text-sm font-bold text-slate-600">
          Filter wilayah
          <select
            value={jorong}
            onChange={(e) => setJorong(e.target.value)}
            className="ml-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 outline-none focus:border-emerald-600"
          >
            <option>Semua Jorong</option>
            {rows.map((r) => (
              <option key={r.name}>{r.name}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map(({ label, value, icon: Icon, note }) => (
          <article key={label} className="panel">
            <Icon className="text-emerald-700" size={21} />
            <p className="mt-6 text-sm font-semibold text-slate-500">{label}</p>
            <p className="mt-1 text-3xl font-black text-slate-900">{value}</p>
            <p className="mt-2 text-xs text-slate-400">{note}</p>
          </article>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_.8fr]">
        <div className="panel h-[390px]">
          <h3 className="mb-6 font-bold text-slate-900">
            Komposisi penduduk per jorong
          </h3>
          <ResponsiveContainer width="100%" height="85%">
            <BarChart data={data}>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#e2e8f0"
              />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar
                dataKey="laki"
                name="Laki-laki"
                fill="#047857"
                radius={[5, 5, 0, 0]}
              />
              <Bar
                dataKey="perempuan"
                name="Perempuan"
                fill="#f59e0b"
                radius={[5, 5, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="panel h-[390px]">
          <h3 className="font-bold text-slate-900">Kelayakan rumah</h3>
          <ResponsiveContainer width="100%" height="72%">
            <PieChart>
              <Pie
                data={[
                  { name: 'RLH', value: rlh },
                  { name: 'RTLH', value: rtlh },
                ]}
                innerRadius={72}
                outerRadius={102}
                paddingAngle={4}
                dataKey="value"
              >
                <Cell fill="#059669" />
                <Cell fill="#be123c" />
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-5 text-xs font-bold">
            <span className="text-emerald-700">● {rlh} RLH</span>
            <span className="text-rose-700">● {rtlh} RTLH</span>
          </div>
        </div>
      </div>

      <div className="mt-6 panel">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="font-bold">Capaian 18 Tujuan SDGs Nagari</h3>
          <b className="text-2xl text-emerald-800">76,4</b>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {sdgItems.map(({ name, score }, i) => (
            <div key={name}>
              <div className="mb-2 flex justify-between text-xs font-semibold">
                <span>
                  {i + 1}. {name}
                </span>
                <span>{score}%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100">
                <div
                  className="h-2 rounded-full bg-gradient-to-r from-emerald-700 to-amber-400"
                  style={{ width: `${score}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
