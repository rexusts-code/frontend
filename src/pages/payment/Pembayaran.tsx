import { Link } from 'react-router-dom'
import { ROUTES } from '../../constants/indeks'

export default function PaymentPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 flex items-center justify-center">
      <div className="card text-center max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Payment Page</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">Payment functionality placeholder</p>
        <Link to={ROUTES.HOME} className="btn-primary">Back to Home</Link>
      </div>
    </div>
  )
}
