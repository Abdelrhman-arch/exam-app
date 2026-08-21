import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '@/features/auth/hooks/use-auth'
import { routes } from '@/shared/constants/routes'
import { Spinner } from '@/shared/components/ui/Spinner'

export function ProtectedRoute() {
  const { token, isReady } = useAuth()
  const location = useLocation()

  if (!isReady) return <Spinner label="Checking session..." />
  if (!token) {
    return <Navigate to={routes.login} replace state={{ from: location.pathname }} />
  }

  return <Outlet />
}

export function GuestRoute() {
  const { token, isReady } = useAuth()
  if (!isReady) return <Spinner />
  if (token) return <Navigate to={routes.diplomas} replace />
  return <Outlet />
}
