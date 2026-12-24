import { FileText } from 'lucide-react'
import { ServiceForms } from '@/components/services/ServiceForms'
import { Reveal } from '@/components/ui/Reveal'

export default function ServicesPage() {
  return (
    <main className="animate-page-enter">
      <section className="page-hero page-hero-pattern">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal variant="up" immediate>
            <p className="section-kicker-dark">
              <FileText size={14} /> Pelayanan Satu Pintu
            </p>
            <h1 className="font-serif text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Layanan Administrasi Online
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-stone-200">
              Ajukan surat keterangan secara daring tanpa antre panjang, pelajari
              syarat tiap jenis surat, dan pantau progresnya menggunakan kode
              tiket resmi.
            </p>
            <div className="mt-7 flex flex-wrap gap-3 text-xs font-extrabold">
              <span className="rounded-full border border-amber-400/40 bg-amber-400/15 px-4 py-1.5 text-amber-300">
                Biaya Layanan: Gratis (Rp 0)
              </span>
              <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-white">
                Estimasi Verifikasi: 1 Hari Kerja
              </span>
              <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-white">
                Lacak Status Real-time
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="page-shell">
        <ServiceForms />
      </section>
    </main>
  )
}
