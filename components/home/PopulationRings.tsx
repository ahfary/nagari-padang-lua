'use client'

import Link from 'next/link'
import { ArrowRight, BarChart3 } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'

type RingStat = {
  label: string
  value: string
  sub: string
  percent: number
  color: string
  explanation: string
}

export function PopulationRings({
  totalPenduduk,
  lakiLaki,
  perempuan,
  kepalaKeluarga,
  jumlahJorong,
  rlh,
  rtlh,
}: {
  totalPenduduk: number
  lakiLaki: number
  perempuan: number
  kepalaKeluarga: number
  jumlahJorong: number
  rlh: number
  rtlh: number
}) {
  const safeTotal = Math.max(1, totalPenduduk)
  const malePct = Math.round((lakiLaki / safeTotal) * 100)
  const femalePct = Math.round((perempuan / safeTotal) * 100)
  const rlhPct = Math.round((rlh / Math.max(1, rlh + rtlh)) * 100)

  const rings: RingStat[] = [
    {
      label: 'Laki-laki',
      value: lakiLaki.toLocaleString('id-ID'),
      sub: `${malePct}% dari populasi`,
      percent: malePct,
      color: '#f5b82e',
      explanation: `Tercatat ${lakiLaki.toLocaleString('id-ID')} jiwa penduduk laki-laki tersebar di ${jumlahJorong} jorong Nagari Padang Lua.`,
    },
    {
      label: 'Perempuan',
      value: perempuan.toLocaleString('id-ID'),
      sub: `${femalePct}% dari populasi`,
      percent: femalePct,
      color: '#dc2626',
      explanation: `Tercatat ${perempuan.toLocaleString('id-ID')} jiwa penduduk perempuan dengan rasio gender yang seimbang.`,
    },
    {
      label: 'Kepala Keluarga',
      value: kepalaKeluarga.toLocaleString('id-ID'),
      sub: `${jumlahJorong} Wilayah Jorong`,
      percent: 78,
      color: '#fbbf24',
      explanation: `Basis ${kepalaKeluarga.toLocaleString('id-ID')} KK aktif yang menjadi rujukan pelayanan surat dan program sosial nagari.`,
    },
    {
      label: 'Hunian Layak',
      value: `${rlhPct}%`,
      sub: `${rlh.toLocaleString('id-ID')} RLH · ${rtlh} RTLH`,
      percent: rlhPct,
      color: '#ef4444',
      explanation: `${rlhPct}% rumah warga telah memenuhi standar Rumah Layak Huni; sisanya ${rtlh} unit diprioritaskan pada program intervensi.`,
    },
  ]

  const radius = 44
  const circumference = 2 * Math.PI * radius

  return (
    <section className="relative overflow-hidden bg-[#0c0a09] py-11 text-white sm:py-20">
      <div className="page-hero-pattern pointer-events-none absolute inset-0 opacity-90" />
      <div className="marawa-rule absolute inset-x-0 top-0 h-1.5" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-5">
        <Reveal variant="up">
          <div className="flex flex-wrap items-end justify-between gap-4 sm:gap-6">
            <div>
              <p className="section-kicker-dark">
                <BarChart3 size={14} /> Statistik Kependudukan Nagari
              </p>
              <h2 className="font-serif text-2xl font-bold text-white sm:text-4xl lg:text-5xl">
                Total{' '}
                <span className="text-amber-300">
                  {totalPenduduk.toLocaleString('id-ID')} Jiwa
                </span>{' '}
                Terdata
              </h2>
              <p className="mt-2 max-w-2xl text-xs leading-5 text-stone-300 sm:text-sm sm:leading-6">
                Ringkasan proporsi penduduk, kepala keluarga, dan kelayakan
                hunian di empat jorong Nagari Padang Lua.
              </p>
            </div>
            <Link
              href="/data"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-extrabold text-stone-950 transition hover:bg-amber-300 sm:px-5 sm:py-3 sm:text-sm"
            >
              Infografis Lengkap <ArrowRight size={15} />
            </Link>
          </div>
        </Reveal>

        <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-4">
          {rings.map((ring, idx) => {
            const dashOffset =
              circumference - (Math.min(100, ring.percent) / 100) * circumference
            return (
              <Reveal key={ring.label} variant="scale" delay={idx * 80}>
                <article
                  tabIndex={0}
                  className="group relative flex h-full flex-col items-center rounded-2xl border border-white/15 bg-white/[0.04] p-3.5 text-center outline-none transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/80 hover:bg-white/[0.08] focus-visible:ring-2 focus-visible:ring-amber-400 sm:p-6"
                >
                  <div className="relative grid size-20 place-items-center sm:size-28">
                    <svg className="-rotate-90 size-20 sm:size-28" viewBox="0 0 100 100">
                      <circle
                        cx="50"
                        cy="50"
                        r={radius}
                        fill="none"
                        stroke="rgba(255,255,255,0.12)"
                        strokeWidth="7"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r={radius}
                        fill="none"
                        stroke={ring.color}
                        strokeWidth="7"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={dashOffset}
                        className="transition-all duration-700"
                      />
                    </svg>
                    <span className="absolute font-serif text-sm font-black text-white sm:text-xl">
                      {ring.value}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-serif text-sm font-bold text-white sm:mt-4 sm:text-xl">
                    {ring.label}
                  </h3>
                  <p className="mt-0.5 text-[11px] font-bold text-amber-300 sm:mt-1 sm:text-xs">
                    {ring.sub}
                  </p>

                  {/* Hover-revealed explanation */}
                  <div className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-300 group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-within:grid-rows-[1fr] group-focus-within:opacity-100">
                    <div className="min-h-0 overflow-hidden">
                      <p className="mt-3 border-t border-white/15 pt-3 text-xs leading-5 text-stone-200">
                        {ring.explanation}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
