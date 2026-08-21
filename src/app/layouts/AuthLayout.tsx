import { Outlet } from 'react-router-dom'
import { AuthHero } from '@/features/auth/components/AuthHero'

export function AuthLayout() {
  return (
    <div className="flex min-h-svh bg-white">
      <AuthHero />
      <main className="flex flex-1 items-center px-8 py-12 lg:px-16">
        <Outlet />
      </main>
    </div>
  )
}
