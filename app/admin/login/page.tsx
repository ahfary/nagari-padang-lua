import { Suspense } from 'react'
import { redirect } from 'next/navigation'
import { getAdminSession } from '@/lib/auth'
import { AdminLoginForm } from '@/components/admin/AdminLoginForm'

async function LoginGate() {
  const session = await getAdminSession()
  if (session) {
    redirect('/admin')
  }
  return <AdminLoginForm />
}

export default function AdminLoginPage() {
  return (
    <main className="animate-page-enter grid min-h-[78vh] place-items-center bg-[#f6f3ec] px-5 py-16">
      <Suspense
        fallback={
          <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500 shadow-sm">
            Memeriksa sesi admin...
          </div>
        }
      >
        <LoginGate />
      </Suspense>
    </main>
  )
}
