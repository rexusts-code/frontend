import { UserLayout } from '../../components/layout/TataLetakPengguna'
import { ROUTES } from '../../constants/indeks'
import { Link } from 'react-router-dom'
import { CheckCircleIcon } from '@heroicons/react/24/outline'
import { useAuth } from '../../hooks/indeks'

export default function PaymentSuccess() {
  const { user } = useAuth()
  const slug = user?.slug || 'default'
  return (
    <UserLayout>
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
          <CheckCircleIcon className="w-10 h-10 text-green-400" />
        </div>
        <h1 className="text-2xl font-bold text-white mb-3">Pembayaran Berhasil!</h1>
        <p className="text-gray-400 mb-8">Booking kamu sudah dikonfirmasi. Sampai jumpa di barbershop!</p>
        <div className="bg-[#111] border border-gray-800 rounded-2xl p-5 mb-6">
          <p className="text-sm text-gray-500">Booking Ref</p>
          <p className="text-[#d4af37] font-mono font-bold text-lg">#BK-20260420-001</p>
          <p className="text-gray-400 text-sm mt-2">20 Apr 2026 — 10:00 WIB</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to={ROUTES.USER_HISTORY.replace(':slug', slug)} className="px-6 py-3 border border-gray-700 text-white font-semibold rounded-xl hover:border-gray-600 transition-colors">
            Riwayat
          </Link>
          <Link to={ROUTES.USER_BOOKING.replace(':slug', slug)} className="px-6 py-3 bg-gradient-to-r from-[#d4af37] to-[#b8960c] text-black font-semibold rounded-xl hover:shadow-lg hover:shadow-[#d4af37]/20 transition-all">
            Booking Lagi
          </Link>
        </div>
      </div>
    </UserLayout>
  )
}
