import { Navigate } from 'react-router-dom'
import { useAuth } from '../../hooks/indeks'

interface PrivateRouteProps {
  children: React.ReactNode
  redirectPath?: string
}

export function PrivateRoute({ children, redirectPath = '/login' }: PrivateRouteProps) {
  const { token, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
      </div>
    )
  }

  if (!token) {
    return <Navigate to={redirectPath} replace />
  }

  return <>{children}</>
}
