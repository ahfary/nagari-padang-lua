import { ServiceForms } from '@/components/services/ServiceForms'

export default function ServicesPage() {
  return (
    <main className="bg-slate-50">
      <section className="bg-emerald-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-5">
          <p className="section-kicker">Pelayanan satu pintu</p>
          <h1 className="font-serif text-4xl font-bold sm:text-6xl">
            Layanan Administrasi
          </h1>
          <p className="mt-4 max-w-2xl text-emerald-100/70">
            Ajukan surat secara online dan pantau prosesnya menggunakan kode
            tiket.
          </p>
        </div>
      </section>
      <section className="page-shell">
        <ServiceForms />
      </section>
    </main>
  )
}
