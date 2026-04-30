import { UserLayout } from '../../components/layout/TataLetakPengguna'
import { ROUTES } from '../../constants/indeks'
import { Link } from 'react-router-dom'
import { ClockIcon } from '@heroicons/react/24/outline'
import { useAuth } from '../../hooks/indeks'

export default function PaymentStatus() {
  const { user } = useAuth()
  const slug = user?.slug || 'default'
  return (
    <UserLayout>
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <div className="w-20 h-20 rounded-full bg-yellow-500/10 flex items-center justify-center mx-auto mb-6">
          <ClockIcon className="w-10 h-10 text-yellow-400" />
        </div>
        <h1 className="text-2xl font-bold text-white mb-3">Pembayaran Diproses</h1>
        <p className="text-gray-400 mb-8">Pembayaran kamu sedang dalam proses. Status akan diperbarui secara otomatis.</p>
        <div className="bg-[#111] border border-gray-800 rounded-2xl p-5 mb-8">
          <p className="text-sm text-gray-500">Booking Ref</p>
          <p className="text-[#d4af37] font-mono font-bold text-lg">#BK-20260420-001</p>
        </div>
        <Link to={ROUTES.USER_HISTORY.replace(':slug', slug)} className="px-8 py-3 bg-gradient-to-r from-[#d4af37] to-[#b8960c] text-black font-semibold rounded-xl hover:shadow-lg hover:shadow-[#d4af37]/20 transition-all">
          Lihat Riwayat
        </Link>
      </div>
    </UserLayout>
  )
}
