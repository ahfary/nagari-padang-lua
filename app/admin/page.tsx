import { Suspense } from 'react'
import { requireAdminSession } from '@/lib/auth'
import { getAdminDashboardData } from '@/lib/cms-store'
import { AdminCmsWorkspace } from '@/components/admin/AdminCmsWorkspace'

async function AuthenticatedAdminPortal() {
  const session = await requireAdminSession()
  const data = await getAdminDashboardData()
  return <AdminCmsWorkspace session={session} data={data} />
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <main className="bg-slate-50">
          <section className="bg-emerald-950 py-14 text-white">
            <div className="mx-auto max-w-7xl px-5">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-400">
                Portal Operator Nagari
              </p>
              <h1 className="mt-3 font-serif text-4xl font-bold">
                Memuat CMS Nagari...
              </h1>
            </div>
          </section>
          <section className="mx-auto max-w-7xl px-5 py-12">
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
              Memverifikasi sesi admin dan menyiapkan data nagari...
            </div>
          </section>
        </main>
      }
    >
      <AuthenticatedAdminPortal />
    </Suspense>
  )
}
