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
import type { JorongRecord, SdgsData } from '@/lib/cms-types'

const tabs = [
  'Kependudukan',
  'Wilayah Administratif',
  'Kemiskinan & Bansos',
  'SDGs Nagari',
  'Potensi Nagari',
]

export function DataDashboard({
  jorongList,
  sdgs,
}: {
  jorongList: JorongRecord[]
  sdgs: SdgsData
}) {
  const [jorong, setJorong] = useState('Semua Jorong')
  const [tab, setTab] = useState(tabs[0])

  const rows = useMemo(
    () =>
      jorongList.map((item) => ({
        name: item.nama,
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
      value: `${Math.round((male / female) * 100)} : 100`,
      icon: Target,
      note: 'Laki-laki : perempuan',
    },
    {
      label: 'Rumah Layak',
      value: rlh.toLocaleString('id-ID'),
      icon: Home,
      note: `${Math.round((rlh / totalHouses) * 100)}% dari total rumah`,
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
          <h3 className="font-bold">Capaian Tujuan SDGs Nagari</h3>
          <b className="text-2xl text-emerald-800">
            {sdgs.skorUtama.toFixed(1).replace('.', ',')}
          </b>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {sdgs.items.map(({ id, nama, skor }, i) => (
            <div key={id}>
              <div className="mb-2 flex justify-between text-xs font-semibold">
                <span>
                  {i + 1}. {nama}
                </span>
                <span>{skor}%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100">
                <div
                  className="h-2 rounded-full bg-gradient-to-r from-emerald-700 to-amber-400"
                  style={{ width: `${Math.min(100, Math.max(0, skor))}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
