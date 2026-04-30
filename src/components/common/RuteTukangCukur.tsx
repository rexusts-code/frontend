import { Navigate } from 'react-router-dom'
import { useAuth } from '../../hooks/indeks'

interface BarberRouteProps {
  children: React.ReactNode
  redirectPath?: string
}

export function BarberRoute({ children, redirectPath = '/login' }: BarberRouteProps) {
  const { user, token, loading } = useAuth()

  if (loading || (!user && token)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#d4af37]" />
      </div>
    )
  }

  if (!user || user.role !== 'barber') {
    return <Navigate to={redirectPath} replace />
  }

  return <>{children}</>
}
