import { UserLayout } from '../../components/layout/TataLetakPengguna'
import { ROUTES } from '../../constants/indeks'
import { Link } from 'react-router-dom'
import { XCircleIcon } from '@heroicons/react/24/outline'
import { useAuth } from '../../hooks/indeks'

export default function PaymentFailed() {
  const { user } = useAuth()
  const slug = user?.slug || 'default'
  return (
    <UserLayout>
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-6">
          <XCircleIcon className="w-10 h-10 text-red-400" />
        </div>
        <h1 className="text-2xl font-bold text-white mb-3">Pembayaran Gagal</h1>
        <p className="text-gray-400 mb-8">Pembayaran tidak berhasil. Silakan coba lagi atau pilih metode lain.</p>
        <div className="bg-[#111] border border-red-500/20 rounded-2xl p-5 mb-8">
          <p className="text-red-400 text-sm font-medium">Kemungkinan penyebab:</p>
          <ul className="text-gray-500 text-sm mt-2 space-y-1 text-left list-disc list-inside">
            <li>Saldo tidak mencukupi</li>
            <li>Koneksi timeout</li>
            <li>Limit pembayaran terlampaui</li>
          </ul>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to={ROUTES.USER_BOOKING.replace(':slug', slug)} className="px-6 py-3 border border-gray-700 text-white font-semibold rounded-xl hover:border-gray-600 transition-colors">
            Booking Baru
          </Link>
          <Link to={ROUTES.USER_PAYMENT.replace(':slug', slug)} className="px-6 py-3 bg-gradient-to-r from-[#d4af37] to-[#b8960c] text-black font-semibold rounded-xl hover:shadow-lg hover:shadow-[#d4af37]/20 transition-all">
            Coba Bayar Lagi
          </Link>
        </div>
      </div>
    </UserLayout>
  )
}
